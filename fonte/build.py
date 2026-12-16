"""Gera as páginas publicadas a partir da fonte.

Uso: python3 fonte/build.py
  index.html    <- fonte/src.html + fonte/calendario.js + modelo Word embutido
  previsao.html <- fonte/previsao.html + fonte/calendario.js
"""
import zipfile, json, base64, os

F = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(F)
ler = lambda n: open(os.path.join(F, n), encoding='utf8').read()
CAL = ler('calendario.js').strip()

z = zipfile.ZipFile(os.path.join(F, 'Modelo_IMP.IVS.098.docx'))
T = {'order': [], 'text': {}, 'bin': {}}
for n in z.namelist():
    if n.endswith('/'): continue
    b = z.read(n); T['order'].append(n)
    if n.endswith(('.xml', '.rels')): T['text'][n] = b.decode('utf8')
    else: T['bin'][n] = base64.b64encode(b).decode()
tpl = json.dumps(T, ensure_ascii=False).replace('<', '\\u003c')

def gerar(src, out, extra=()):
    s = ler(src)
    assert '/*__CALENDARIO__*/' in s, src
    s = s.replace('/*__CALENDARIO__*/', CAL)
    for a, b in extra:
        assert a in s, src; s = s.replace(a, b)
    open(os.path.join(R, out), 'w', encoding='utf8').write(s)
    print('gerado', out)

gerar('src.html', 'index.html', [('/*__TEMPLATE__*/null', tpl)])
gerar('previsao.html', 'previsao.html')
