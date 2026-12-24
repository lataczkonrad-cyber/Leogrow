"""Leo the lemur at five ages (cut-outs from brand/lemurs/, made by lemur_cut.py) turned into animation layers:
  w  whole picture on Leo's navy tile (for plain <img> use)
  t  the tail alone (sways), drawn over b
  f  Leo without the tail, drawn over the tail so the tail's root stays hidden behind him (also the base layer b)
  m  how he moves (MOVES below, used by leolive.js)
  p  tail pivot, e  eye boxes [x, y, rx, ry] for blinking — all in % of the square tile"""
import os
import numpy as np
from PIL import Image, ImageFilter
HERE=os.path.dirname(os.path.abspath(__file__)); D=os.path.join(HERE,'brand','lemurs')
BG=(0,11,59)
# eyes = (x, y, half-width, half-height) of each iris, measured once.
# Tail = pixels right (or left for 'sitting') of a boundary line given as (y, x) points in cut-out pixels,
# restricted to rows y0..y1. pivot = where the tail goes behind the body.
POSES={
 'sitting':      dict(cap=(100,30,90,-17),neck=(118,146,95,-8),back=(120,168,110,80),side=-1,line=[(150,84),(188,81),(200,70),(208,60),(220,53),(240,50),(258,53),(285,62)],rows=(158,280),pivot=(64,218),eyes=[(95,98,16,15),(148,78,14,14)]),
 'waving-small': dict(cap=(122,32,92,-4),neck=(130,158,90,0),back=(135,172,120,190),side=1,line=[(130,200),(160,197),(172,201),(185,205),(200,212),(220,220.5),(232,226),(262,232),(305,228),(318,224),(326,215),(345,217),(370,221),(395,229)],rows=(130,395),pivot=(226,365),eyes=[(99,100,12,10),(154,88,16,14)]),
 'arms-crossed': dict(cap=(98,36,96,-2),neck=(98,176,90,0),back=(100,192,130,320),side=1,line=[(220,174),(240,171),(260,167),(300,168),(330,174),(360,184),(400,199),(435,203),(445,206),(470,214),(500,222),(525,229)],rows=(222,525),pivot=(210,485),frame=1.08,eyes=[(66,108,12,10),(128,98,16,14)]),
 'waving-tall':  dict(cap=(180,42,112,-3),neck=(178,208,105,0),back=(178,226,150,400),side=1,line=[(250,285),(285,291),(296,294),(310,300),(330,306),(370,312),(390,316),(480,320),(500,306),(515,300),(530,306),(550,314),(600,318),(650,322)],rows=(250,645),pivot=(315,600),frame=1.08,eyes=[(136,118,15,12),(208,120,20,16)]),
 'hand-on-hip':  dict(cap=(122,36,96,8),neck=(118,182,100,3),back=(118,202,150,390),side=1,line=[(364,212),(378,203),(392,199),(410,199),(430,203),(450,208),(480,214),(540,212),(555,206),(570,202),(600,199),(625,194),(645,192)],rows=(364,645),pivot=(205,605),frame=1.08,eyes=[(72,100,13,8),(135,112,16,9)]),
}
# How each Leo moves (leolive.js bends the picture with these, all in cut-out pixels):
#  head  centre x,y + half size, hy = rows where the neck starts to follow (full head above the first, still below the second), np = neck joint
#  iris  the orange of each eye: x, y, half size
#  ears  base -> tip, left and right; nose = x, y, size; jaw = x, y, half size
#  arm   elbow, wrist and the line (y, x) that keeps the raised hand apart from the head (waving Leos only)
#  body  middle x, shoulders y, hips y, half width; foot = ground y; tail = its middle line from root to tip
def _capbox(a,cfg,X,Y,L):
    """the blue cap in the picture, as a tilted box [middle x, middle y, half width, half height, tilt]: it must move as one stiff piece"""
    r,g,b=(a[...,i].astype(float) for i in range(3)); blue=(a[...,3]>120)&(b>r*1.35)&(b>g*1.15)&(b>45)
    cx,cy,w,ang=cfg['cap']; ys,xs=np.nonzero(blue); t=np.radians(ang); near=(np.abs(xs-cx)<w*.8)&(ys<min(e[1] for e in cfg['eyes'])); xs,ys=xs[near],ys[near]
    u=(xs-cx)*np.cos(t)+(ys-cy)*np.sin(t); v=-(xs-cx)*np.sin(t)+(ys-cy)*np.cos(t)
    (u0,u1),(v0,v1)=np.percentile(u,(.5,99.5)),np.percentile(v,(.5,99.5)); um,vm=(u0+u1)/2,(v0+v1)/2
    return [float(q) for q in (X(cx+um*np.cos(t)-vm*np.sin(t)),Y(cy+um*np.sin(t)+vm*np.cos(t)),L((u1-u0)/2),L((v1-v0)/2),round(float(t),4))]
