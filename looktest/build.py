import json,base64,os,sys
H='/home/user/work/koepenick/lt'
subs=[[0,'In 1906'],[1.43,'a shoemaker'],[2.18,'put on'],[2.47,'a used'],[2.92,"captain's uniform"],[3.88,'and arrested'],[4.64,'a mayor.'],[5.15,''],[5.56,'Von Malzahn']]
END=7.26
data=f"const END={END},SUBEND={END};\nconst SUBS={json.dumps(subs)};"
html=open(f'{H}/template.html').read().replace('%%TITLE%%','Look-Test Stadtkasse').replace('%%AUDIO%%',base64.b64encode(open(f'{H}/audio/lt_vo.mp3','rb').read()).decode())
html=html.replace('%%DATA%%',data).replace('%%CODE%%',''.join(open(f'{H}/parts/'+n).read()+'\n' for n in sorted(os.listdir(f'{H}/parts'))))
open(f'{H}/out/lt.html','w').write(html);print('ok',round(os.path.getsize(f'{H}/out/lt.html')/1e6,2),'MB')
