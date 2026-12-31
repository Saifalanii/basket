"""Mount Fuji on its dish: python tools/fuji.py"""
from dio import *
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc
R,HIGH,BACK,LOW,CR,E=.96,1.02,-.17,-.72,.105,1.05
N=1024;ax=(np.arange(N)+.5)/N*2*E-E;X,Z=np.meshgrid(ax,ax);px=2*E/N
q=lambda r:(np.exp(-2.5*r)-math.exp(-2.5))/(1-math.exp(-2.5))
rad=np.hypot(X,Z-BACK)/R;ang=np.arctan2(Z-BACK,X);ss=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
n1=field(N,7,3);n2=field(N,30,5,4);n3=field(N,90,9,3)
# gullies from top to bottom, that wander a little on their way
wander=ang+.16*(n1-.5)*ss(rad,.1,.6)+.05*(n2-.5)
def ribs(k,seed):
    v=np.random.default_rng(seed).random(k);t=(wander/(2*math.pi)%1)*k;i=t.astype(int);u=t-i;u=u*u*(3-2*u);return v[i%k]*(1-u)+v[(i+1)%k]*u
f1,f2,f3=ribs(15,2),ribs(38,3),ribs(90,5);gul=np.abs(2*f2-1)*.6+np.abs(2*f1-1)*.4
H=HIGH*q(np.clip(rad,0,1))-.075*(1-gul)*ss(rad,CR,.34)*ss(rad,.95,.55)-.018*(1-np.abs(2*f3-1))*ss(rad,.2,.4)*ss(rad,.9,.5)+.030*(n1-.5)*ss(rad,.12,.3)*ss(rad,1,.8)+.010*(n2-.5)*ss(rad,1,.7)
# rain, that runs down and takes the ground along
r=np.random.default_rng(4);h=H/px
def at(p):
    i=p.astype(int);f=p-i;a,b,c,d=h[i[:,0],i[:,1]],h[i[:,0],i[:,1]+1],h[i[:,0]+1,i[:,1]],h[i[:,0]+1,i[:,1]+1];u,v=f[:,0],f[:,1]
    return i,u,v,a*(1-u)*(1-v)+b*(1-u)*v+c*u*(1-v)+d*u*v,np.stack([(c-a)*(1-v)+(d-b)*v,(b-a)*(1-u)+(d-c)*u],1)
for turn in range(26):
    M=5000;a=r.random(M)*6.283;d=(CR+.02+.62*r.random(M)**.8)*R;p=np.stack([(BACK+d*np.sin(a)+E)/px,(d*np.cos(a)+E)/px],1);way=np.zeros((M,2));sed=np.zeros(M);vel=np.ones(M);wat=np.ones(M)
    for s in range(46):
        i,u,v,z0,g=at(p);way=way*.25-g*.75;L=np.linalg.norm(way,axis=1)+1e-6;way/=L[:,None];p2=np.clip(p+way,2,N-4);_,_,_,z1,_=at(p2);dz=z1-z0
        cap=np.maximum(-dz,.01)*vel*wat*3.2;put=np.where(dz>0,np.minimum(dz,sed),np.where(sed>cap,(sed-cap)*.25,-np.minimum((cap-sed)*.22,np.maximum(-dz,0))))
        for di,dj,w in((0,0,(1-u)*(1-v)),(0,1,(1-u)*v),(1,0,u*(1-v)),(1,1,u*v)):np.add.at(h,(i[:,0]+di,i[:,1]+dj),put*w)
        sed-=put;vel=np.sqrt(np.maximum(.2,vel**2-dz*.5));wat*=.975;p=p2
    h=gf(h,.45)
