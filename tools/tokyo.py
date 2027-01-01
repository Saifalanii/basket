"""A side street in Tokyo at night, after rain: a little bar with red lanterns, a drinks machine, a cherry tree, and the tower. python tokyo.py <scale> <samples> <out>"""
from street import *
sc=new();R=random.Random(11);JP='/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
tar=photo('tar',A+'asphalt_02/',3.0,'xy',(.50,.50,.60),(.25,.75),1.2,gamma=1.1);wet(tar,.45,.46,.56,.55)
quad((-14,FL,8),(14,FL,8),(14,FL,-27),(-14,FL,-27),tar)
line=paint('line','#d9dbe2',.45,0,0,.35)
for x in(-1.02,):pass
# a zebra crossing behind the case, and a kerb
for i in range(-5,7):box(i*.86-.24,i*.86+.24,FL,FL+.006,-3.6,-6.1,line,.002)
kerb=paint('kerb','#8d8f99',.55,0,0,.2);walk=photo('walk',A+'stone_tiles_02/',2.2,'xy',(.55,.56,.66),(.2,.6),1);
box(-14,-1.62,FL,FL+.15,-6.6,-27,kerb,.03);quad((-14,FL+.155,-6.75),(-1.75,FL+.155,-6.75),(-1.75,FL+.155,-27),(-14,FL+.155,-27),walk);box(.92,14,FL,FL+.15,-6.6,-14,kerb,.03);quad((1.04,FL+.155,-6.75),(14,FL+.155,-6.75),(14,FL+.155,-14),(1.04,FL+.155,-14),walk)
wood=paint('wood','#4a2412',.4,0,.3,.3);pale=paint('pale','#b9854d',.5,0,.1,.2);ink=paint('ink','#14161b',.4,.3,.2);plast=paint('plast','#cfc3ae',.8,0,0,.15);paper=glow('paper','#ffdf9e',2.6);tile=paint('tile','#2c3540',.35,0,.4,.15);steel=paint('steel','#9aa0a8',.3,1);white=paint('white','#f4f4f2',.3,0,.5)
# --- the bar: lattice of wood with lit paper behind it, a curtain over the door, a little roof of tiles
X=-2.45;G=FL+.15
box(X-6,X-.1,G,G+4.9,-6.9,-17,plast,.02)
for z0,z1,door in((-7.0,-9.3,0),(-9.5,-11.6,1),(-11.8,-14.1,0),(-14.3,-16.6,0)):
    heap([(X-.06,G+(.0 if door else 1.0),z0),(X-.06,G+(.0 if door else 1.0),z1),(X-.06,G+3.9,z1),(X-.06,G+3.9,z0)],[(0,1,2,3)],paper)
    if not door:box(X-.14,X+.02,G,G+1.0,z0,z1,wood,.02)
    for z in np.arange(z0-.06,z1,-.135 if not door else -.5):box(X-.04,X+.02,G+(.0 if door else .95),G+3.9,z,z-.05,wood,.006)
    for y in(.98,2.0,3.9) if not door else (.05,1.2,2.6,3.9):box(X-.05,X+.035,G+y-.05,G+y+.05,z0,z1,wood,.01)
for z in(-6.95,-9.4,-11.7,-14.2,-16.7):box(X-.16,X+.10,G,G+4.9,z+.12,z-.12,wood,.03)
box(X-.12,X+.12,G+3.95,G+4.9,-6.8,-16.8,wood,.02)
# the roof over the door
for k in range(40):
    z=-6.7-k*.255
    for j in range(5):x=X+.95-j*.25;rod((x,G+4.72+j*.13,z),(x-.30,G+4.72+.155+j*.13,z),.085,tile,10)
V=[(X+1.05,G+4.62,-6.6),(X+1.05,G+4.62,-17),(X-.2,G+5.27,-17),(X-.2,G+5.27,-6.6)];heap(V,[(0,1,2,3)],ink);box(X+.98,X+1.1,G+4.55,G+4.72,-6.6,-17,wood,.02)
# the curtain: five strips of indigo, with the word for bar
ind=cloth('indigo','#1b3f9c',0,.25);z=-9.55;rod((X+.22,G+3.72,-9.45),(X+.22,G+3.72,-11.65),.03,pale)
for i in range(4):
    a=z-i*.505;n=7;V=[(X+.22+.05*math.sin(j*1.3+i),G+3.72-(.0 if k==0 else 1.25),a-.485*j/(n-1)) for k in(0,1) for j in range(n)];heap(V,[(j,j+1,n+j+1,n+j) for j in range(n-1)],ind,True)
