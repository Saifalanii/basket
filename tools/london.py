"""A street by the Thames at dusk, after rain: a red telephone box, a lamp, wet setts, and Big Ben over the river. python london.py <scale> <samples> <out>"""
from street import *
sc=new();R=random.Random(7)
setts=photo('setts',A+'cobblestone_floor_08/',2.3,'xy',(.62,.66,.78),(.16,.6),1.5,gamma=1.05);wet(setts,.5,.47,.56,.75)
quad((-14,FL,8),(14,FL,8),(14,FL,-13),(-14,FL,-13),setts)
red=paint('red','#c4060f',.22,0,.7,.16);glass=pane('kg','#ffe9c4');iron=paint('iron','#101215',.35,.5,.3);gold=paint('gold','#ffb64a',.28,1);white=paint('white','#fff4dc',.5);stone=photo('stone',A+'stone_tiles_02/',2.6,'xz',(.80,.80,.86),(.4,.9),1,gamma=1)
cream=glow('opal','#fff0cf',3.4)
# --- the telephone box (K6): a plinth, three doors of 8 rows, a lit sign on each side, and the domed roof
def booth(X,Z,turn):
    c,s=math.cos(turn),math.sin(turn);base=dict(PILE);PILE.clear();W=.86;H=4.55
    box(-W-.06,W+.06,0,.22,-W-.06,W+.06,red,.03)
    for a in(-1,1):
        for b in(-1,1):box(a*W-.10*(a>0)-.0,a*W+.10*(a<0),.2,H,b*W-.10*(b>0),b*W+.10*(b<0),red,.035)
    def side(f):
        # f(u, y, d): u along the side, d out of it
        def bx(u0,u1,y0,y1,d0,d1,m,bv=.012):
            p,q=f(u0,y0,d0),f(u1,y1,d1);box(min(p[0],q[0]),max(p[0],q[0]),y0,y1,min(p[2],q[2]),max(p[2],q[2]),m,bv)
        bx(-W+.08,W-.08,.2,.62,-.07,-.02,red);bx(-W+.20,W-.20,.28,.54,-.03,.0,red);bx(-W+.08,-W+.20,.6,3.72,-.07,-.01,red);bx(W-.20,W-.08,.6,3.72,-.07,-.01,red);bx(-W+.08,W-.08,3.60,3.74,-.07,-.01,red)
        y=np.linspace(.62,3.60,9)
        for h in y[1:-1]:bx(-W+.2,W-.2,h-.022,h+.022,-.06,-.015,red)
        for u in(-.40,.40):bx(u-.020,u+.020,.62,3.6,-.06,-.018,red)
        p=[f(-W+.2,.62,-.045),f(W-.2,.62,-.045),f(W-.2,3.6,-.045),f(-W+.2,3.6,-.045)];heap(p,[(0,1,2,3)],glass)
        bx(-W+.0,W-.0,3.74,4.34,-.06,.02,red,.02);bx(-.62,.62,3.88,4.20,-.0,.035,red,.02);p=[f(-.57,3.92,.04),f(.57,3.92,.04),f(.57,4.16,.04),f(-.57,4.16,.04)];heap(p,[(0,1,2,3)],cream)
        bx(-W-.05,W+.05,4.34,4.46,-.1,.07,red,.03);bx(-.30,.30,4.52,4.60,-.05,.035,red,.02)
        # the low arch over each side
        V=[f(u,4.44+(.34*math.sqrt(max(0,1-(u/(W+.02))**2)) if k else 0),.03) for k in(0,1) for u in np.linspace(-W-.02,W+.02,25)];V+=[f(u,4.44+(.34*math.sqrt(max(0,1-(u/(W+.02))**2)) if k else 0),-.25) for k in(0,1) for u in np.linspace(-W-.02,W+.02,25)]
        heap(V,[(j,j+1,26+j,25+j) for j in range(24)]+[(25+j,26+j,76+j,75+j) for j in range(24)],red)
        # a crown of gold
        o=f(0,4.60,.045);ball(*o,.07,gold,1.5,.9,.4);[ball(*f(u,4.69,.045),.022,gold,n=10) for u in(-.08,-.04,0,.04,.08)]
    side(lambda u,y,d:(u,y,W+d));side(lambda u,y,d:(-u,y,-W-d));side(lambda u,y,d:(W+d,y,-u));side(lambda u,y,d:(-W-d,y,u))
    # the dome
    n=40;V=[];F=[];K=10
    for i in range(K+1):
        t=i/K;q=(W-.02)*math.cos(t*math.pi/2)**.55;y=4.5+.52*math.sin(t*math.pi/2)
        for j in range(n):
            a=2*math.pi*j/n;e=(abs(math.cos(a))**4+abs(math.sin(a))**4)**-.25*(1-t)+t;V.append((q*e*math.cos(a),y,q*e*math.sin(a)))
    heap(V,[(i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n) for i in range(K) for j in range(n)],red,True)
    # inside
    box(-.5,.5,1.5,2.9,-W+.10,-W+.24,iron,.03);box(-.34,-.14,2.1,2.8,-W+.24,-W+.34,iron,.04);box(-W+.1,W-.1,4.25,4.3,-W+.1,W-.1,glow('tube','#ffe2a8',7),0)
    box(.50,.56,1.9,2.35,W-.02,W+.05,gold,.01)
    for p in PILE.values():
        for v in p[1]:x=v[:,0].copy();z=v[:,2].copy();v[:,0]=c*x+s*z+X;v[:,2]=-s*x+c*z+Z;v[:,1]+=FL
    mine=dict(PILE);PILE.clear();PILE.update(base)
    for k,p in mine.items():
        for V,_ in [(np.concatenate(p[1]),0)]:heap(V,p[2],p[0],k[1])
    f='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
    for a in range(4):
        t=turn+a*math.pi/2;q=W+.045;letters('TELEPHONE',f,.185,(X+math.sin(t)*q,FL+4.04,Z+math.cos(t)*q),t,iron,.002)
    lamp((X,FL+3.7,Z),230,'#ffdb9a',.25)