E0=h*px;cut=gf(H,6)-gf(E0,.8);H=gf(E0,.7);lo=ss(rad,1,.86)
H=H*lo
rimh=HIGH*q(CR);jag=.040*(f1-.4)+.018*(f2-.5);bowl=rimh+jag*ss(rad,CR*.5,CR)-.115*np.cos(np.clip(rad/CR,0,1)*math.pi/2);H=H+jag*np.exp(-np.clip(rad-CR,0,1)/.05);H=np.where(rad<CR,bowl,H);H=np.where(np.abs(rad-CR)<.012,gf(H,1.2),H)
# the lake, and the ground round it
c,s_=math.cos(.2),math.sin(.2);lx,lz=X-.27,Z-.76;lake=np.hypot((lx*c-lz*s_)/.42,(lx*s_+lz*c)/.19)+.10*(n2-.5)
H+=.007*(n1-.4)*ss(lake,1,1.4)*ss(rad,.7,1);edge=np.hypot(X,Z);H*=ss(edge,1.045,.97)
H=np.where(lake<1.05,H*ss(lake,1.0,1.08)-.012*ss(lake,1.06,.98),H)
grove=ss(field(N,9,21,3),.47,.60)*ss(rad,.60,.70)*ss(H,.30,.16)*ss(lake,1.15,1.4)*ss(edge,1.02,.96)*ss(Z,.62,.35)
# crowns of a wood seen from far off
from scipy.spatial import cKDTree
pt=r.random((26000,2))*N;dd,ii=cKDTree(pt).query(np.stack(np.mgrid[0:N,0:N],-1).reshape(-1,2),k=1);dd=dd.reshape(N,N);tone=r.random(26000)[ii].reshape(N,N)
crown=np.sqrt(np.clip(1-(dd/4.6)**2,0,1));Hv=H+grove*crown*.013
nn=normal(gf(Hv,.6),2*E);sky=shade(Hv,2*E)*.55+.45*shade(gf(Hv,3),2*E,16,.6);sky=sky/np.percentile(sky,97)
steep=1-nn[...,1]
mix=lambda a,b,t:a*(1-t[...,None])+b*t[...,None]
col=mix(np.broadcast_to(lin('#4c4a63'),(N,N,3)),lin('#8c8198'),np.clip(.45*n2+.75*gul+.5*(f3-.5)-.1,0,1));col=mix(col,lin('#7d4f45'),ss(n1,.52,.68)*.55)
grass=mix(np.broadcast_to(lin('#4f8f3a'),(N,N,3)),lin('#8fb84a'),np.clip((n1-.4)*3,0,1));grass=mix(grass,lin('#3c7536'),ss(n3,.5,.75)*.6)
col=mix(col,grass,ss(rad+.18*(n1-.5)+.10*(n2-.5),.60,.70))
wood=mix(np.broadcast_to(lin('#1f4f30'),(N,N,3)),lin('#4b8a40'),tone*.8)*(.35+.75*crown[...,None]);col=mix(col,wood,grove)
g=np.clip(cut/.010,-1,1);line=.385+.17*(f2-.5)*2+.10*(f3-.5)*2+.07*(f1-.5)*2+.05*g+.03*(n2-.5)*2
snow=ss(rad,line+.028,line-.012)*ss(steep,.80,.62);col=mix(col,lin('#f6f9ff'),snow)
col=mix(col,lin('#5a2f28')*.55,ss(rad,CR+.004,CR-.012))
sand=ss(lake,1.24,1.10);col=mix(col,lin('#e2c78e')*(0.85+.3*n3[...,None]),sand)
shadec=np.stack([sky**1.25,sky**1.2,sky**1.02],-1);shadec=mix(shadec,np.clip(.45+.62*sky,0,1.12)[...,None]*np.array([.97,.99,1.06]),snow*ss(rad,CR,CR+.02));col=col*shadec*(.94+.12*n3[...,None])
save(col,'fuji-land-c');save(nn*.5+.5,'fuji-land-n',False,88)
# the shape itself
RI,SP=84,168;V=[];tt=np.linspace(0,1,RI+1)
for i,t in enumerate(tt):
    for j in range(SP):
        a=j/SP*2*math.pi;ca,sa=math.cos(a),math.sin(a);b=-BACK*sa;far=b+math.sqrt(b*b+1.035**2-BACK**2)   # as far as the rim of the dish
        k=t*.93 if i<=66 else None;d=k*.95 if k is not None else None
        d=(t/tt[66])*min(.72,far*.92) if i<=66 else min(.72,far*.92)+(far-min(.72,far*.92))*(i-66)/(RI-66);V.append((d*ca,BACK+d*sa))
