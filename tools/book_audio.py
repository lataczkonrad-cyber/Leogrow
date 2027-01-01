"""Listening tracks for the printed activity book, joined from the app's own clips (no new recordings).
python3 tools/book_audio.py  -> site/book/food-1.mp3, food-2.mp3"""
import json,os,subprocess
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');V=json.load(open(R+'/src/voice/index.json'))
W='apple,banana,orange,strawberry,grapes,carrot,bread,cheese,milk,pizza,soup,ice cream'.split(',')
N='one two three four five six seven eight nine ten eleven twelve'.split()
t1=[('listen',1.2)]
for n,w in zip(N,W): t1+=[(n,.5),(w,1.6),('w:'+w,1.9)]
# page 3: Leo's list in the man's voice, Mia's in the woman's; all of it twice
once=[('w:leo',.9)]+[(w,1.9) for w in 'banana,pizza,ice cream,grapes'.split(',')]+[('mia',.9)]+[('w:'+w,1.9) for w in 'cheese,apple,milk,carrot'.split(',')]
t2=[('listen',1.2)]+once+[('listen',1.2)]+once
for name,t in (('food-1',t1),('food-2',t2)):
    a=[];f=''
    for i,(k,gap) in enumerate(t):
        a+=['-i',f'{R}/src/voice/clips/{V[k]}' if os.path.exists(f'{R}/src/voice/clips/{V[k]}') else f'{R}/site/voice/{V[k]}']
        f+=f'[{i}]aresample=44100,aformat=channel_layouts=mono,apad=pad_dur={gap}[a{i}];'
    f+=''.join(f'[a{i}]' for i in range(len(t)))+f'concat=n={len(t)}:v=0:a=1'
    subprocess.run(['ffmpeg','-v','error','-y',*a,'-filter_complex',f,'-b:a','96k',f'{R}/site/book/{name}.mp3'],check=True)