for i,c in enumerate('居酒屋'):letters(c,JP,.50,(X+.30,G+3.15,-9.95-i*.62),math.pi/2,white,.004)
# red lanterns, ribbed, lit from inside
def lantern(x,y,z,r=.36,h=.92,word='酒'):
    m=LRED;pr=[];k=44
    for i in range(k+1):t=i/k;pr.append(((r*(.52+.48*math.sin(math.pi*(.12+.76*t))**.55)+.010*math.cos(i*math.pi)),h*t))
    lathe(pr,m,x,y,z,36);rod((x,y-.05,z),(x,y+.02,z),r*.66,ink,20);rod((x,y+h-.02,z),(x,y+h+.06,z),r*.66,ink,20);rod((x,y+h,z),(x,y+h+.35,z),.012,ink,6);lamp((x,y+h*.5,z),22,'#ff4a22',.3)
    for w in word:letters(w,JP,.40,(x+.02,y+h*.5,z+r*.985),0,ink,.003)
LRED=bpy.data.materials.new('lred');LRED.use_nodes=True;N,L=LRED.node_tree.nodes,LRED.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');f=N.new('ShaderNodeLayerWeight');f.inputs[0].default_value=.35;c=N.new('ShaderNodeMix');c.data_type='RGBA';c.inputs[6].default_value=lin('#ff2608');c.inputs[7].default_value=lin('#7a0503');L.new(f.outputs['Facing'],c.inputs[0]);L.new(c.outputs[2],e.inputs[0]);e.inputs[1].default_value=1.15;L.new(e.outputs[0],O.inputs[0])
for i,z in enumerate((-6.75,-8.9,-11.6,-15.0)):lantern(X+(.95,1.25,1.2,1.15)[i],G+(3.3,3.55,3.5,3.5)[i],z)
# what stands in front of it
pot=scan(A,'potted_plant_01',(-2.2,.15,-7.5),.5,1.3);copies(pot,(-2.15,.15,-12.3),2.2,1.35);crate=[paint('cr%d'%i,c,.35) for i,c in enumerate(('#e0b21c','#c8321e'))]
def beer(x,y,z,m):
    w,h,d=.44,.60,.32
    for s in(-1,1):box(x+s*w-.03*s,x+s*w,y,y+h,z+d,z-d,m,.01);box(x-w,x+w,y,y+h,z+s*d,z+s*d-.03*s,m,.01)
    box(x-w,x+w,y,y+.04,z+d,z-d,m,0)
    for i in range(5):
        for j in range(4):gx,gz=x-w+.11+i*.165,z-d+.09+j*.155;rod((gx,y+.04,gz),(gx,y+.46,gz),.055,BOT,10);rod((gx,y+.46,gz),(gx,y+.66,gz),.022,BOT,8);rod((gx,y+.66,gz),(gx,y+.69,gz),.028,steel,8)
BOT=paint('bot','#5b2a0c',.06,0,1)
beer(-2.0,G,-9.25-.0,crate[0]) if 0 else None
beer(-2.05,G,-8.75,crate[0]);beer(-2.05,G+.61,-8.75,crate[1])
# the floors above, with signs that stand out from the wall
box(X-6,X,G+5.3,G+24,-6.9,-17,paint('conc','#6c6f7d',.8,0,0,.2),.02)
pan=paint('pan','#1c2833',.06,0,1);warm=glow('warm','#ffc887',1.6)
for j in range(4):
    for i in range(4):
        z=-7.5-i*2.4;y=G+5.9+j*3.0;heap([(X+.01,y,z),(X+.01,y,z-1.7),(X+.01,y+1.7,z-1.7),(X+.01,y+1.7,z)],[(0,1,2,3)],warm if R.random()<.5 else pan)
        for q in(0,.85,1.7):box(X,X+.06,y,y+1.7,z-q+.03,z-q-.03,steel,.005)