MOVES={
 'sitting':      dict(mouth=[(105,124),(159,104),(132,124),(136,142)],iris=[(94.5,97.5,16,15),(148.7,78.5,14.8,15)],head=(122,92,82,70),hy=(142,182),np=(135,165),ears=[(60,98,24,74),(164,48,178,6)],nose=(130,108,34),jaw=(132,142,30,18),
                      body=(140,175,250,70),foot=288,tw=44,tail=[(84,268),(58,266),(34,244),(30,214),(48,186),(70,180)]),
 'waving-small': dict(mouth=[(100,123),(160,115),(125,128),(125,150)],iris=[(97.6,93.5,12.5,14.2),(154,88.1,15.8,14.6)],head=(124,92,80,72),hy=(146,184),np=(136,168),ears=[(76,72,57,38),(180,66,206,24)],nose=(118,118,32),jaw=(130,142,30,18),
                      arm=(64,184,40,150),sh=(100,178),reach=(.44,.02),armline=[(88,-20),(100,53),(142,56),(165,96),(204,100),(216,-60)],body=(150,180,340,70),foot=446,tw=46,
                      tail=[(205,362),(240,358),(272,325),(282,275),(270,220),(246,180),(236,155)]),
 'arms-crossed': dict(mouth=[(64,133),(131,128),(84,143),(94,164)],iris=[(64.1,101,12,14.6),(126.5,98,17,14.6)],head=(100,98,84,76),hy=(162,206),np=(104,190),ears=[(44,76,26,38),(166,76,192,30)],nose=(86,126,32),jaw=(92,158,30,18),
                      body=(105,205,430,72),foot=630,tw=50,tail=[(200,482),(238,484),(272,452),(280,398),(262,345),(234,295),(228,255)]),
 'waving-tall':  dict(mouth=[(125,149),(208,156),(151,165),(165,192)],iris=[(134.5,113.5,14.5,16.2),(207,120,19.8,16.6)],head=(180,120,98,92),hy=(196,246),np=(182,226),ears=[(118,88,96,34),(254,98,296,54)],nose=(152,150,40),jaw=(162,186,38,22),
                      arm=(76,276,42,208),sh=(122,236),reach=(.72,-.30),armline=[(100,-20),(116,76),(215,79),(240,112),(296,107),(304,-60)],body=(185,240,540,105),foot=772,tw=60,
                      tail=[(300,604),(352,602),(408,570),(424,505),(414,435),(384,368),(346,314),(340,280)]),
 'hand-on-hip':  dict(mouth=[(59,126),(134,139),(83,146),(91,160)],iris=[(72,100,12.8,8.8),(133.7,111.8,15.5,9)],head=(116,98,84,82),hy=(168,220),np=(108,204),ears=[(56,62,40,24),(174,82,212,56)],nose=(80,126,32),jaw=(96,156,32,16),
                      body=(105,215,480,85),foot=742,tw=46,tail=[(190,606),(222,602),(252,566),(262,505),(252,448),(238,408),(234,380)]),
}
def load(pose):
    """a cut-out with its outermost pixel ring removed (that ring still held a little navy from the old tile)"""
    cut=Image.open(os.path.join(D,pose+'.png')).convert('RGBA')
    a=cut.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6)); cut.putalpha(a); return cut
def _tailmask(al,cfg,grow=0):
    H,W=al.shape; ys=np.arange(H)
    ly=[p[0] for p in cfg['line']]; lx=[p[1] for p in cfg['line']]
    edge=np.interp(ys,ly,lx)[:,None]-cfg['side']*grow; xx=np.arange(W)[None,:]
    m=(xx>edge) if cfg['side']>0 else (xx<edge)
    r0,r1=cfg['rows']; m&=((ys>=r0-grow)&(ys<=r1+grow))[:,None]
    return m.astype(np.float32)
