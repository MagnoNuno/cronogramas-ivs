# Cronogramas IVS

Página web para os professores do Instituto Vaz Serra gerarem o cronograma anual de uma disciplina no modelo **IMP.IVS.098** (.docx).

Há duas páginas:

- **Cronogramas** (`index.html`): o professor escolhe o curso, a turma e a disciplina, indica o horário semanal e o total de horas (ou os módulos), e descarrega o Word.
- **Previsão do fim das disciplinas** (`previsao.html`): para cada turma, indica-se por disciplina as horas já sumariadas, o total de horas e o horário semanal; a página calcula a data prevista do fim de cada disciplina e da turma. As turmas gravadas no site estão em `dados/` (um .json por turma, listados em `dados/indice.json`) e abrem já preenchidas em qualquer computador; as alterações ficam no browser até se carregar o ficheiro atualizado em `dados/` (botão «Descarregar para o site»). Há também exportar/importar .json e um botão para limpar os sumários no início de um novo ano letivo.

Tudo é calculado no próprio browser, por isso nenhum dado sai do computador.

## Regras

- Feriados nacionais calculados automaticamente (os móveis a partir da Páscoa). Feriado municipal da Sertã: 24 de junho.

## Atualização anual (julho, quando sai o despacho do calendário escolar)

1. Em `fonte/calendario.js`, acrescentar o novo ano letivo ao objeto `CALENDARIOS` (início, fim por ano de escolaridade, interrupções e períodos). Este ficheiro serve as duas páginas.
2. Reconstruir as páginas: `python3 fonte/build.py`
3. Fazer commit. O GitHub Pages atualiza o link sozinho.

## Gravação das turmas pelos professores (página de previsão)

As turmas gravadas pelos professores ficam numa folha Google, através de um Apps Script (`apps-script/Codigo.gs`, com as instruções de instalação no topo). Ler é público; gravar exige início de sessão com uma conta @ivs.pt. A ligação configura-se em `dados/config.json` (`api` = URL /exec do Apps Script, `clientId` = ID de cliente OAuth). Os ficheiros de `dados/` continuam a ser lidos como base.