def sign(z,y,h,w,c,txt,ink_=None,size=.62,power=3,off=.25):
    face=glow('s'+txt,c,power);x0=X+off;box(x0-.03,x0+w+.03,y-.03,y+h+.03,z,z-.32,ink,.03);box(x0,x0+w,y,y+h,z+.012,z-.10,face,0)
    for i,t in enumerate(txt):letters('｜' if t=='ー' else t,JP,size,(x0+w/2,y+h-(i+.5)*h/len(txt),z+.03),0,ink_ or wl,.012)
    area((x0+w/2,y+h/2,z+.1),(x0+w/2+1,y-2,z+4),w,h,45*h*w,c,spread=2.6)
    for q in(.2,.8):rod((X,y+h*q,z-.16),(x0,y+h*q,z-.16),.03,steel,8)
wl=glow('wl','#fff6ea',2.2);yel=paint('yel','#ffe23a',.5);dk=paint('dk','#14121c',.5)
sign(-7.3,G+5.42,.92,.44,'#e0060f','酒場',None,.37,1.3,.15);sign(-9.6,G+5.42,1.05,.52,'#0457c8','寿司',None,.43,1.3,.40);sign(-12.6,G+5.42,1.25,.62,'#f2a400','焼鳥',dk,.52,1.3,.70);sign(-16.0,G+5.42,1.55,.50,'#d10a6a','ラーメン',None,.36,1.3,1.35)
# --- the drinks machine on the right
def machine(X0,Z0,turn):
    base=dict(PILE);PILE.clear();W,H,D=.98,3.75,.72;body=paint('mred','#d4121e',.25,0,.7);lite=glow('mlight','#f4fbff',4.2);gl=pane('mg','#ffffff')
    box(-W,W,.06,H,-D,D,body,.05);box(-W+.05,W-.05,0,.1,-D+.05,D-.05,ink,.01);z=D
    box(-W+.10,W-.10,1.62,3.28,z-.02,z+.012,ink,.01);heap([(-W+.13,1.66,z+.015),(W-.13,1.66,z+.015),(W-.13,3.25,z+.015),(-W+.13,3.25,z+.015)],[(0,1,2,3)],lite)
    box(-W+.10,W-.10,3.34,3.66,z-.02,z+.02,white,.02)
    cols=[paint('c%d'%i,c,.15,.0,.8) for i,c in enumerate(('#1a8f3c','#e8e8ea','#e2431d','#1c56c8','#f0b81a','#6b3a1c','#16b5c9'))]
    for r in range(3):
        y=1.72+r*.52;box(-W+.13,W-.13,y-.03,y,z+.0,z+.17,white,.005)
        for i in range(8):
            x=-W+.24+i*.215;c=cols[(i*3+r*2+i//3)%7]
            if r==2:rod((x,y,z+.09),(x,y+.27,z+.09),.062,c,14);rod((x,y+.27,z+.09),(x,y+.37,z+.09),.062,c,14,r2=.026);rod((x,y+.37,z+.09),(x,y+.42,z+.09),.028,white,10)
            else:rod((x,y,z+.09),(x,y+.25,z+.09),.064,c,14);rod((x,y+.25,z+.09),(x,y+.262,z+.09),.056,steel,14);rod((x,y+.09,z+.09),(x,y+.16,z+.09),.0655,cols[(i+r+1)%7],14)
            box(x-.06,x+.06,y-.10,y-.05,z+.165,z+.18,glow('but%d'%(r>1),('#ff5040','#3aa0ff')[r<2],3),.005)
    heap([(-W+.10,1.62,z+.2),(W-.10,1.62,z+.2),(W-.10,3.28,z+.2),(-W+.10,3.28,z+.2)],[(0,1,2,3)],gl);[box(s*(W-.07)-.03,s*(W-.07)+.03,1.58,3.32,z,z+.21,body,.01) for s in(-1,1)];box(-W+.04,W-.04,3.28,3.33,z,z+.21,body,.01);box(-W+.04,W-.04,1.50,1.60,z,z+.21,body,.01)
    box(-W+.2,W-.2,.34,.72,z-.02,z+.03,ink,.03);box(-W+.25,W-.25,.38,.66,z+.02,z+.04,paint('flap','#30343c',.2,0,1),.02);box(.45,.78,.95,1.35,z,z+.04,ink,.02);box(.52,.70,1.20,1.29,z+.03,z+.05,glow('disp','#39ff88',3),0);rod((.60,1.05,z+.03),(.60,1.05,z+.06),.05,steel,14)
    c,s=math.cos(turn),math.sin(turn);mine=dict(PILE);PILE.clear();PILE.update(base)
    for k,p in mine.items():
        v=np.concatenate(p[1]);heap(np.c_[c*v[:,0]+s*v[:,2]+X0,v[:,1]+G,-s*v[:,0]+c*v[:,2]+Z0],p[2],p[0],k[1])
    def at(u,d):return X0+c*u+s*d,Z0-s*u+c*d
    x,z=at(0,D+.03);letters('つめた〜い',JP,.27,(x,G+3.5,z),turn,paint('blue','#1560d8',.4),.003)
    x,z=at(-.3,D+.02);letters('ドリンク',JP,.24,(x,G+1.12,z),turn,white,.003)
    x,z=at(0,D+.5);x2,z2=at(0,D+4);area((x,G+2.4,z),(x2,G+.3,z2),1.6,1.5,170,'#dff0ff')
machine(2.02,-8.1,-.42)
# --- a cherry tree, lit from below
bark=paint('bark','#3a2620',.8,0,0,.3);pts=[]
def grow(p,d,l,r,k):
    d=d/np.linalg.norm(d);q=p+d*l;m=(p+q)/2+rr.normal(size=3)*l*.06;rod(p,m,r,bark,9,r2=r*.88);rod(m,q,r*.88,bark,9,r2=r*.74)
    if k<=2:
        for t in np.linspace(.15,1,5):pts.append(p+(q-p)*t)
    if k==0:return
    for i in range(3 if k>2 else 2+(rr.random()<.6)):
        e=d+rr.normal(size=3)*.62;e[1]=e[1]*.7+.16;grow(q,e,l*rr.uniform(.68,.86),r*.66,k-1)
rr=np.random.default_rng(21);grow(np.array([4.9,G,-11.4]),np.array([-.22,1,.05]),2.05,.25,6)
pts=np.array(pts);pk=[cloth('pk%d'%i,c,0,.45) for i,c in enumerate(('#ffb3cf','#ff8fba','#ffd3e2'))]
for i,m in enumerate(pk):q=pts[rr.integers(0,len(pts),15000)]+rr.normal(size=(15000,3))*.15;leaves(q,.115,m,40+i,1)
for i,m in enumerate(pk):
    q=np.c_[rr.uniform(-2.4,4.2,260),np.full(260,G+.02),rr.uniform(-12,-3.4,260)];q=q[(q[:,2]<-6.7)&((q[:,0]>1.5)|(q[:,0]<-1.8))];leaves(q,.07,m,70+i,.05);q=np.c_[rr.uniform(-2.4,2.6,150),np.full(150,FL+.012),rr.uniform(-6.4,-.2,150)];leaves(q,.07,m,80+i,.05)
area((3.6,G+.2,-10.4),(3.6,G+7,-12.2),1.2,.8,420,'#ffd0c0');area((1.0,G+1.0,-10),(3.2,G+6.5,-12),.8,.8,220,'#ff9ac0')
# a low fence under it
for x in np.arange(1.5,9,.9):box(x-.05,x+.05,G,G+1.15,-13.3,-13.4,ink,.02)
for y in(.35,.72,1.08):rod((1.4,G+y,-13.35),(10,G+y,-13.35),.03,ink)
# cables over the street
for y0,z0,z1 in((7.2,-8,-9),(7.9,-11,-12.5),(7.0,-15,-16)):
    for d in(0,.16,.3):
        P0=[(X+(9-X)*t,G+y0+d-.9*math.sin(math.pi*t),z0+(z1-z0)*t) for t in np.linspace(0,1,14)];[rod(a,b,.014,ink,6) for a,b in zip(P0,P0[1:])]
shrink(.72,-3.4)
# --- the town behind: blocks with lit windows, and the tower
blk=[paint('k%d'%i,c,.8) for i,c in enumerate(('#2a3050','#3a3460','#232a48'))];wn=[glow('w%d'%i,c,p) for i,(c,p) in enumerate((('#ffb765',1.2),('#ffd9a0',1.0),('#7fb0ff',.7),('#ff8f3c',1.2)))]
def tower_block(x,z,w,h,d,seed):
    r=random.Random(seed);y=FL-2;lit_=r.choice((.16,.24,.34));box(x-w,x+w,y,y+h,z,z-d,blk[seed%3],0);nx=max(4,int(w*2/.38));ny=int(h/.44)
    for i in range(nx):
        for j in range(ny):
            if r.random()<lit_*(1.5 if (i//3+j//4+seed)%3==0 else .6):a=x-w+(i+.5)*2*w/nx;b=y+(j+.4)*h/ny;q=wn[r.choice((0,0,1,2,3))];heap([(a-.11,b,z+.02),(a+.11,b,z+.02),(a+.11,b+.22,z+.02),(a-.11,b+.22,z+.02)],[(0,1,2,3)],q)
    if r.random()<.5:ball(x,y+h+.3,z,.12,glow('avi','#ff2a1c',12),n=8)
i=0
for x,z,w,h in((-1.5,-34,2.0,7.0),(2.3,-32,1.5,5.2),(6.0,-36,2.0,6.5),(-3,-52,2.6,13),(2.6,-56,2.4,9),(7,-60,2.6,11.5),(13,-58,3,15),(-6,-72,4,18),(4,-84,3.5,13.5),(19,-88,4,17),(25,-80,4,24),(12,-96,3.4,14),(-1,-100,5,20)):i+=1;tower_block(x,z,w,h,3,i)
ora=glow('ora','#ff3c04',1.9);wht=glow('wht','#ffd9ac',1.5)
def tokyo(X,Z,Y,H):
    wd=lambda t:(.150*math.exp(-t*3.6)+.012*(1-t))*H;T=np.r_[np.linspace(0,.40,11),np.linspace(.44,.72,11),np.linspace(.75,.86,5)]
    band=lambda t:wht if (.52<t<.60 or .68<t<.74 or .80<t<.86) else ora
    for a,b in zip(T,T[1:]):
        p,q=wd(a),wd(b);m=band((a+b)/2);ya,yb=Y+a*H,Y+b*H;C=[(-1,-1),(1,-1),(1,1),(-1,1)]
        for i in range(4):
            c,d=C[i],C[(i+1)%4];A0=(X+c[0]*p,ya,Z+c[1]*p);A1=(X+c[0]*q,yb,Z+c[1]*q);B0=(X+d[0]*p,ya,Z+d[1]*p);B1=(X+d[0]*q,yb,Z+d[1]*q);k=.0042*H*(1-a*.55)
            rod(A0,A1,k,m,6);rod(A0,B1,k*.5,m,5);rod(B0,A1,k*.5,m,5);rod(A1,B1,k*.6,m,5)
    w=wd(.42)*1.55;box(X-w,X+w,Y+.405*H,Y+.452*H,Z-w,Z+w,wht,.02);box(X-w*1.02,X+w*1.02,Y+.422*H,Y+.436*H,Z-w*1.02,Z+w*1.02,ink,0);w=wd(.735)*2.1;rod((X,Y+.725*H,Z),(X,Y+.752*H,Z),w,wht,16);rod((X,Y+.86*H,Z),(X,Y+H,Z),.006*H,ora,8,r2=.002*H);ball(X,Y+H,Z,.008*H,glow('avi2','#ff2a1c',14),n=10)
tokyo(14.6,-112,FL-3,31.5)
sink(.62,.72,.078)
# --- light
mist(-40,.35,'#6a2f86',.55,-9,1);mist(-64,.45,'#7a3a98',.55,-12,2);mist(-92,.55,'#8a3f9c',.55,-16,4);mist(-108,.35,'#a8467c',.6,-18,6)
card(S+'sc-tokyo.png',-195,-48,48,-38,54,float(os.environ.get('CARD','.55')));sky('qwantani_dusk_2_puresky.hdr',0,float(os.environ.get('SKY','.14')),1.0,tint=(.7,.75,1.3))
area((-1.0,G+4.2,-3.5),(.6,FL,-4.5),1.5,1.5,260,'#ff8a5a');area((-.6,G+2.6,-9.6),(1.6,FL,-7.5),3.2,1.2,420,'#ffb866')
ghost(.06);shoot(sys.argv[3],float(sys.argv[1]),int(sys.argv[2]),focus=9.0,stop=float(os.environ.get('STOP','3')),exposure=float(os.environ.get('EXP','0')))