def _tailonly(al,cfg,mv):
    """only the tail: near its middle line, and reaching under the body just at the root (no arm or cheek fur comes along)"""
    H,W=al.shape; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); T=mv['tail']; d=np.full((H,W),1e9,np.float32)
    for (x0,y0),(x1,y1) in zip(T,T[1:]):
        dx,dy=x1-x0,y1-y0; t=np.clip(((xx-x0)*dx+(yy-y0)*dy)/(dx*dx+dy*dy),0,1); d=np.minimum(d,np.hypot(xx-x0-dx*t,yy-y0-dy*t))
    near=np.clip((mv['tw']+3-d)/3,0,1); root=np.hypot(xx-T[0][0],yy-T[0][1])<mv['tw']*1.35
    return np.maximum(_tailmask(al,cfg),_tailmask(al,cfg,grow=16)*root)*near
def make(pose,size=512):
    cut=load(pose); cfg=POSES[pose]
    w,h=cut.size; S=int(max(h*cfg.get('frame',1.1),w*1.12)); ox=(S-w)//2
    oy=S-h-int(S*0.035) if S>=h*1.05 else int(S*0.045)   # tall Leos are framed from the cap down to the shins
    def place(arr):
        c=Image.new('RGBA',(S,S),(0,0,0,0)); c.paste(Image.fromarray(arr.astype(np.uint8),'RGBA'),(ox,oy)); return c
    a=np.asarray(cut).astype(np.float32)
    # body: cut edge feathered over a few pixels; tail layer reaches 16px under the body, so the
    # body's soft edge always sits on real fur and no seam or gap shows while the tail sways
    tm=np.asarray(Image.fromarray((_tailmask(a[...,3],cfg)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.5))).astype(np.float32)/255.
    body=a.copy(); body[...,3]*=1-tm
    tail=a.copy(); tail[...,3]*=_tailonly(a[...,3],cfg,MOVES[pose])
    def on_navy(layer): return layer   # 2026-12: no navy box behind Leo any more (w and b are clear cut-outs)
    full,bodyL,tailL=place(a),place(body),place(tail)
    k=size/S; res=lambda im:im.resize((size,size),Image.LANCZOS)
    pct=lambda x,y:(round((x+ox)/S*100,2),round((y+oy)/S*100,2))
    eyes=[[*pct(cx,cy),round(rx/S*100,2),round(ry/S*100,2)] for cx,cy,rx,ry in [(x,y,rx*1.3,ry*1.4) for x,y,rx,ry in cfg['eyes']]]
    # head only (for menus and small icons): a square around the eyes
    (x1,y1,*_),(x2,y2,*_)=cfg['eyes']; hx,hy=(x1+x2)/2,(y1+y2)/2; hs=abs(x2-x1)*3.3+40
    head=cut.crop((int(hx-hs/2),int(hy-hs*0.56),int(hx+hs/2),int(hy+hs*0.44))).resize((160,160),Image.LANCZOS)
    from PIL import ImageDraw
    disc=Image.new('RGBA',(160,160),BG+(255,)); disc.alpha_composite(head)          # round navy badge
    m=Image.new('L',(160,160),0); ImageDraw.Draw(m).ellipse([0,0,159,159],fill=255)
    head=Image.new('RGBA',(160,160),(0,0,0,0)); head.paste(disc,(0,0),m)
    # outfit anchors (see outfits.js): in % of the square frame, and in % of the round head badge
    def anc(pt,box):
        X0,Y0,SZ=box; r=[round((pt[0]-X0)/SZ*100,2),round((pt[1]-Y0)/SZ*100,2),round(pt[2]/SZ*100,2)]
        return r+[pt[3]] if len(pt)>3 else r
    def ancb(pt,box): r=anc(pt[:3],box); return r+[round(pt[3]/box[2]*100,2)]   # back: shoulders + cape length
    full_box=(-ox,-oy,S); head_box=(int(hx-hs/2),int(hy-hs*0.56),hs)
    o={'cap':anc(cfg['cap'],full_box),'neck':anc(cfg['neck'],full_box),'back':ancb(cfg['back'],full_box)}
    oh={k:anc(cfg[k],head_box) for k in ('cap','neck')}
    o['eyes']=[anc((x,y,0),full_box)[:2] for x,y,*_ in cfg['eyes']]; oh['eyes']=[anc((x,y,0),head_box)[:2] for x,y,*_ in cfg['eyes']]
    # movement data and picture frames for leolive.js, as fractions of the square frame
    mv=MOVES[pose]; X=lambda x:round((x+ox)/S,4); Y=lambda y:round((y+oy)/S,4); L=lambda v:round(v/S,4)
    m={'head':[X(mv['head'][0]),Y(mv['head'][1]),L(mv['head'][2]),L(mv['head'][3])],'hy':[Y(v) for v in mv['hy']],'np':[X(mv['np'][0]),Y(mv['np'][1])],
       'ears':[[X(a),Y(b),X(c),Y(d)] for a,b,c,d in mv['ears']],'nose':[X(mv['nose'][0]),Y(mv['nose'][1]),L(mv['nose'][2])],
       'jaw':[X(mv['jaw'][0]),Y(mv['jaw'][1]),L(mv['jaw'][2]),L(mv['jaw'][3])],'body':[X(mv['body'][0]),Y(mv['body'][1]),Y(mv['body'][2]),L(mv['body'][3])],
       'foot':Y(mv['foot']),'tail':[[X(x),Y(y)] for x,y in mv['tail']],'eyes':[[X(x),Y(y),L(rx),L(ry)] for x,y,rx,ry in mv['iris']]}
    m['mouth']=[[X(x),Y(y)] for x,y in mv['mouth']]   # left corner, right corner, upper lip, lowest point
    m['cap']=_capbox(a,cfg,X,Y,L)
    if 'arm' in mv: a_=mv['arm']; m['reach']=mv['reach']; m['sh']=[X(mv['sh'][0]),Y(mv['sh'][1])]; m['arm']=[X(a_[0]),Y(a_[1]),X(a_[2]),Y(a_[3])]; m['armline']=[[Y(y),X(x)] for y,x in mv['armline']]
    bb=cut.getbbox()   # what full() keeps
    m['vh']=[X(head_box[0]),Y(head_box[1]),L(hs)]; m['vf']=[X(bb[0]),Y(bb[1]),L(bb[2]-bb[0]),L(bb[3]-bb[1])]
    big=max(size,min(720,S)); fit=lambda im:im.resize((big,big),Image.LANCZOS)   # the moving layers are sharper: they are shown large in lessons
    return {'m':m,'o':o,'oh':oh,'h':head,'c':res(full),'w':res(on_navy(full)),'t':fit(tailL),'f':fit(bodyL),'p':list(pct(*cfg['pivot'])),'e':eyes}
