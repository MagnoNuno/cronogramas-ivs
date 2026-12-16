/**
 * Previsão do fim das disciplinas · IVS — gravação das turmas numa folha Google.
 *
 * Instalação (uma vez, pela conta que fica dona dos dados):
 *  1. Criar uma folha Google nova (ex.: «Previsão IVS - turmas»).
 *  2. Extensões › Apps Script; apagar o que lá estiver e colar este ficheiro.
 *  3. Em CLIENT_ID, colar o ID de cliente OAuth (termina em .apps.googleusercontent.com).
 *  4. Implementar › Nova implementação › Aplicação Web:
 *       Executar como: Eu      Quem tem acesso: Qualquer pessoa
 *     Autorizar e copiar o URL (termina em /exec).
 *  5. No GitHub, em dados/config.json, pôr {"api": "<URL /exec>", "clientId": "<ID de cliente>"}.
 *
 * Ler é público (como a pasta dados/ do site). Gravar exige início de sessão Google
 * com uma conta @ivs.pt: o token é verificado aqui, no servidor da Google.
 * Cada gravação fica registada na aba «Registo» (quem, quando, que turma).
 */
const CLIENT_ID = '1010861468965-rtu2b8dhs4m4ejln4jjlel6l3dso3qk0.apps.googleusercontent.com';
const DOMINIO = 'ivs.pt';
const ABA = 'Turmas', REGISTO = 'Registo';
const COLS = ['id', 'curso', 'nome', 'ficheiro', 'atualizado', 'gravadoPor', 'json'];

function doGet() {
  return saida({ ok: true, turmas: lerTurmas() });
}

function doPost(e) {
  let pedido;
  try { pedido = JSON.parse(e.postData.contents); } catch (err) { return saida({ ok: false, erro: 'pedido inválido' }); }
  const email = verificar(pedido.idToken);
  if (!email) return saida({ ok: false, sessao: true, erro: 'é preciso entrar com uma conta @' + DOMINIO });
  const turmas = Array.isArray(pedido.turmas) ? pedido.turmas.slice(0, 50) : [];
  if (!turmas.length) return saida({ ok: false, erro: 'sem turmas' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = aba(ABA, COLS), reg = aba(REGISTO, ['quando', 'quem', 'id', 'turma']);
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
    const agora = new Date().toISOString();
    for (const t of turmas) {
      const id = String(t.id || '').slice(0, 80);
      if (!/^[A-Za-z0-9_-]+$/.test(id)) continue;
      t.gravadoPor = email;
      const json = JSON.stringify(t);
      if (json.length > 45000) continue;
      const linha = [id, String(t.curso || ''), String(t.nome || ''), String(t.ficheiro || ''), String(t.atualizado || agora), email, json];
      const k = ids.indexOf(id);
      if (k >= 0) sh.getRange(k + 2, 1, 1, COLS.length).setValues([linha]);
      else { sh.appendRow(linha); ids.push(id); }
      reg.appendRow([agora, email, id, String(t.nome || '')]);
    }
  } finally { lock.releaseLock(); }
  return saida({ ok: true, email });
}

function lerTurmas() {
  const sh = aba(ABA, COLS);
  if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, COLS.length).getValues()
    .map(r => { try { return JSON.parse(r[6]); } catch (e) { return null; } })
    .filter(Boolean);
}

/* Verifica o token de início de sessão Google: tem de ser desta aplicação e de uma conta @ivs.pt. */
function verificar(tok) {
  if (!tok) return null;
  const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(tok), { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return null;
  const p = JSON.parse(r.getContentText());
  const email = String(p.email || '').toLowerCase();
  if (p.aud !== CLIENT_ID || String(p.email_verified) !== 'true') return null;
  if (p.hd !== DOMINIO || !email.endsWith('@' + DOMINIO)) return null;
  return email;
}

function aba(nome, cab) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(nome);
  if (!sh) { sh = ss.insertSheet(nome); sh.appendRow(cab); sh.setFrozenRows(1); }
  return sh;
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
