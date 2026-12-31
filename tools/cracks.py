"""Three cracks in a pane, with the pieces between them that each catch the light a little differently: python tools/cracks.py"""
import numpy as np,os
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/glass/');os.makedirs(OUT,exist_ok=True)
N=768;S=2;M=N*S
ss=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
for k in range(3):
    r=np.random.default_rng(40+k);y,x=(np.mgrid[0:M,0:M]+.5)/M*2-1;R=np.hypot(x,y)+1e-6
    wob=sum(np.sin(R*f+r.random()*6.3)*a for f,a in((3,.030),(9,.008),(23,.003)))
    A=(np.arctan2(y,x)+wob)%(2*np.pi);n=25+2*k;ray=np.sort((np.arange(n)+r.uniform(-.48,.48,n))/n*2*np.pi)
    reach=.18+.82*r.random(n)**1.5;reach[r.integers(0,n,3)]=[1,.95,.85];reach=np.minimum(reach,.97)
    i=(np.searchsorted(ray,A)-1)%n;a0=ray[i];a1=ray[(i+1)%n];wide=(a1-a0)%(2*np.pi);d0=((A-a0)%(2*np.pi))*R;d1=((a1-A)%(2*np.pi))*R;t=d0/(d0+d1)
    light=np.zeros((M,M));dark=np.zeros((M,M));px=2/M
    glint=.48+.52*ss(gf(r.random((M//8,M//8)),5).repeat(8,0).repeat(8,1)*1.0,.485,.525);glint=gf(glint,4)
    face=np.zeros((M,M))
    def line(d,w,on):
        global light,dark
        c=np.exp(-(d/w)**2)*on*glint;light=np.maximum(light,c);dark=np.maximum(dark,np.exp(-((d-w*1.9)/(w*1.5))**2)*on*.62)
    thin=lambda R:.0030*(1.10-R)+.0010
    line(d0,thin(R),ss(reach[i]-R,0,.10));line(d1,thin(R)*.8,ss(reach[(i+1)%n]-R,0,.10))
    # the crack goes through at a slant, so beside many of them one sees its face
    slant=r.uniform(-.03,.045,n)[i];face=np.maximum(face,ss(slant-d0,-.002,.002)*ss(slant,0,.004)*(d0/np.maximum(slant,.004))**.6*ss(reach[i]-R,0,.25)*ss(R,.03,.12)*.40*glint)
    # cracks from ray to ray: straight pieces, closer together near the blow
    both=np.minimum(reach[i],reach[(i+1)%n]);cell=np.zeros((M,M));sheen=np.zeros((M,M))
    for j,q in enumerate((.05,.085,.13,.20,.29,.42)):
        ends=q*r.uniform(.68,1.35,n);on=(r.random(n)<.80-q*1.45)[i];nxt=(ends[(i+1)%n]*r.uniform(.72,1.3,n)[i]);at=ends[i]*(1-t)+nxt*t;at=at*np.cos(wide/2)/np.maximum(.3,np.cos((t-.5)*wide));here=on*ss(both-at,-.02,.06)
        line(np.abs(R-at),thin(R)*.72,here);cell+=(R>at)*on*(both>at)
    # splinters that leave a ray at a slant
    for _ in range(6):
        q=r.integers(n);s=r.uniform(.08,max(.09,reach[q]*.7));L=r.uniform(.07,.22);b=ray[q]+r.choice([-1,1])*r.uniform(.35,.8);px0,py0=s*np.cos(ray[q]),s*np.sin(ray[q]);u=(x-px0)*np.cos(b)+(y-py0)*np.sin(b);v=np.abs(-(x-px0)*np.sin(b)+(y-py0)*np.cos(b));line(v,.0026,ss(u,0,.01)*ss(L-u,0,L*.7))
    ids=(i*17+cell*7).astype(int);tone=r.random(ids.max()+1)[ids];tilt=r.uniform(0,6.3,ids.max()+1)[ids];inside=ss(both-R,-.05,.22)*(R<both+.1)
    sheen=inside*(.03+.34*tone**4)*(.65+.6*np.sin(x*np.cos(tilt)*7+y*np.sin(tilt)*7+tilt))*np.exp(-R*1.1)
    # crushed to powder where it was struck
    pt=np.concatenate([r.normal(0,.030,(260,2)),r.normal(0,.070,(260,2))]);T=cKDTree(pt);box=R<.24;q,w=T.query(np.stack([x[box],y[box]],1),k=2);e=np.zeros((M,M));e[box]=np.exp(-((q[:,1]-q[:,0])/.0035)**2)*(.45+.55*r.random(520)[w[:,0]]);f=np.zeros((M,M));f[box]=r.random(520)[w[:,0]]
    core=np.exp(-(R/(.050*(1+.5*np.sin(A*3+k)*.5+.25*np.sin(A*7))))**2);light=np.maximum(light,e*np.exp(-(R/.095)**2)*1.0);sheen=np.maximum(sheen,face);sheen=np.maximum(sheen,core*(.35+.65*f));dark=np.maximum(dark,.5*np.exp(-(R/.11)**2)*(1-f))
    halo=gf(light,5*S)*.16;up=np.clip(light+sheen+halo,0,1);dk=np.clip(dark*(1-up),0,1);al=np.clip(up+dk*.75,0,1);c=(up[...,None]*np.array([.97,1.,.995])+(dk*.75)[...,None]*np.array([.06,.10,.17]))/np.maximum(al,1e-3)[...,None]
    im=np.dstack([np.clip(c,0,1),al*ss(1.0-R,0,.05)]);im=np.asarray(Image.fromarray((im*255).astype('uint8'),'RGBA').resize((N,N),Image.LANCZOS));Image.fromarray(im,'RGBA').save(OUT+f'crack-{k+1}.webp',quality=82,method=6)