booth(1.86,-7.4,-.42)
# --- lamps of iron, lit
def post(x,z,k=1):
    y=FL;pr=[(0,0),(.27,0),(.27,.12),(.22,.16),(.20,.55),(.23,.60),(.16,.68),(.11,1.0),(.10,1.1),(.13,1.16),(.085,1.24),(.065,3.6),(.10,3.66),(.10,3.74),(.06,3.82),(.05,4.35),(.11,4.45),(.14,4.52)]
    o=lathe([(r*k,h*k) for r,h in pr],iron,x,y,z,24);rod((x-.42*k,y+3.95*k,z),(x+.42*k,y+3.95*k,z),.026*k,iron);[ball(x+s*.43*k,y+3.95*k,z,.05*k,iron,n=12) for s in(-1,1)]
    a,b=4.52*k,5.30*k;q=[(s*.17*k,a,t*.17*k) for s,t in((-1,-1),(1,-1),(1,1),(-1,1))]+[(s*.30*k,b,t*.30*k) for s,t in((-1,-1),(1,-1),(1,1),(-1,1))];q=[(x+p[0],y+p[1],z+p[2]) for p in q]
    for i in range(4):rod(q[i],q[4+i],.018*k,iron,8);rod(q[i],q[(i+1)%4],.018*k,iron,8);rod(q[4+i],q[4+(i+1)%4],.026*k,iron,8);heap([q[i],q[(i+1)%4],q[4+(i+1)%4],q[4+i]],[(0,1,2,3)],opal)
    heap(q[4:]+[(x,y+5.72*k,z)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],iron);rod((x,y+5.66*k,z),(x,y+5.9*k,z),.05*k,iron,12,r2=.01);ball(x,y+5.92*k,z,.045*k,iron,n=12)
    ball(x,y+4.9*k,z,.12*k,glow('flame','#ffc26a',60));lamp((x,y+4.9*k,z),1100*k,'#ffab4d',.12)
