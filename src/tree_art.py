"""Draws the tree Leo hangs from in lessons (brand/tree/branch.png and leaf.png): lit like a 3D picture, to match his art.
Dev tool, run once when the art should change: python3 tree_art.py"""
import os
import numpy as np
from PIL import Image, ImageFilter
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'brand','tree')
rng=np.random.default_rng(7)
def noise(h,w,gy,gx):
    """soft random pattern with grains of about gy x gx pixels"""
    g=rng.random((max(2,int(h/gy)+2),max(2,int(w/gx)+2))).astype(np.float32)
    return np.asarray(Image.fromarray(g).resize((w,h),Image.BICUBIC))
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def branch(W=3200,H=300):
    x=np.arange(W,dtype=np.float32); u=x/1500                          # u = 1 where it is fully thick
    mid=H*.5+14*np.sin(u*5.2+.6)+7*np.sin(u*13+2)                      # gently crooked
    half=20+34*np.minimum(u,1+(u-1)*.12)**1.15+3.5*np.sin(u*21)+3*np.sin(u*37+1)               # thin at the tip (left), thick near the trunk
    for c,s,a in ((.33,.022,9),(.62,.026,11),(.86,.03,9),(1.25,.03,10),(1.7,.025,9)): half+=a*np.exp(-((u-c)/s)**2)   # knots
    half*=smooth(0,.05,u)*.75+.25
    y=np.arange(H,dtype=np.float32)[:,None]
    rough=(noise(H,W,9,40)-.5)*5+(noise(H,W,4,12)-.5)*2.5
    v=(y-mid+rough*.5)/half                                            # -1 top edge … 1 bottom edge
    # bark: long furrows along the branch, bent around the knots
    n=noise(H,W,5,90)*.55+noise(H,W,3,38)*.3+noise(H,W,2,9)*.15
    dv=np.gradient(n,axis=0)*9; du=np.gradient(n,axis=1)*14
    nz=np.sqrt(np.clip(1-np.minimum(v*v,1),0.02,1)); ny=v+dv; nx=-du
    L=np.array([-.35,-.78,.52]); light=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1.3)
    rim=np.clip(ny,0,1)**3*.16                                          # light coming back from below
    base=np.array([118,84,60],np.float32); dark=np.array([58,38,28],np.float32); pale=np.array([176,138,102],np.float32)
    furrow=smooth(.30,.55,n)[...,None]
    col=dark+(base-dark)*furrow; col=col+(pale-col)*(smooth(.6,.85,n)[...,None]*.6)
    moss=(smooth(.52,.74,noise(H,W,26,120))*np.clip(-v+.1,0,1))[...,None]*.6; col=col+(np.array([112,132,58],np.float32)-col)*moss
    rgb=col*(.30+.98*light+rim)[...,None]
    a=np.clip((1-np.abs(v))*half/1.6,0,1)*smooth(0,.012,u)
    im=np.dstack([np.clip(rgb,0,255),a*255]).astype(np.uint8)
    return Image.fromarray(im,'RGBA')
def leaf(W=360,H=150):
    y,x=np.mgrid[0:H,0:W].astype(np.float32); u=(x-14)/(W-24); c=H*.5+10*np.sin(u*2.6)
    wid=H*.44*np.clip(np.sin(np.pi*np.clip(u,0,1)**.8),0,1)**.85+.01
    v=(y-c)/wid; rib=np.sin((u*15-np.abs(v)*2.3)*np.pi)
    ny=v*.55+np.where(v>0,.28,-.28)*np.exp(-np.abs(v)*2)+rib*.05*np.sign(v); light=np.clip(.74-ny*.55+(noise(H,W,30,60)-.5)*.12,.25,1.25)
    a0=np.array([46,104,44],np.float32); b0=np.array([134,182,72],np.float32)
    col=a0+(b0-a0)*np.clip(.35+.45*light-.25*u,0,1)[...,None]
    col=col*light[...,None]*1.12; mid=np.exp(-(np.abs(y-c)/2.2)**2)*smooth(0,.05,u)*(1-smooth(.9,1,u)); col=col+(np.array([196,214,130],np.float32)-col)*(mid*.75)[...,None]
    vein=np.exp(-((rib-1)/.05)**2)*np.clip(1-np.abs(v),0,1)*.28; col=col+(np.array([182,208,120],np.float32)-col)*vein[...,None]
    al=np.clip((1-np.abs(v))*wid/1.3,0,1)*((u>0)&(u<1)); stem=np.clip(3.2-np.abs(y-H*.5),0,1)*(x<30)
    col=np.where((stem>al)[...,None],np.array([96,92,44],np.float32),col); al=np.maximum(al,stem)
    return Image.fromarray(np.dstack([np.clip(col,0,255),al*255]).astype(np.uint8),'RGBA')
if __name__=='__main__':
    os.makedirs(D,exist_ok=True); branch().resize((2560,240),Image.LANCZOS).save(os.path.join(D,'branch.png')); leaf().save(os.path.join(D,'leaf.png'))
