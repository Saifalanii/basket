"""What the oven does to a wafer, as two pictures: its colours, and its blisters and pores as a normal map. python3 cookie-bake.py <out folder>"""
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as g,map_coordinates
W=1024;rng=np.random.default_rng(8);y,x=np.mgrid[0:W,0:W];x=(x+.5)/W*2-1;y=(y+.5)/W*2-1;r=np.hypot(x,y)/.98
def cloud(s,seed):a=g(np.random.default_rng(seed).normal(size=(W,W)),s,mode='wrap');return a/a.std()
big,mid,fine,pore=cloud(60,1),cloud(17,2),cloud(5,3),cloud(1.3,4)
# blisters where the batter bubbled: low domes, some with a dark skin
H=np.zeros((W,W));skin=np.zeros((W,W));n=0
while n<190:
    a,b=rng.uniform(-1,1,2)
    if a*a+b*b>.94:continue
    s=.004+.017*rng.random()**3;cx,cy=(a+1)/2*W,(b+1)/2*W;k=int(s*W*1.6)+3;i0,i1,j0,j1=max(0,int(cy)-k),min(W,int(cy)+k),max(0,int(cx)-k),min(W,int(cx)+k);e=.7+.6*rng.random();yy,xx=np.mgrid[i0:i1,j0:j1];q=np.hypot((xx-cx)*e,(yy-cy)/e)/(s*W/1.3);q=q*(1+.10*mid[i0:i1,j0:j1]);d=np.clip(1-q**2,0,1)**.8
    H[i0:i1,j0:j1]=np.maximum(H[i0:i1,j0:j1],d*s*W*.20);skin[i0:i1,j0:j1]=np.maximum(skin[i0:i1,j0:j1],d*rng.choice([.1,.25,.6],p=[.5,.35,.15]));n+=1
pits=np.clip(pore-2.5,0,1)*.9;H=g(H,1.0)+.45*mid+.22*fine-.9*g(pits,.8)
lin=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])**2.2
def ramp(t,stops):
    t=np.clip(t,0,1);return np.stack([np.interp(t,[s[0] for s in stops],[lin(s[1])[k] for s in stops]) for k in range(3)],2)
# browned at the edge, in an uneven ring, paler in the middle
ring=np.clip((r+.022*big+.010*mid-.84)/.20,0,1)**2.0
t=.30+.065*big+.05*mid+.03*fine+.46*ring+.30*skin-.10*(1-np.clip(r,0,1))+.22*pits
c=ramp(t,[(0,'#f4cf8a'),(.25,'#eab765'),(.5,'#d9943f'),(.72,'#b5681f'),(.9,'#8f4a16'),(1,'#6b330f')]);c*=(1-.25*pits)[...,None]
Image.fromarray((np.clip(c,0,1)**(1/2.2)*255).round().astype('u1')).save(sys.argv[1]+'/cookie.webp',quality=86,method=6)
dy,dx=np.gradient(H);m=np.stack([-dx*.9,dy*.9,np.ones_like(dx)],2);m/=np.linalg.norm(m,axis=2)[...,None]
Image.fromarray(((m*.5+.5)*255).round().astype('u1')).resize((768,768),3).save(sys.argv[1]+'/cookie-n.webp',quality=82,method=6)