opal=pane('opal2','#ffe6b8',.25)
post(-2.15,-7.9,.90);lamp((-2.9,FL+4.6,-2.6),800,'#ffab4d',.15)
# --- the wall of the embankment, and the river behind it
ZB=-10.8;wall=photo('wall',A+'stone_tiles_02/',2.4,'xz',(.72,.74,.84),(.4,.9),1,gamma=.9)
box(-16,16,FL,FL+1.35,ZB+.3,ZB-.3,wall,.03);box(-16,16,FL+1.35,FL+1.58,ZB+.42,ZB-.42,wall,.06)
for x in np.arange(-15,16,3.3):box(x-.36,x+.36,FL,FL+1.9,ZB+.46,ZB-.46,wall,.05);box(x-.42,x+.42,FL+1.9,FL+2.04,ZB+.52,ZB-.52,wall,.06)
# a bench
w=paint('slat','#6b3a1c',.3,0,.5,.2)
for x0 in(-1.25,):
    Z=-9.3
    for i in range(5):box(x0-1.1,x0+1.1,FL+.86+.02*i,FL+.92+.02*i,Z-.1-i*.15,Z+.03-i*.15,w,.015)
    for i in range(4):box(x0-1.1,x0+1.1,FL+1.1+i*.19,FL+1.25+i*.19,Z-.78-i*.05,Z-.72-i*.05,w,.015)
    for x in(x0-.95,x0+.95):rod((x,FL,Z+.05),(x,FL+.86,Z),.04,iron);rod((x,FL,Z-.75),(x,FL+1.85,Z-.9),.04,iron);rod((x,FL+.9,Z+.05),(x,FL+.9,Z-.8),.03,iron);tube([(x,FL+.9,Z+.05),(x,FL+1.28,Z+.08),(x,FL+1.32,Z-.2),(x,FL+1.3,Z-.78)],.03,iron)
shrink(.80,-4.0)
water=paint('water','#10202c',.06,0,0);N,L=water.node_tree.nodes,water.node_tree.links;t=N.new('ShaderNodeNewGeometry');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.35,1.0,1);L.new(t.outputs['Position'],mp.inputs[0]);n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.1;n.inputs['Detail'].default_value=5;L.new(mp.outputs[0],n.inputs['Vector']);u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=.5;u.inputs['Distance'].default_value=.25;L.new(n.outputs[0],u.inputs['Height']);L.new(u.outputs[0],water.node_tree.nodes['Principled BSDF'].inputs['Normal'])
YW=-6.2;quad((-200,YW,-13),(200,YW,-13),(200,YW,-120),(-200,YW,-120),water)
# --- the clock tower, and the long house beside it
lime=paint('lime','#c9a66b',.8,0,0,.16);dusk=paint('dusk','#8a744f',.85,0,0,.15);roof=paint('lead','#46525c',.45,.3,0,.2);lit=glow('lit','#ffb04a',3.2);face=glow('face','#fff2cf',3.2);ink=paint('ink','#15181c',.5)
def gothic(x0,x1,y0,y1,z,nx,ny,sd=None,f=None,win=.35,seed=1):
    "a wall of ribs and pointed windows, some of them lit"
    f=f or (lambda u,y,d:(u,y,z+d));r=random.Random(seed);w=(x1-x0)/nx;h=(y1-y0)/ny
    def bx(u0,u1,a,b,d0,d1,m,bv=.0):p,q=f(u0,a,d0),f(u1,b,d1);box(min(p[0],q[0]),max(p[0],q[0]),a,b,min(p[2],q[2]),max(p[2],q[2]),m,bv)
    for i in range(nx+1):bx(x0+i*w-w*.11,x0+i*w+w*.11,y0,y1,0,w*.30,lime)
    for j in range(ny+1):bx(x0,x1,y0+j*h-h*.07,y0+j*h+h*.07,0,w*.2,lime)
    for i in range(nx):
        for j in range(ny):
            m=lit if r.random()<win else ink;a=x0+i*w;b=y0+j*h
            for k in(.34,.66):bx(a+w*(k-.13),a+w*(k+.13),b+h*.2,b+h*.80,0,w*.03,m)
            bx(a+w*.48,a+w*.52,b+h*.1,b+h*.9,0,w*.12,lime);V=[f(a+w*(.5+q*.4),b+h*(.80+.13*(1-abs(q))),w*.06) for q in(-1,0,1)]+[f(a+w*(.5+q*.4),b+h*.98,w*.06) for q in(-1,0,1)];heap(V,[(0,1,4,3),(1,2,5,4)],lime)
