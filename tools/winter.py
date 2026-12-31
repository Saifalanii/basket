"""What stands in the snow globe. Run with Blender's python next to dio.py: writes winter.bin."""
import math,numpy as np
from math import sin,cos,pi
from dio import Round,lin
from mathutils import Vector,noise as mn
r=np.random.default_rng(12);d=Round(3);A=lambda *v:np.array(v,float)
bump=lambda x,z:.018*sin(5.1*x+1.3)*cos(4.3*z-.6)+.008*sin(11*x-7*z)
ground=lambda x,z:-.52+.13*(1-(x*x+z*z)/.74)+bump(x,z)       # as in globe.ts: the flakes lie down on it
n3=lambda x,y,z,k,o=0:mn.noise(Vector((x*k+o,y*k,z*k)))
SNOW=lin('#eef3ff');unit=lambda v:v/np.linalg.norm(v);UP=A(0,1,0)
TREES=[(-.6,-.2,.86),(-.33,-.55,1.0),(.13,-.62,.74),(.66,-.2,.52)]
MAN=(-.17,.16);my=ground(*MAN);BALLS=[(MAN[0],my+.19,MAN[1],.24),(MAN[0],my+.5,MAN[1],.178),(MAN[0],my+.745,MAN[1],.132)]
# the ground, a little higher where something stands in it
def lie(x,z):
    h=ground(x,z)+.0035*n3(x,0,z,16)+.0015*n3(x,0,z,45)
    for tx,tz,t in TREES:h+=.022*t*math.exp(-((x-tx)**2+(z-tz)**2)/.006)
    return h
P=[]
for i in range(47):
    q=(i/46)*.86;P.append([(q*cos(a),max(lie(q*cos(a),q*sin(a)),-.512) if i>42 else lie(q*cos(a),q*sin(a)),q*sin(a)) for a in np.linspace(0,2*pi,121)])
d.grid(P,SNOW)
def pad(p0,p1,w,h,c=SNOW,n=5,m=5):
    """snow lying along a branch"""
    p0,p1=A(*p0),A(*p1);way=unit(p1-p0);side=unit(np.cross(way,UP));up=np.cross(side,way);o=r.random()*40;G=[]
    for i in range(n):
        t=i/(n-1);k=math.sin(pi*min(1,.10+t*.86))**.6*(1+.5*mn.noise(Vector((t*5+o,o,0))))
        G.append([p0+(p1-p0)*t+side*w*k*s*(1+.35*mn.noise(Vector((t*7,s*3,o))))+up*(h*k*(1-s*s)-.16*h*s*s) for s in np.linspace(-1,1,m)])
    d.grid(G,c)
def fir(x,z,T):
    y0=ground(x,z)-.02;c0=A(x,y0,z)
    d.tube([c0,c0+UP*T*.5,c0+UP*T*.98],lambda t:T*.036*(1-t)+.002,lin('#5b3d28'),9)
    N=int(11+T*6)
    for i in range(N):
        h=i/(N-1);y=T*(.13+.83*h);R=T*(.305*(1-h)**.86+.018);k=max(4,int(round(9*(1-h)**.5+1)));off=r.random()*6
        for j in range(k):
            a=off+(j+.35*(r.random()-.5))/k*2*pi;out=A(cos(a),0,sin(a));L=R*(.86+.28*r.random())
            at=lambda t:c0+UP*(y+T*.02+L*(.10*t-.52*t**1.7*(1-.55*h)))+out*L*t
            side=A(-sin(a),0,cos(a));M=6 if T>.6 else 5
            for q in range(1,M+1):
                t=q/(M+.4);p=at(t);way=at(min(1,t+.1))-p;way=unit(way);l=L*(.50-.27*t);g=lin('#0f5a3c')*(.62+.75*t)*(1+.3*(r.random()-.5))
                for s in(-1,1):d.leaf(p,way*.75+side*s*.85-UP*.10,UP,l,l*.40,g,-.12,.1)
            d.leaf(at(.72),at(1)-at(.72),UP,L*.42,L*.13,lin('#1f7d4c'),-.1,.1)
            # snow on most of them, more on the outer half
            if r.random()<.86:pad(at(.30+.12*r.random())+UP*.004,at(.93)+UP*.004,L*.17,L*.115+.003)
    top=c0+UP*T*.985;pad(top-UP*.0+A(-.006,0,0),top+A(.012,.018,0),.010,.02);d.leaf(top-UP*.02,UP,A(1,0,0),.05,.014,lin('#1f7d4c'))
