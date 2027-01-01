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
    ball(x,y+4.86*k,z,.060*k,glow('flame','#ffc26a',40),sy=1.7);lamp((x,y+4.9*k,z),1100*k,'#ffab4d',.12)
opal=warm('opal2',1.5,.42)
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
YW=-6.2;quad((-200,YW,-13),(200,YW,-13),(200,YW,-52),(-200,YW,-52),water)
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
    "the clock tower: a ribbed shaft, the clock between gilded corners, the belfry, and two iron roofs with a lantern between them"
    W=1.0*k;H=9.2*k;box(X-W,X+W,Y,Y+H,Z-W,Z+W,dusk,0);B=lambda q,y0,y1,m,b=.0:box(X-q,X+q,y0,y1,Z-q,Z+q,m,b)
    def side(q):return [lambda u,y,d:(X+u,y,Z+q+d),lambda u,y,d:(X-q-d,y,Z+u),lambda u,y,d:(X+q+d,y,Z-u)]
    def bx(f,u0,u1,a,b,d,m,d0=0):p,q=f(u0,a,d0),f(u1,b,d);box(min(p[0],q[0]),max(p[0],q[0]),a,b,min(p[2],q[2]),max(p[2],q[2]),m,0)
    def arch(f,u,y,w,h,d,m):heap([f(u+w*a,y+h*b,d) for a,b in((-1,0),(1,0),(1,.68),(.62,.88),(0,1),(-.62,.88),(-1,.68))],[tuple(range(7))],m)
    for i,f in enumerate(side(W)):
        r=random.Random(i+4)
        for n in range(8):u=-W*.80+n*W*1.6/7;bx(f,u-.045*k,u+.045*k,Y,Y+H,.11*k,lime)
        for n in range(7):
            u=-W*.80+(n+.5)*W*1.6/7
            for h in range(7):
                y=Y+H-(h+1)*1.3*k;arch(f,u,y+.16*k,.055*k,.98*k,.02*k,lit if r.random()<.10 else ink)
        for h in range(8):y=Y+H-h*1.3*k;bx(f,-W,W,y-.07*k,y+.07*k,.13*k,lime)
    for a in(-1,1):
        for b in(-1,1):box(X+a*W-.17*k,X+a*W+.17*k,Y,Y+H,Z+b*W-.17*k,Z+b*W+.17*k,lime,.02)
    # the clock: it stands out over the shaft
    Q=W*1.16;y=Y+H
    for q,o in((-.42,.0),(-.28,.07),(-.14,.14)):B(Q+(o-.10)*k,y+q*k,y+(q+.15)*k,lime)
    B(Q,y,y+2.6*k,lime,.02);B(Q+.10*k,y,y+.10*k,gold);B(Q+.18*k,y+2.50*k,y+2.64*k,lime);B(Q+.12*k,y+2.42*k,y+2.50*k,gold)
    for f in side(Q):
        c=y+1.26*k;R0=.95*k
        for n in range(11):u=-Q*.9+n*Q*1.8/10;bx(f,u-.05*k,u+.05*k,y+.12*k,y+.24*k,.05*k,gold)
        def disc(r,d,m,n=64):heap([f(r*math.cos(2*math.pi*j/n),c+r*math.sin(2*math.pi*j/n),d) for j in range(n)],[tuple(range(n))],m)
        def band(r0,r1,d,m,n=64):heap([f(r*math.cos(2*math.pi*j/n),c+r*math.sin(2*math.pi*j/n),d) for j in range(n) for r in(r0,r1)],[(2*j,2*j+1,(2*j+3)%(2*n),(2*j+2)%(2*n)) for j in range(n)],m)
        heap([f(s*1.04*k,c+t*1.02*k,.02*k) for s,t in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,2,3)],blue)
        for s in(-1,1):
            bx(f,s*1.07*k-.04*k,s*1.07*k+.04*k,c-1.06*k,c+1.06*k,.09*k,gold)
            for t in(-1,1):
                for a,b,q in((.90,.88,.10),(.90,.66,.055),(.68,.88,.055),(.96,.50,.035),(.52,.96,.035)):p=f(s*a*k,c+t*b*k,.03*k);ball(*p,q*k,gold,n=10)
        band(R0,R0*1.09,.07*k,gold);disc(R0,.055*k,face);band(R0*.955,R0,.062*k,ink);band(R0*.70,R0*.722,.062*k,ink);band(R0*.30,R0*.315,.062*k,pale)
        for h in range(60):
            a=h*math.pi/30;e=np.array([math.sin(a),math.cos(a)]);g=np.array([e[1],-e[0]]);l0,l1,w=(.73,.95,.042*k) if h%5==0 else (.88,.95,.008*k)
            heap([f(*(lambda p:(p[0],c+p[1]))(e*R0*t+g*w*v),.066*k) for t,v in((l0,-1),(l0,1),(l1,1),(l1,-1))],[(0,1,2,3)],ink)
            if h%5==0:heap([f(*(lambda p:(p[0],c+p[1]))(e*R0*t+g*.006*k*v),.060*k) for t,v in((.1,-1),(.1,1),(.7,1),(.7,-1))],[(0,1,2,3)],pale)
        def hand(a,l,w,d,m):
            e=np.array([math.sin(a),math.cos(a)]);g=np.array([e[1],-e[0]]);heap([f(*(lambda p:(p[0],c+p[1]))(e*l*t+g*w*v),d) for t,v in((-.22,-1),(-.22,1),(.7,.9),(1,0),(.7,-.9))],[(0,1,2,3,4)],m)
        hand(-.72,.58*k,.065*k,.07*k,ink);hand(.9,.84*k,.042*k,.075*k,ink);disc(.07*k,.08*k,ink,16)
    for a in(-1,1):
        for b in(-1,1):x,z=X+a*Q,Z+b*Q;box(x-.10*k,x+.10*k,y-.3*k,y+3.15*k,z-.10*k,z+.10*k,lime,.01);spire(x,y+3.15*k,z,.13*k,.75*k,lime);ball(x,y+3.92*k,z,.05*k,gold,n=8)
    # the belfry, lit from inside
    y+=2.64*k;B(W*.96,y,y+.95*k,dusk)
    for f in side(W*.96):
        for n in range(7):u=-W*.78+n*W*1.56/6;arch(f,u,y+.06*k,.095*k,.74*k,.02*k,lit)
        for n in range(8):u=-W*.91+n*W*1.82/7;bx(f,u-.035*k,u+.035*k,y,y+.95*k,.08*k,lime)
    B(W*1.10,y+.90*k,y+1.0*k,lime);B(W*1.13,y+1.0*k,y+1.05*k,gold)
    # the roofs: iron plates in rows, gilded ridges, small gilded windows
    def hip(y0,y1,r0,r1,m):heap([(X+r0*a,y0,Z+r0*b) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]+[(X+r1*a,y1,Z+r1*b) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    def iron(y0,y1,r0,r1,rows,win,bend=0):
        rr=lambda t:r0+(r1-r0)*t-bend*math.sin(math.pi*t)
        for j in range(rows):
            a,b=j/rows,(j+1)/rows;hip(y0+(y1-y0)*a,y0+(y1-y0)*b,rr(a)+.018*k,rr(b)-.006*k,roof if j%2 else roof2)
        for a in(-1,1):
            for b in(-1,1):
                for j in range(8):t,u=j/8,(j+1)/8;rod((X+a*rr(t),y0+(y1-y0)*t,Z+b*rr(t)),(X+a*rr(u),y0+(y1-y0)*u,Z+b*rr(u)),.030*k,gold,6)
        for t,n,w in win:
            q=rr(t);yy=y0+(y1-y0)*t
            for f in side(q):
                for m in range(n):
                    u=(m-(n-1)/2)*2*q/(n+.35);bx(f,u-w*1.35,u+w*1.35,yy,yy+w*3.3,.05*k,gold,-.3*k);arch(f,u,yy+w*.4,w*.8,w*2.7,.056*k,lit);p=f(u,yy,0);V=[f(u-w*1.7,yy+w*3.2,.06*k),f(u+w*1.7,yy+w*3.2,.06*k),f(u,yy+w*6.0,.02*k),f(u,yy+w*4.2,-.35*k)];heap(V,[(0,1,2),(0,2,3),(1,3,2)],gold)
    y+=1.05*k;iron(y,y+1.45*k,W*1.06,W*.60,9,((.06,5,.060*k),(.48,4,.050*k)),.05*k);y+=1.45*k
    B(W*.68,y,y+.09*k,gold);B(W*.44,y,y+.72*k,lit)
    for f in side(W*.56):
        for n in range(7):u=-W*.54+n*W*1.08/6;bx(f,u-.028*k,u+.028*k,y,y+.70*k,.04*k,gold,-.05*k)
        bx(f,-W*.56,W*.56,y+.52*k,y+.72*k,.03*k,gold,-.05*k)
        for n in range(6):u=-W*.45+n*W*.90/5;arch(f,u,y+.40*k,.055*k,.22*k,.035*k,lit)
    for a in(-1,1):
        for b in(-1,1):spire(X+a*W*.62,y+.72*k,Z+b*W*.62,.06*k,.45*k,gold)
    y+=.72*k;B(W*.70,y,y+.09*k,gold);iron(y+.09*k,y+2.75*k,W*.60,.03*k,13,((.05,3,.050*k),(.34,2,.040*k)),.06*k)
    y+=2.7*k;rod((X,y,Z),(X,y+.95*k,Z),.028*k,gold,8);ball(X,y+.12*k,Z,.11*k,gold,n=12);ball(X,y+.42*k,Z,.06*k,gold,n=12);box(X-.17*k,X+.17*k,y+.64*k,y+.69*k,Z-.02*k,Z+.02*k,gold,0)
gold=paint('gilt','#e0a43a',.34,.75,0,.1);blue=paint('enamel','#2c3f74',.5);pale=paint('opal','#b79f78',.6);roof=paint('lead','#3d4a52',.62,.0,0,.15);roof2=paint('lead2','#55646c',.62,0,0,.15)
TXB,TZB=-3.72,-50.3
ben(TXB,TZB,-9.35,.79)
x0,x1=-40,50;zh=-52;yh=YW+2.7;box(x0,x1,YW-.1,yh,zh-6,zh,lime,0);gothic(x0,x1,YW+.25,yh,zh,104,3,win=.36,seed=3)
for j in range(8):
    a,b=j/8,(j+1)/8;heap([(x0,yh+1.15*a,zh-2.4*a+.05),(x1,yh+1.15*a,zh-2.4*a+.05),(x1,yh+1.15*b,zh-2.4*b),(x0,yh+1.15*b,zh-2.4*b)],[(0,1,2,3)],roof2 if j%2 else roof)
box(x0,x1,yh-.03,yh+.16,zh-.05,zh+.16,lime,0);box(x0,x1,yh+1.13,yh+1.2,zh-2.5,zh-2.35,gold,0)
for i in range(105):x=x0+(x1-x0)*i/104;spire(x,yh,zh+.1,.09,.75,lime);spire(x+.43,yh+1.18,zh-2.4,.03,.20,gold)
for i in range(52):x=x0+1.3+(x1-x0)*i/52;box(x-.16,x+.16,yh+.15,yh+.55,zh-1.1,zh-.25,lime,0);box(x-.10,x+.10,yh+.20,yh+.50,zh-.26,zh-.23,lit,0);heap([(x-.22,yh+.55,zh-.2),(x+.22,yh+.55,zh-.2),(x,yh+.92,zh-.2),(x,yh+.92,zh-1.9)],[(0,1,2),(0,2,3),(1,3,2)],roof2)
for x in(2.6,12):
    box(x-1.0,x+1.0,YW,yh+1.7,zh-.5,zh+.9,lime,0);gothic(x-1.0,x+1.0,YW+.3,yh+1.7,zh+.9,3,4,win=.5,seed=int(x+20));[spire(x+a*1.0,yh+1.7,zh+b,.17,1.4,lime) for a in(-1,1) for b in(-.4,.9)];spire(x,yh+1.7,zh+.2,.7,2.1,roof)
# lamps along the far bank, and their light on the stone
box(-60,60,YW-.2,YW+.42,-53,-48.9,dusk,.02);box(-60,60,YW+.36,YW+.48,-49.1,-48.8,dusk,.02)
for x in np.arange(-38,48,2.3):rod((x,YW+.4,-49),(x,YW+.95,-49),.028,ink,6);ball(x,YW+1.02,-49,.085,lit,n=10)
for x in np.arange(-36,44,6):area((x,YW+.7,-49.8),(x,YW+4,-52),5,.4,170,'#ffa64a')
area((TXB-2.6,YW+3.4,-44),(TXB,1.6,-50),2,1,700,'#ffb45e');area((TXB+1.5,YW+2.2,-45),(TXB,-2,-50),2,1,130,'#ff9a48')
# --- light
card(S+'sc-london.png',-195,-48,48,-38,54,float(os.environ.get('CARD','1.1')));sky('qwantani_dusk_2_puresky.hdr',float(os.environ.get('TURN','0')),float(os.environ.get('SKY','.5')),1.0,tint=(.8,.85,1.2))
ghost(.08);shoot(sys.argv[3],float(sys.argv[1]),int(sys.argv[2]),focus=9.5,stop=float(os.environ.get('STOP','3')),exposure=float(os.environ.get('EXP','0')))