V=np.array(V);smooth=gf(H,1.2);y=mc(smooth,[(V[:,1]+E)/px-.5,(V[:,0]+E)/px-.5],order=1);nv=np.stack([mc(nn[...,k],[(V[:,1]+E)/px-.5,(V[:,0]+E)/px-.5],order=1) for k in range(3)],1)
P=np.stack([V[:,0],y+LOW,V[:,1]],1);F=[]
for i in range(RI):
    for j in range(SP):
        a,b=i*SP+j,i*SP+(j+1)%SP;F+=[(a,b,b+SP),(a,b+SP,a+SP)] if i else [(a,b+SP,a+SP)]
F=[f[::1] for f in F];uv=np.stack([(V[:,0]/E+1)/2,1-(V[:,1]/E+1)/2],1)
f0=np.cross(P[F[900][1]]-P[F[900][0]],P[F[900][2]]-P[F[900][0]]);F=F if f0[1]>0 else [f[::-1] for f in F]
with open(S+'fuji-land.bin','wb') as f:
    f.write(np.array([len(P),len(F)*3,0,0,0],'<f4').tobytes());f.write((np.hstack([P/1.5,nv,uv]).clip(-1,1)*32767).round().astype('<i2').tobytes());f.write(np.array(F,'<u2').ravel().tobytes())
ground=lambda x,z:LOW+float(mc(smooth,[[(z+E)/px-.5],[(x+E)/px-.5]],order=1)[0])
look=lambda A,x,z:float(A[min(N-1,int((z+E)/px)),min(N-1,int((x+E)/px))])
# ---- what stands on it
D=Dio(7);rr=D.r
def pagoda(x,z):
    with D.at(x,ground(x,z)-.004,z,.35,1.18):
        D.box(.15,.016,.15,'#a8a29c',y=.004);D.box(.125,.012,.125,'#bdb6ae',y=.016)
        for i in range(5):
            k=1-i*.11;y=.022+i*.070
            D.box(.084*k,.044,.084*k,'#f3e3c4',y=y+.022,b=.001)
            for a in range(4):
                with D.at(ry=a*math.pi/2):
                    for u in(-1,-.33,.33,1):D.box(.0075,.046,.0075,'#c93422',u*.040*k,y+.022,.0415*k,.0008)
                    D.box(.094*k,.007,.006,'#c93422',0,y+.040,.043*k,.0008);D.box(.100*k,.006,.007,'#c93422',0,y+.005,.050*k,.0008);D.box(.020*k,.030,.004,'#5b2a1e',0,y+.018,.0425*k,.0005)
                    for u in np.linspace(-.9,.9,7):D.box(.004,.004,.030,'#e8c890',u*.055*k,y+.0465,.062*k,.0004)
            # a roof that bends up at its corners, tile by tile
            n=25;half=.088*k;g=[]
            for f in range(4):
                a=f*math.pi/2;G=[];Cc=[]
                for r_ in range(6):
                    t=r_/5;w=half*(1-.80*t);yy=y+.048+.034*t**1.7;row=[];cr=[]
                    for j in range(n):
                        u=j/(n-1)*2-1;up=.017*k*abs(u)**4*(1-t);tile=.0022*(j%2);px_,pz_=u*w,w;row.append((px_*math.cos(a)+pz_*math.sin(a),yy+up+tile,-px_*math.sin(a)+pz_*math.cos(a)));cr.append(lin('#5a6a86')*(1.25 if j%2 else .75))
                    G.append(row);Cc.append(cr)
                D.grid(np.array(G),np.array(Cc).reshape(-1,3));low=[[(p[0]*.99,p[1]-.005,p[2]*.99) for p in G[0]],G[0]];D.grid(np.array(low),'#7a2a20')
        D.lathe([(.007,.372),(.012,.378),(.004,.385),(.004,.40),(.010,.403),(.004,.406),(.009,.416),(.004,.419),(.008,.429),(.003,.432),(.003,.455),(.007,.462),(0,.475)],'#e6b23c',10)