for t in TREES:fir(*t)
d.inside(ground,start=1)
def ball(x,y,z,R,c,n=44,m=30,flat=.96,rough=.03):
    o=r.random()*30;G=[]
    for i in range(m+1):
        e=pi*i/m;row=[]
        for j in range(n+1):
            a=-2*pi*j/n;v=A(sin(e)*cos(a),cos(e),sin(e)*sin(a));k=1+rough*(1.1*n3(*v,1.7,o)+.45*n3(*v,5,o)+.30*n3(*v,13,o));row.append(A(x,y,z)+v*A(1,flat,1)*R*k)
        G.append(row)
    d.grid(G,c)
for b in BALLS:ball(*b,SNOW)
def on(b,side,up,k=.985):
    v=A(sin(side)*cos(up),sin(up)*.96,cos(side)*cos(up));return A(*b[:3])+v*b[3]*k,v
coal=lin('#17151d')
for s in(-.36,.36):p,_=on(BALLS[2],s,.27);d.blob(*p,.019,coal,2,.35);d.blob(*(p+A(-.006,.007,.0165)),.0035,'#ffffff',1,0)
for i in range(-3,4):p,_=on(BALLS[2],i*.155,-.44+abs(i)*.062);d.blob(*p,.0098,coal,1,.6)
for u in(.32,-.02,-.36):p,_=on(BALLS[1],0,u);d.blob(*p,.019,coal,2,.45)
hx,hy,hz,hr=BALLS[2];bx,by,bz,br=BALLS[1]
# the nose, a real carrot
pts=[A(hx+.01+.012*t*t,hy+.003-.016*t*t,hz+hr*.86+.165*t) for t in np.linspace(0,1,15)]
d.tube(pts,lambda t:.0235*(1-t)**.75*(1+.09*sin(t*46))+.0012,lin('#ff7a12'),12)
# a felt hat with a pink band, snow on it, and a sprig of holly
felt=lin('#2a2638')
with d.at(hx-.012,hy+hr*.76,hz-.01,rx=-.12,rz=.13):
    a=np.linspace(0,2*pi,41)
    line=[(.0,.176),(.085,.178),(.097,.172),(.1,.160),(.095,.09),(.092,.045)]
    brim=[(.092,.020),(.096,.010),(.125,.006),(.155,.012),(.166,.018),(.166,.011),(.15,.001),(.09,-.006),(0,-.006)]
    G=[[(q*cos(t),y+(.010*cos(2*t) if q>.12 else 0)+.0018*sin(9*t+y*50),-q*sin(t)) for t in a] for q,y in line+brim];C=np.array([[felt]*41]*len(G));C[5:7]=lin('#ff2f8b');d.grid(np.array(G),C.reshape(-1,3))
    d.lathe([(.0995,.052),(.1005,.047),(.1,.020),(.098,.016)],lin('#ff2f8b'),40)
    G=[]
    for i in range(9):
        q=i/8;G.append([(.094*q*cos(t)*(1+.05*sin(3*t)),.176+.030*(1-q**3)*(1+.25*sin(2*t+1)*q),-.094*q*sin(t)*(1+.05*sin(3*t))) for t in np.linspace(2*pi,0,33)])
    d.grid(G,SNOW)
    for i in range(7):
        t=2.2+i*.42;pad((.13*cos(t),.012,-.13*sin(t)),(.13*cos(t+.42),.012,-.13*sin(t+.42)),.024,.013,n=4)
    for s in(-1,1):d.leaf((.055,.040,.088),(s*.8,.55,.25),(0,0,1),.058,.030,lin('#1c8a45'),.25)
    for x,y in((.050,.040),(.062,.046),(.057,.030)):d.blob(x,y,.094,.0085,'#e01f35',2,0)
# the scarf: knitted, in stripes
pink,cream=lin('#ff2f8b'),lin('#fff0e2')
def knit(at,N,W,k0,k1,stripes,close=True):
    """at(t) gives the middle, and the two directions across it"""
    G=[];C=[]
    for i in range(N+1):
        t=i/N;p,u,v=at(t);row=[]
        for j in range(W+1):
            b=2*pi*j/W;k=1+.13*abs(sin(b*W/4))*(.6+.4*abs(sin(i*pi/2+j)));row.append(p+(u*cos(b)*k0+v*sin(b)*k1)*k);C.append((pink if int(t*stripes)%2==0 else cream)*(.80+.20*abs(sin(b*W/4)))*(.86+.14*((i+j)%2)))
        G.append(row)
    d.grid(np.array(G),np.array(C))