# which picture each stage of Leo uses (stage names come from LEO_STAGES in course.js)
STAGES={'baby':'sitting','little':'waving-small','kid':'arms-crossed','teen':'arms-crossed','adult':'waving-tall','senior':'hand-on-hip'}
def make_all(size=512):
    cache={}
    for st,pose in STAGES.items():
        if pose not in cache: cache[pose]=make(pose,size)
    return {st:cache[p] for st,p in STAGES.items()}
if __name__=='__main__':
    import sys
    out=sys.argv[1] if len(sys.argv)>1 else 'lemurs-preview.png'
    poses=list(POSES); W=Image.new('RGB',(260*len(poses),520),'white')
    for i,p in enumerate(poses):
        r=make(p,256); W.paste(r['w'],(i*260,0))
        t=r['f'].resize((256,256)); tl=r['t'].resize((256,256)); arr=np.asarray(tl).copy(); arr[...,0]=255; arr[...,1]//=3; t.alpha_composite(Image.fromarray(arr)); W.paste(t,(i*260,260))
        from PIL import ImageDraw; d=ImageDraw.Draw(W)
        px,py=r['p']; d.ellipse([i*260+px*2.56-4,260+py*2.56-4,i*260+px*2.56+4,260+py*2.56+4],fill='lime')
        for x,y,rx,ry in r['e']: d.rectangle([i*260+(x-rx)*2.56,(y-ry)*2.56,i*260+(x+rx)*2.56,(y+ry)*2.56],outline='lime')
    W.save(out)

def full(pose,height=420):
    """the whole Leo, head to toes (nothing cropped), on a clear background, for the welcome stage"""
    cut=load(pose); cut=cut.crop(cut.getbbox())
    k=height/cut.height; return cut.resize((max(1,int(cut.width*k)),height),Image.LANCZOS)
def lineup(height=300):
    """all five Leos side by side, smallest to biggest, on navy (sizes as drawn)"""
    cuts=[load(p) for p in POSES]
    H=max(c.height for c in cuts); k=height/H; gap=int(14*k)
    cuts=[c.resize((max(1,int(c.width*k)),max(1,int(c.height*k))),Image.LANCZOS) for c in cuts]
    pad=int(40*k); W=sum(c.width for c in cuts)+gap*(len(cuts)-1)+2*pad
    out=Image.new('RGBA',(W,height+pad),(0,0,0,0)); x=pad   # clear background (no navy box)
    for c in cuts: out.alpha_composite(c,(x,height+pad//2-c.height)); x+=c.width+gap
    return out