def spire(x,y,z,r,h,m):heap([(x+r*a,y,z+r*b) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]+[(x,y+h,z)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],m)
def ben(X,Z,Y,k):
    W=1.0*k;H=9.2*k;box(X-W,X+W,Y,Y+H,Z-W,Z+W,lime,0)
    sides=[lambda u,y,d:(X+u,y,Z+W+d),lambda u,y,d:(X-W-d,y,Z+u),lambda u,y,d:(X+W+d,y,Z-u)]
    for i,f in enumerate(sides):gothic(-W,W,Y,Y+H,0,5,7,f=f,win=.10,seed=i)
    for a in(-1,1):
        for b in(-1,1):box(X+a*W-.13*k,X+a*W+.13*k,Y,Y+H+2.9*k,Z+b*W-.13*k,Z+b*W+.13*k,lime,.02);spire(X+a*W*1.06,Y+H+2.9*k,Z+b*W*1.06,.12*k,.8*k,lime)
    Q=W*1.12;y=Y+H;box(X-Q,X+Q,y,y+2.55*k,Z-Q,Z+Q,lime,.03)
    for q,o in((.0,.16),(2.45,.2),(-.25,.05)):box(X-Q-o*k,X+Q+o*k,y+q*k,y+(q+.17)*k,Z-Q-o*k,Z+Q+o*k,lime,.03)
    for i,f in enumerate([lambda u,h,d:(X+u,h,Z+Q+d),lambda u,h,d:(X-Q-d,h,Z+u),lambda u,h,d:(X+Q+d,h,Z-u)]):
        c=y+1.28*k;R0=.90*k
        def disc(r,d,m,n=64):heap([f(r*math.cos(2*math.pi*j/n),c+r*math.sin(2*math.pi*j/n),d) for j in range(n)],[tuple(range(n))],m)
        V=[f(s*1.08*k,c+t*1.08*k,.03*k) for s,t in((-1,-1),(1,-1),(1,1),(-1,1))];heap(V,[(0,1,2,3)],gold);disc(R0*1.07,.045*k,ink);disc(R0,.055*k,face)
        def hand(a,l,w,d,m):
            e=np.array([math.sin(a),math.cos(a)]);g=np.array([e[1],-e[0]]);V=[f(*(lambda p:(p[0],c+p[1]))(e*l*t+g*w*s),d) for t,s in((-.2,-1),(-.2,1),(1,.35),(1,-.35))];heap(V,[(0,1,2,3)],m)
        for h in range(60):
            a=h*math.pi/30;e=np.array([math.sin(a),math.cos(a)]);g=np.array([e[1],-e[0]]);l0=.74 if h%5==0 else .88;w=(.030 if h%5==0 else .010)*k
            heap([f(*(lambda p:(p[0],c+p[1]))(e*R0*t+g*w*s),.06*k) for t,s in((l0,-1),(l0,1),(.96,1),(.96,-1))],[(0,1,2,3)],ink)
        for r in(.66,.70):pass
        hand(-.72*1.0,.52*k,.05*k,.07*k,ink);hand(.9,.80*k,.032*k,.075*k,ink)
    y+=2.62*k
    gothic(-W,W,y,y+.75*k,0,7,1,f=sides[0],win=1,seed=5);gothic(-W,W,y,y+.75*k,0,7,1,f=sides[1],win=1,seed=6);box(X-W*.98,X+W*.98,y,y+.75*k,Z-W*.98,Z+W*.98,lime,0)
    def hip(y0,y1,r0,r1,m):heap([(X+r0*a,y0,Z+r0*b) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]+[(X+r1*a,y1,Z+r1*b) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    y+=.75*k;hip(y,y+1.35*k,W*1.10,W*.62,roof);y+=1.35*k;box(X-W*.64,X+W*.64,y,y+.10*k,Z-W*.64,Z+W*.64,gold,.01)
    for a in np.linspace(-.55,.55,6):
        for p in((X+a*W,Z+W*.58),(X-W*.58,Z+a*W),(X+W*.58,Z+a*W)):box(p[0]-.03*k,p[0]+.03*k,y,y+.62*k,p[1]-.03*k,p[1]+.03*k,gold,0)
    box(X-W*.48,X+W*.48,y,y+.62*k,Z-W*.48,Z+W*.48,lit,0);y+=.62*k;box(X-W*.66,X+W*.66,y,y+.10*k,Z-W*.66,Z+W*.66,gold,.01);hip(y+.1*k,y+2.5*k,W*.62,.02*k,roof);rod((X,y+2.4*k,Z),(X,y+3.2*k,Z),.03*k,gold,8);ball(X,y+2.75*k,Z,.09*k,gold,n=12)
TXB,TZB=-4.15,-56
ben(TXB,TZB,-10.5,.875)
x0,x1=-40,50;zh=-52;yh=YW+2.7;box(x0,x1,YW-.1,yh,zh-6,zh,lime,0);gothic(x0,x1,YW+.25,yh,zh,104,3,win=.36,seed=3);heap([(x0,yh,zh),(x1,yh,zh),(x1,yh+1.15,zh-2.4),(x0,yh+1.15,zh-2.4)],[(0,1,2,3)],roof)
for i in range(105):x=x0+(x1-x0)*i/104;spire(x,yh,zh+.1,.09,.75,lime)
for x in(-9.5,2.6,12):
    box(x-1.0,x+1.0,YW,yh+1.7,zh-.5,zh+.9,lime,0);gothic(x-1.0,x+1.0,YW+.3,yh+1.7,zh+.9,3,4,win=.5,seed=int(x+20));[spire(x+a*1.0,yh+1.7,zh+b,.17,1.4,lime) for a in(-1,1) for b in(-.4,.9)];spire(x,yh+1.7,zh+.2,.7,2.1,roof)
# lamps along the far bank, and their light on the stone
for x in np.arange(-38,48,2.3):ball(x,YW+.7,-50,.10,lit,n=10)
for x in np.arange(-36,44,6):area((x,YW+.3,-48.5),(x,YW+4,-52),5,.4,300,'#ffa64a')
area((TXB-.6,yh+1.0,-51),(TXB,yh+7,-55),2,1,1100,'#ffab52');area((TXB-6,yh+1,-52),(TXB,yh+9,-55),1.5,1,500,'#ff9a48')
# --- light
card(S+'sc-london.png',-195,-48,48,-28,46,float(os.environ.get('CARD','1.1')));sky('qwantani_dusk_2_puresky.hdr',float(os.environ.get('TURN','0')),float(os.environ.get('SKY','.5')),1.0,tint=(.8,.85,1.2))
ghost(.08);shoot(sys.argv[3],float(sys.argv[1]),int(sys.argv[2]),focus=9.5,stop=float(os.environ.get('STOP','3')),exposure=float(os.environ.get('EXP','0')))