sy=hy-hr*.83
def ring(t):
    b=2*pi*t;o=A(cos(b),0,sin(b));return A(hx,sy+.007*cos(b)-.004*sin(3*b),hz)+o*.119,o,UP
knit(ring,132,16,.031,.036,16)
for sx,sl,ln in((-.070,-.16,.215),(-.028,.10,.170)):
    def tail(t,sx=sx,sl=sl,ln=ln):
        y=sy-.012-ln*t;e=(y-by)/br;z=bz+math.sqrt(max(.0,1-e*e*.9))*br*.965+.017 if abs(e)<1 else bz+br*.35;z=max(z,hz+.125*(1-t)+.02);return A(hx+sx+sl*.25*t+.006*sin(t*7),y,z),A(-1,0,0),A(0,.15,1)
    knit(tail,40,12,.033,.0115,6.99)
    e,_,_=tail(1.)
    for q in np.linspace(-.027,.027,7):d.tube([e+A(q,.004,0),e+A(q*1.12+.003*r.random(),-.016,.004),e+A(q*1.18,-.034,.003)],lambda t:.0036*(1-.4*t),cream if int(q*400)%2 else pink,5)
# arms of real twigs
bark=lin('#6d4a30')
def twig(p,q,k,bend=.02,n=7):
    p,q=A(*p),A(*q);o=r.random()*9;d.tube([p+(q-p)*t+A(sin(t*7+o),cos(t*5+o),0)*bend*sin(pi*t)*.5 for t in np.linspace(0,1,n)],lambda t:k*(1-.38*t)*(1+.12*sin(t*19+o)),bark*(.85+.3*r.random()),7)
sh=A(bx-br*.80,by+.03,bz);hand=A(bx-.36,by+.21,bz+.05);twig(sh,hand,.0145);[twig(hand,hand+A(*v),.0085,.008,5) for v in((-.05,.080,0),(.014,.090,.01),(-.090,.022,.01))];twig(sh+(hand-sh)*.55,sh+(hand-sh)*.55+A(-.015,.065,.02),.007,.006,4);pad(sh+(hand-sh)*.35+UP*.010,hand+UP*.006,.012,.013)
twig((bx+br*.80,by+.03,bz+.03),(bx+br+.13,by+.07,bz+.1),.0145);e=A(bx+br+.13,by+.07,bz+.1);[twig(e,e+A(*v),.0075,.006,5) for v in((.045,.01,.075),(-.02,.022,.088),(.065,-.045,.045))]
# snow on the hoop (hoop.ts puts it at .42,-.12, turned -.34), on its pole's foot and along the board
gy=ground(.42,-.12)-.04
with d.at(.42,gy,-.12,-.34):
    pad((-.205,.950,.1),(.205,.950,.1),.026,.034,n=12,m=7);d.blob(0,.03,0,.07,SNOW,3,.2,.55,0)
    for s in np.linspace(-.6,3.7,6):pad((.095*cos(s),.718,.225+.095*sin(s)),(.095*cos(s+.7),.718,.225+.095*sin(s+.7)),.012,.011,n=4)
# a bush with red berries, a few stones under snow, a cone or two
for x,z,k in((.36,.46,.115),(-.62,.27,.10),(.68,.24,.07)):
    y=ground(x,z)
    for i in range(15):
        a=r.random()*6.3;w=A(cos(a)*.7,1.0+r.random()*.5,sin(a)*.7);p=A(x,y,z);q=p+unit(w)*k*(1.0+.5*r.random());twig(p,q,.0034,.006,4)
        for t in(.45,.7,.95):
            b=r.random()*6.3;d.leaf(p+(q-p)*t,A(cos(b),.5,sin(b)),UP,.030,.014,lin('#1f7a48'),.1,.3)
        if i%2:d.blob(*(q+UP*.004),.0085,'#e3203a',2,0)
        else:d.blob(*(q+UP*.004),.0115,SNOW,1,.2,.8,0)
d.write('winter',reach=.22,dark=np.array([.13,.19,.34]),samples=48)
