"""Draws the tree stump Leo stands on in lessons (brand/tree/stump.png): lit like a 3D picture, to match his art.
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
def box(z,r):
    for ax in (0,1):
        c=np.cumsum(np.pad(z.astype(np.float64),[(r+1,r) if i==ax else (0,0) for i in (0,1)]),axis=ax); n=z.shape[ax]
        z=np.take(c,np.arange(n)+2*r+1,axis=ax)-np.take(c,np.arange(n),axis=ax)
    return z.astype(np.float32)
def stump(W=1000,H=510):
    """a low cut trunk seen a little from above: bark side with roots, top with year rings. Worked out in 3D, then lit."""
    k=2; cx,cy,rx,q,h=500*k,150*k,370*k,.262,235*k                      # middle of the top, its half width, how flat it looks, height
    N,M=6400,2000; th=np.linspace(-.12,np.pi+.12,N,dtype=np.float32)[None,:]; s=np.linspace(0,1,M,dtype=np.float32)[:,None]
    edge=lambda t:1+.018*np.sin(3*t+.7)+.012*np.sin(7*t+2)+.008*np.sin(13*t)
    lobe=sum(a*np.exp(-((th-c)/w)**2) for c,w,a in ((.12,.16,.9),(.80,.13,.8),(1.45,.12,.55),(2.10,.14,.85),(2.98,.16,1.)))
    warp=(noise(M,N,260,420)-.5)*60; ix=np.clip(np.arange(N)[None,:]+warp,0,N-1).astype(np.int32); iy=np.arange(M)[:,None]
    n=(noise(M,N,700,80)*.5+noise(M,N,380,38)*.32+noise(M,N,90,14)*.18)[iy,ix]   # furrows run up and down
    deep=smooth(.36,.62,n)
    R=rx*(edge(th)+(deep-.6)*.022+s**2.6*(.03+.26*lobe)+.02*np.exp(-(s/.05)**2))
    X,Y,Z=R*np.cos(th),np.broadcast_to(s*h,R.shape)+0,R*np.sin(th)
    d=lambda A,ax:np.gradient(A,axis=ax)
    nx=d(Y,0)*d(Z,1)-d(Z,0)*d(Y,1); ny=d(Z,0)*d(X,1)-d(X,0)*d(Z,1); nz=d(X,0)*d(Y,1)-d(Y,0)*d(X,1); l=np.sqrt(nx*nx+ny*ny+nz*nz)+1e-6
    f=np.sign((nx*np.cos(th)+nz*np.sin(th)).mean()); nx,ny,nz=f*nx/l,f*ny/l,f*nz/l
    light=np.clip(nx*-.46+ny*-.52+nz*.72,0,1.2)*.95+.24+np.clip(nx,0,1)*.10
    light*=(.55+.45*deep)*(1-.45*s**5)
    base,dark,pale=(np.array(c,np.float32) for c in ((150,120,94),(98,74,57),(186,156,126)))
    col=dark+(base-dark)*deep[...,None]; col+=(pale-col)*(smooth(.66,.9,n)*.55)[...,None]
    moss=smooth(.5,.72,noise(M,N,620,430)*.75+noise(M,N,130,70)*.25+.16*np.exp(-(s/.12)**2)+.20*s**3-.13)*(.45+.55*noise(M,N,9,9)); g=np.array([108,130,58],np.float32); col+=(g-col)*(moss*.45)[...,None]
    rgb=np.clip(col*light[...,None]*1.12,0,255).astype(np.uint8)
    lip=np.linspace(.93,1,90,dtype=np.float32)[:,None]                    # closes the gap between the bark and the cut top
    X,Y,Z=np.vstack([X[:1]*lip,X]),np.vstack([np.repeat(Y[:1],90,0),Y]),np.vstack([Z[:1]*lip,Z]); rgb=np.vstack([np.repeat(rgb[:1],90,0),rgb])
    px,py=np.rint(cx+X).astype(np.int32).ravel(),np.rint(cy+Y+Z*q).astype(np.int32).ravel(); o=np.argsort(Z.ravel(),kind='stable')
    im=np.zeros((H*k,W*k,4),np.uint8); ok=(px>=0)&(px<W*k)&(py>=0)&(py<H*k); o=o[ok[o]]
    im[py[o],px[o],:3]=rgb.reshape(-1,3)[o]; im[py[o],px[o],3]=255
    # close the pinholes the steep bark leaves
    a=Image.fromarray(im[...,3]).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)); hole=(np.asarray(a)>0)&(im[...,3]==0)
    w=(im[...,3:]>0).astype(np.float32); blur=lambda z:box(z,4)
    ww=blur(w[...,0])+1e-4; fill=np.dstack([blur(im[...,i]*w[...,0])/ww for i in range(3)]); im[hole,:3]=np.clip(fill[hole],0,255).astype(np.uint8); im[hole,3]=255
    # the cut top
    yy,xx=np.mgrid[0:H*k,0:W*k].astype(np.float32); u=(xx-cx)/rx; v=(yy-cy)/(rx*q); t=np.arctan2(v,u); r=np.hypot(u,v)/edge(np.where(t<-.12,t+2*np.pi,t))
    c0=np.hypot(u+.10,v+.06)                                             # rings sit a little off the middle, as in a real trunk
    m=smooth(0,.95,r); rr=(c0*(1-m)+r*m)*13+.35*np.sin(3*t+1)+.22*np.sin(5*t)+(noise(H*k,W*k,60,130)-.5)*.9
    ring=(.5+.5*np.cos(rr*2*np.pi))**2.2; fine=(.5+.5*np.cos(rr*6*np.pi))
    wood,old,cut=(np.array(c,np.float32) for c in ((232,206,164),(200,164,120),(216,182,136)))
    col=wood+(cut-wood)*(smooth(.15,1,1-r)[...,None]*.5); col+=(old-col)*((ring*.62+fine*.12)[...,None])
    for ang,ln,wd in ((.5,.62,.010),(2.3,.5,.009),(3.9,.7,.011),(5.3,.42,.008)):                       # dry cracks from the middle
        da=np.abs((t-ang-.05*np.sin(r*14)+np.pi)%(2*np.pi)-np.pi); w=wd*(1.15-r/ln)/np.maximum(r,.05); col*=(1-.6*np.clip(1-da/np.maximum(w,1e-4),0,1)*(r<ln)*(r>.03))[...,None]
    col*=(1.03-.13*u-.05*v+(noise(H*k,W*k,3,9)-.5)*.10+(noise(H*k,W*k,40,60)-.5)*.10)[...,None]
    bark=smooth(.925,.95,r)[...,None]; bn=noise(H*k,W*k,8,12); col+=(np.array([84,58,41],np.float32)*(.6+.8*bn)[...,None]-col)*bark
    gm=(smooth(.58,.74,noise(H*k,W*k,50,120)+.12*(r-.8))*smooth(.72,.95,r)*(.5+.5*bn))[...,None]; col+=(np.array([114,138,62],np.float32)-col)*gm*.45
    al=np.clip((1.012-r)*rx*.35,0,1)[...,None]; im=im.astype(np.float32); im[...,:3]=im[...,:3]*(1-al)+np.clip(col,0,255)*al; im[...,3:]=im[...,3:]*(1-al)+255*al
    out=Image.fromarray(im.astype(np.uint8),'RGBA'); p=np.asarray(out).astype(np.float32); p[...,:3]*=p[...,3:]/255                      # shrink with clean edges
    p=np.dstack([np.asarray(Image.fromarray(p[...,i]).resize((W,H),Image.BOX)) for i in range(4)]); p[...,:3]=np.where(p[...,3:]>0,p[...,:3]*255/np.maximum(p[...,3:],1),0)
    return Image.fromarray(np.clip(p,0,255).astype(np.uint8),'RGBA')
if __name__=='__main__':
    os.makedirs(D,exist_ok=True); stump().save(os.path.join(D,'stump.png'))
