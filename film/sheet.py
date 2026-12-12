import sys
from PIL import Image
ts=sys.argv[2:];out=sys.argv[1];n=len(ts);cols=3;rows=(n+cols-1)//cols
S=Image.new('RGB',(cols*640,rows*360))
for i,t in enumerate(ts):S.paste(Image.open(f'out/chk/t_{t}.jpg').resize((640,360)),((i%cols)*640,(i//cols)*360))
S.save(out)
