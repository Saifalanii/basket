"""The floors that stand out of the plane: python3 floors.py logs <mulch.jpg> <out folder> | python3 floors.py steel <out folder> | python3 floors.py marble <out folder>
Each is a height, a colour, and from the height the light in the hollows and a relief for the game."""
import sys,math,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,map_coordinates
what,out=sys.argv[1],sys.argv[-1]
lin=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])
step=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def noise(n,cells,rng,octaves=4):
    "smooth noise that repeats at the edge"
    s=0;k=1;t=0
    for o in range(octaves):
        c=cells*2**o
        if c>n//2:break
        a=rng.random((c,c));a=np.pad(a,3,mode='wrap');y,x=np.mgrid[0:n,0:n]*c/n+3;s=s+k*map_coordinates(a,[y-.5,x-.5],order=3,mode='nearest');t+=k;k*=.55
    return s/t
def finish(name,h,c,deep,cast,quality,size,bump,dark=1.5):
    "h in pixels"
    B=lambda a,s:G(a,s,mode='wrap')
    ao=np.ones_like(h)
    for s in deep:ao*=np.exp(-np.clip(B(h,s)-h,0,None)/s*dark)
    # a lamp high up at the back, a little to the left: what stands up keeps its light off
    sh=np.zeros_like(h)
    for i in range(1,cast+1):sh=np.maximum(sh,np.roll(np.roll(h,i,0),round(i*.45),1)-i*.62-h)
    gy,gx=(np.roll(h,-1,0)-np.roll(h,1,0))/2,(np.roll(h,-1,1)-np.roll(h,1,1))/2;L=1+np.clip(.30*gy+.14*gx,-.35,.35)
    sh=B(sh,1.6);c=c*(ao*(1-.34*np.clip(sh/3,0,1))*L)[...,None]
    im=Image.fromarray((c.clip(0,1)*255).round().astype('u1'));im.resize((size,size),3).save(f'{out}/{name}.jpg',quality=quality)
    b=B(h,.8)*bump;gy,gx=(np.roll(b,-1,0)-np.roll(b,1,0))/2,(np.roll(b,-1,1)-np.roll(b,1,1))/2;n=np.dstack([-gx,gy,np.ones_like(b)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
    Image.fromarray(((n*.5+.5)*255).round().astype('u1')).resize((1024,1024),3).save(f'{out}/{name}-n.webp',quality=82,method=6)
def marble(n,rng):
    "white stone with black smoke in it: wisps that were drawn out one way as it set, and a few thin veins along them"
    w1,w2=noise(n,2,rng,6)-.5,noise(n,2,rng,6)-.5;y,x=np.mgrid[0:n,0:n].astype('f')
    # drawn out along the slant: two steps across for one down still meets itself at the edges
    def at(a,u,v,k):return map_coordinates(np.pad(a,1,mode='wrap'),[(u+w1*n*k)%n+1,(v+w2*n*k)%n+1],order=1)
    a=at(noise(n,3,rng,4),x+y,y,.26);b=at(noise(n,5,rng,4),x+y,y,.30);fine=at(noise(n,9,rng,6),x+y,y,.3);body=noise(n,4,rng,3)
    rid=lambda f,w,m=.5:np.exp(-(np.abs(f-np.quantile(f,m))/w)**1.25)
    thick=step(.50,.80,body);here=step(.40,.62,body)
    smoke=rid(a,.020+.034*thick)*(.30+.75*thick)*(.35+1.0*fine);wisp=rid(b,.034,.6)*.34*(.3+fine);vein=rid(a,.006)*(.45+.5*thick)
    haze=rid(a,.10)*.10*(.4+fine);d=np.clip((smoke*.85+haze)*(.12+.88*here)+wisp*.5*here+.38*vein*(.25+.75*here),0,.92)
    base=lin('#faf9f7')-(.045*(noise(n,4,rng,5)-.5))[...,None];ink=lin('#121215')
    return base*(1-d[...,None])+ink*d[...,None]
if what=='marble':
    # one single block, without a joint
    out_=np.roll(marble(2048,np.random.default_rng(14)),(0,-880),(0,1))   # so that a wisp of it passes behind the case
    Image.fromarray((out_.clip(0,1)*255).round().astype('u1')).save(f'{out}/marble.jpg',quality=84)
elif what=='logs':
    N=1536;r=np.random.default_rng(11);y,x=np.mgrid[0:N,0:N].astype('f')
    m=Image.open(sys.argv[2]).convert('RGB').resize((768,768),3);m=np.tile(np.asarray(m)/255,(2,2,1));g=m.mean(2);m=g[...,None]*.55+m*.45
    h=7+4*(g-.3)*2+2*noise(N,24,r);m=m*.5+m.mean()*.5;col=m*lin('#cf9a5f')*2.35
    # packed from the largest to the smallest, over the edges as well
    P=[]
    for R,tries in((96,4000),(80,5000),(62,7000),(46,9000),(33,14000),(22,20000)):
        for _ in range(tries):
            q=r.random(2)*N;k=R*r.uniform(.9,1.1)
            if all(math.hypot((q[0]-a+N/2)%N-N/2,(q[1]-b+N/2)%N-N/2)>k+c+1.5 for a,b,c in P):P.append((*q,k))
    wide=noise(N,90,r,3);fine=noise(N,300,r,2)
    for X,Y,R in P:
        M=int(R*1.2)+2;ix,iy=int(X),int(Y);j,i=np.mgrid[-M:M+1,-M:M+1];dx,dy=i-(X-ix),j-(Y-iy);a=np.arctan2(dy,dx);d=np.hypot(dx,dy);at=((iy+j)%N,(ix+i)%N);w,f=wide[at],fine[at]
        H=[(k,r.normal(0,.028/k**.6),r.random()*6.28) for k in(2,3,4,5,7)];edge=R*(1+sum(u*np.cos(k*a+p) for k,u,p in H)+.03*(w-.5));t=d/edge
        # the rings are round the pith, which is hardly ever in the middle, and take the outline further out
        px,py=r.normal(0,.10*R,2);e=np.hypot(dx-px*(1-t.clip(0,1)),dy-py*(1-t.clip(0,1)))/edge*(1+.05*(w-.5));n=max(6,int(R/4.6));W=r.uniform(.5,1.5,n)*np.linspace(1.25,.8,n);W=np.r_[0,np.cumsum(W)/W.sum()]*.93
        u=np.interp(e,W,np.arange(n+1));z=u-np.floor(u);late=step(.35,.97,z)*(1-step(.97,1,z));heart=1-step(.48,.62,e+.06*(w-.5));tone=r.normal(0,.05)
        sap,core,dark=lin('#ecc084'),lin(r.choice(['#c98f58','#bf8450','#d29c62'])),lin('#8e5a30')
        c=sap*(1-heart[...,None])+core*heart[...,None];c=c*(1-.36*late[...,None])+dark*.36*late[...,None];c=c*(1+tone+.16*(w-.5)+.20*(f-.5))[...,None]
        s=r.random()*3.14;c*=(1+.035*np.sin((dx*math.cos(s)+dy*math.sin(s))*1.5+3*w))[...,None]
        top=15-1.2*late+1.5*(w-.5)-3*step(.80,.95,t)
        for q in range(r.integers(0,3) if R>40 else 0):   # cracks from drying, widest at the outside
            b=r.random()*6.28;off=(a-b-.10*(w-.5)+math.pi)%(2*math.pi)-math.pi;long=r.uniform(.15,.6);wide_=R*.020*step(long,1,e)+.0;k=(1-step(.6,1.5,np.abs(off)*d/np.maximum(wide_,.35)))*step(long,long+.12,e);k=np.where(np.abs(off)<1,k,0);top-=9*k;c*=(1-.55*k)[...,None]
        pith=1-step(1.2,2.8,e*R);c*=(1-.5*pith)[...,None]
        bark=step(.915,.94,t+.02*(f-.5));bc=(lin('#6e4b31')*(1-w[...,None])+lin('#a07c59')*w[...,None])*(.62+.8*f)[...,None];c=c*(1-bark[...,None])+bc*bark[...,None];top=top*(1-bark)+bark*(12+9*(f-.5)-8*step(.96,1.03,t))
        k=1-step(.992,1.012,t+.02*(f-.5));h[at]=h[at]*(1-k)+top*k;col[at]=col[at]*(1-k[...,None])+c*k[...,None]
    finish('logs',h,col,(3,7),14,70,1400,.30,1.3)
else:
    N=1536;n=10;r=np.random.default_rng(4);y,x=np.mgrid[0:N,0:N].astype('f');s=N/n;big,fine=noise(N,5,r,5),noise(N,200,r,3);h=np.zeros((N,N),'f')
    # brushed along, and scratched from being walked on
    lines=G(r.random((N,N)),(0,26),mode='wrap');lines=(lines-.5)/lines.std();brush=.018*lines
    for j in range(n):
        for i in range(n):
            a=(1 if (i+j)%2 else -1)*math.pi/4;dx=(x-(i+.5)*s+N/2)%N-N/2;dy=(y-(j+.5)*s+N/2)%N-N/2;u=dx*math.cos(a)+dy*math.sin(a);v=-dx*math.sin(a)+dy*math.cos(a);half=.50*s;w=.125*s*np.clip(1-(u/half)**2,0,None);k=np.clip(1-(np.abs(v)/np.maximum(w,.01))**2.4,0,None)*(np.abs(u)<half);h=np.maximum(h,13*(k*k*(3-2*k))**.8*np.clip(1.15-(u/half)**6,0,1))
    h=G(h,4,mode='wrap');up=np.clip(h/13,0,1);dirt=np.clip(G(h,9,mode='wrap')/5,0,1)*(1-step(.1,.5,up));c=np.zeros((N,N,3))+lin('#7f8a93');c*=(.90+.34*(big-.5)+brush+.10*(fine-.5))[...,None];worn=step(.72,.98,up);c=c*(1-.55*worn[...,None])+lin('#cfd8de')*.55*worn[...,None]*(1+brush*2)[...,None];c*=(1-.34*dirt*(.5+big))[...,None]
    from PIL import ImageDraw
    sc=Image.new('L',(N,N));D=ImageDraw.Draw(sc)
    for _ in range(150):
        X,Y=r.random(2)*N;a=r.normal(.2,.9);l=r.exponential(70)+12;v=int(r.uniform(30,120))
        for ox in(-N,0,N):
            for oy in(-N,0,N):D.line((X+ox,Y+oy,X+ox+l*math.cos(a),Y+oy+l*math.sin(a)),fill=v,width=1)
    c+=(G(np.asarray(sc)/255,.7)*.30)[...,None]
    finish('steel',h,c,(7,18),9,86,1024,.26,.6)