def gate(x,z):
    red='#e03c1c'
    with D.at(x,LOW-.012,z,-.12,1.22):
        for s in(-1,1):
            D.tube([(s*.078,0,0),(s*.070,.195,0)],lambda t:.0125-.0025*t,red,14);D.lathe([(.019,0),(.019,.022),(.014,.027)],'#221d26',14) if False else None
            with D.at(s*.078,0,0):D.lathe([(.0185,0),(.0185,.020),(.0135,.026)],'#221d26',14)
            for w in(-1,1):D.tube([(s*.077,0,w*.030),(s*.075,.085,w*.030)],.006,red,10);D.box(.006,.008,.075,red,s*.0755,.072,0,.001)
            D.box(.018,.010,.020,red,s*.106,.150,0,.001)
        D.box(.232,.013,.014,red,0,.150,0,.002);D.box(.020,.034,.010,'#2a1d22',0,.1745,.002,.001);D.box(.013,.026,.011,'#e6b23c',0,.1745,.0025,.001)
        for yy,hh,w,c in((.196,.013,.020,red),(.2085,.011,.030,red),(.2185,.008,.036,'#23262f')):
            u=np.linspace(-1,1,17);T=[]
            for a,b in((-1,0),(1,0),(1,1),(-1,1),(-1,0)):T.append([(q*(.128 if c!=red or w>.025 else .118),yy-hh/2+b*hh+.020*abs(q)**2.6,a*w/2) for q in u])
            D.grid(np.array(T),c)
            for q in(-1,1):P_=[t[0 if q<0 else -1] for t in T[:4]];D.add(P_,[(0,1,2,3) if q<0 else(3,2,1,0)],c)
def cherry(x,z,k):
    y=ground(x,z)-.004
    with D.at(x,y,z,rr.random()*6,k):
        tips=[];l=rr.random()*.02
        D.tube([(0,0,0),(.004,.03,.003),(l,.062,-.003)],lambda t:.0125*(1-.45*t)+.006*(1-t)**6,'#4d342f',8)
        for i in range(6):
            a=i/6*6.283+rr.random();o=.045+.028*rr.random();e=(l+o*math.cos(a),.098+.030*rr.random(),o*math.sin(a));D.tube([(l,.055,-.003),(l+.5*o*math.cos(a),.084,.5*o*math.sin(a)),e],lambda t:.0058*(1-.7*t),'#4d342f',5);tips.append(e)
        tips+=[(l,.142,0),(l+.02,.13,.015),(l-.02,.125,-.02)];base=1.25*lin(['#ff9cc3','#ffb7d3','#ff86b4'][int(rr.integers(3))])
        for t in tips:
            for _ in range(46):
                q=rr.normal(size=3);q/=np.linalg.norm(q);rad_=.036*rr.random()**.33;p=np.array(t)+q*rad_*np.array([1.05,.72,1.05]);w=q+rr.normal(size=3)*.6
                D.leaf(p,np.cross(q,rr.normal(size=3)),q+[0,.5,0],.0135,.0125,(base*.8+.2)*(.75+.3*(q[1]+1)/2),.1,.14)
    for _ in range(26):
        a,d=rr.random()*6.283,.085*k*rr.random()**.5;px_,pz_=x+d*math.cos(a),z+d*math.sin(a);D.leaf((px_,ground(px_,pz_)+.003,pz_),(math.cos(a*3),0,math.sin(a*3)),(0,1,0),.007,.006,'#ffb0cf',.1)
