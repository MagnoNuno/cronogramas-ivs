import zipfile,json,base64,sys
src,tpl,out=sys.argv[1:4]
z=zipfile.ZipFile(tpl); T={'order':[],'text':{},'bin':{}}
for n in z.namelist():
    if n.endswith('/'): continue
    b=z.read(n); T['order'].append(n)
    if n.endswith(('.xml','.rels')): T['text'][n]=b.decode('utf8')
    else: T['bin'][n]=base64.b64encode(b).decode()
j=json.dumps(T,ensure_ascii=False).replace('<','\\u003c')
s=open(src,encoding='utf8').read(); assert '/*__TEMPLATE__*/null' in s
open(out,'w',encoding='utf8').write(s.replace('/*__TEMPLATE__*/null',j))