def pine(x,z,k):
    y=ground(x,z)-.004;g=lin('#1e5236')*(.8+.6*rr.random())
    with D.at(x,y,z,rr.random()*6,k):
        D.tube([(0,0,0),(0,.03,0)],.0055,'#4a342a',5)
        for i in range(5):
            b=.018+.020*i;w=.034*(1-i*.17);n=14;P=[(0,b+.036-.003*i,0)]
            for j in range(n):a=j/n*6.283;o=w*(1 if j%2 else .66)*(1+.12*(rr.random()-.5));P.append((o*math.cos(a),b-(.006 if j%2 else 0),o*math.sin(a)))
            P=np.array(P);c=np.array([g*1.5]+[g*(1.15 if j%2 else .7) for j in range(n)]);D.add(P,[(0,j%n+2 if j<n-1 else 1,j+1) for j in range(n)],c)
def stone(x,z,k,c='#8d8a92'):D.blob(x,ground(x,z)+.002,z,k,c,2,.7,.65)
pagoda(-.56,.66);gate(.26,.78)
for x,z,k in[(-.82,.45,1.1),(-.87,.25,.9),(-.27,.86,1.1),(-.13,.66,.85),(.83,.44,1.1),(.90,.22,.85),(-.43,.90,.75),(.74,.60,.8),(-.70,.36,.8),(.62,.38,.75),(-.33,.55,.8)]:cherry(x,z,k)
c=0
while c<52:
    a=rr.random()*6.283;d=.80+.20*rr.random();x,z=d*math.cos(a),d*math.sin(a)
    if z>.40 or ground(x,z)>LOW+.12:continue
    pine(x,z,.75+.7*rr.random());c+=1
for _ in range(26):
    a=rr.random()*6.283;x,z=.27+.455*math.cos(a)*c_ if False else .27+(.46*math.cos(a)*math.cos(.2)+.215*math.sin(a)*math.sin(.2)),.76+(-.46*math.cos(a)*math.sin(.2)+.215*math.sin(a)*math.cos(.2))
    if math.hypot(x,z)<1.0:stone(x,z,.007+.011*rr.random())
# a red bridge over the narrow end, and a boat
with D.at(-.105,LOW,.80,.55,1):
    u=np.linspace(-1,1,15);Y=.030*(1-u**2)
    D.grid([[(q*.075,y_+.004,-.019) for q,y_ in zip(u,Y)],[(q*.075,y_+.004,.019) for q,y_ in zip(u,Y)]],'#a5673a') if False else D.grid([[(q*.075,y_+.004,.019) for q,y_ in zip(u,Y)],[(q*.075,y_+.004,-.019) for q,y_ in zip(u,Y)]],'#b0703c')
    for w in(-1,1):
        D.tube([(q*.080,y_+.026,w*.019) for q,y_ in zip(u,Y)],.0024,'#d9351b',6);D.tube([(q*.076,y_+.002,w*.0195) for q,y_ in zip(u,Y)],.0036,'#d9351b',6)
        for q in(-1,-.5,0,.5,1):y_=.030*(1-q*q);D.tube([(q*.077,y_-.004,w*.019),(q*.077,y_+.030,w*.019)],.0026,'#d9351b',6);
with D.at(.47,LOW+.001,.70,.5,1):
    g=[[(math.sin(t*math.pi)**.6*.014*s*(1 if v else .6),.002+.012*v+.008*(2*t-1)**2*v,(t*2-1)*.045) for t in np.linspace(.0,1,13)] for s,v in((-1,1),(-1,0),(1,0),(1,1))];D.grid(np.array(g),'#7a4a2c');D.grid(np.array(g)[::-1]*[.8,1,.9],'#a26a3e');D.box(.024,.002,.008,'#d9b27a',0,.011,.01,.0005)
gi=[(tuple(int(q) for q in f)) for f in F];D.write('fuji',(P,gi),.055,dark=.34)
