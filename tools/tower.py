"""The Eiffel Tower and the park under it. Run with Blender's python next to dio.py: writes tower.bin and tower-park.bin."""
import math,numpy as np
from math import sin,cos,pi
from dio import Round,Dio,lin
r=np.random.default_rng(8);A=lambda *v:np.array(v,float);UP=A(0,1,0);unit=lambda v:v/np.linalg.norm(v)
# the same sizes as in tower.ts
FOOT,TIP=-1.13,1.2;FIRST,SECOND,THIRD=FOOT+.42,FOOT+.82,FOOT+1.95
wide=lambda y:.028+.437*math.exp(-(y-FOOT)*1.55)*max(0,1-(y-FOOT)/6)
BASE=FOOT+.045   # where the iron stands on the stone
thick=lambda y:.155*(1-(y-FOOT)/(SECOND-FOOT))+.075
d=Round(4)
def iron(y):  # painted in shades, lighter towards the top, as it is
    t=(y-FOOT)/2.33;return lin('#a57a48')*(1-t)+lin('#cfa870')*t
def bar(a,b,k,c=None,sides=4,flat=1):
    a,b=np.asarray(a,float),np.asarray(b,float);w=unit(b-a);ref=UP if abs(w[1])<.9 else A(.7,0,.7);u=unit(np.cross(w,ref));v=np.cross(w,u)
    if sides==4:q=[(u*x*flat+v*y)*k/2 for x,y in((-1,-1),(1,-1),(1,1),(-1,1))]
    else:q=[(u*cos(t)+v*sin(t))*k*.62 for t in(0,2.094,4.189)]
    n=len(q);ca,cb=(iron(a[1]),iron(b[1])) if c is None else (c,c);d.add([a+e for e in q]+[b+e for e in q],[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)],np.array([ca]*n+[cb]*n),.10)
def girder(a,b,side,gap,k,rungs):
    """two thin rails with a zigzag between them, lying in the plane of `side`"""
    a,b=np.asarray(a,float),np.asarray(b,float);o=unit(np.cross(unit(b-a),side))*gap/2;bar(a+o,b+o,k,sides=3);bar(a-o,b-o,k,sides=3)
    for i in range(rungs):s=1 if i%2 else -1;bar(a+(b-a)*i/rungs+o*s,a+(b-a)*(i+1)/rungs-o*s,k*.62,sides=3)
# --- four legs up to the second floor
low=[BASE+(FIRST-.03-BASE)*i/6 for i in range(7)];high=[FIRST+.03+(SECOND-.02-FIRST-.03)*i/6 for i in range(7)]
for sx in(-1,1):
    for sz in(-1,1):
        for steps in(low,high):
            C=[]
            for y in steps:w=wide(y);t=min(thick(y),w*.86);C.append([A(sx*w,y,sz*w),A(sx*(w-t),y,sz*w),A(sx*(w-t),y,sz*(w-t)),A(sx*w,y,sz*(w-t))])
            for i in range(6):
                a,b=C[i],C[i+1]
                for c in range(4):
                    e=(c+1)%4;outer=c in(0,3);n=np.cross(a[e]-a[c],b[c]-a[c]);n=unit(n)
                    bar(a[c],b[c],.0145 if c==0 else .0115);bar(b[c],b[e],.0062)
                    if outer:
                        girder(a[c],b[e],n,.0085,.0028,4);girder(a[e],b[c],n,.0085,.0028,4);m=(a[c]+b[c])/2;m2=(a[e]+b[e])/2;bar(m,m2,.0036)
                        for f in(1/3,2/3):bar(a[c]+(a[e]-a[c])*f,b[c]+(b[e]-b[c])*f,.0024,sides=3)
                    else:bar(a[c],b[e],.0042,sides=3);bar(a[e],b[c],.0042,sides=3)
for sx in(-1,1):
    for sz in(-1,1):
        w,t=wide(BASE),thick(BASE)
        for x,z in((w,w),(w-t,w),(w,w-t),(w-t,w-t)):
            with d.at(sx*x,BASE,sz*z):d.box(.034,.010,.034,iron(BASE)*.8,y=.005,b=.002);d.box(.022,.014,.022,iron(BASE),y=.016,b=.002)
# --- one mast from there to the top
n=21;up=lambda i:SECOND+.03+(THIRD-.02-SECOND-.03)*(1-(1-i/n)**1.22);K=((1,1),(-1,1),(-1,-1),(1,-1))
for i in range(n):
    y,y2=up(i),up(i+1);a,b=wide(y),wide(y2);P=[A(x*a,y,z*a) for x,z in K];Q=[A(x*b,y2,z*b) for x,z in K]
    for c in range(4):
        e=(c+1)%4;o=unit(P[c]+P[e]-A(0,2*y,0));bar(P[c],Q[c],.0125-.0045*i/n);bar(Q[c],Q[e],.0052)
        if i<13:
            girder(P[c],Q[e],o,.0066,.0024,4);girder(P[e],Q[c],o,.0066,.0024,4)
            for f in((.36,.64) if i<8 else (.5,)):bar(P[c]+(P[e]-P[c])*f,Q[c]+(Q[e]-Q[c])*f,.0032)
        else:bar(P[c],Q[e],.0040,sides=3);bar(P[e],Q[c],.0040,sides=3)
    if i%3==1:bar(Q[0],Q[2],.003,sides=3);bar(Q[1],Q[3],.003,sides=3)
for x in(-.012,.012):bar((x,SECOND,0),(x*.6,THIRD-.02,0),.006)     # the lift
# --- arches with their lace, on all four sides
R=.262;cy=FIRST-.06-R;zf=lambda y:wide(max(y,FOOT))
for s in range(4):
    turn=lambda p,s=s:(lambda c,q:A(p[0]*c+p[2]*q,p[1],-p[0]*q+p[2]*c))(cos(s*pi/2),sin(s*pi/2))
    at=lambda a,k:turn(A(cos(a)*k,cy+sin(a)*k,zf(cy+sin(a)*k)+.003));N=28
    for i in range(N):
        a,b=pi*i/N,pi*(i+1)/N
        for k,t in((R,.0085),(R+.017,.0040),(R+.040,.0068)):bar(at(a,k),at(b,k),t)
        bar(at(a,R+.017),at(b,R+.040),.0024,sides=3);bar(at(b,R+.017),at(a,R+.040),.0024,sides=3);bar(at(a,R),at(a,R+.017),.0026,sides=3)
    # and down to the stone, where they stand
    for e in(-1,1):
        for k,t in((R,.0085),(R+.017,.0040),(R+.040,.0068)):bar(at(0 if e>0 else pi,k),turn(A(e*k,BASE,wide(BASE)+.003)),t)
        for q in(.33,.66,1):y=cy+(BASE+.004-cy)*q;bar(turn(A(e*R,y,zf(y)+.003)),turn(A(e*(R+.040),y,zf(y)+.003)),.0030)
    # the girder under the first floor
    y0,y1=FIRST-.064,FIRST-.028;w=wide(y0)-.03;M=20;q=lambda i,y:turn(A(w*(2*i/M-1),y,zf(y)+.004))
    bar(q(0,y0),q(M,y0),.0062);bar(q(0,y1),q(M,y1),.0052)
    for i in range(M):bar(q(i,y0),q(i+1,y1),.0025,sides=3);bar(q(i+1,y0),q(i,y1),.0025,sides=3)
# --- the floors
def floor(y,w,h,posts,arches):
    c=iron(y)
    for hh,e,yy in((h,0,y),(.009,.016,y+h/2),(.007,.010,y-h/2),(.005,.007,y+h*.18)):
        with d.at(0,yy,0):d.box(2*(w+e),hh,2*(w+e),c*(1.12 if e else .92),b=.0015)
    for s in range(4):
        turn=lambda p,s=s:(lambda cc,q:A(p[0]*cc+p[2]*q,p[1],-p[0]*q+p[2]*cc))(cos(s*pi/2),sin(s*pi/2));e=w+.013;p=lambda k,u:turn(A(k*e,y+h/2+u,e))
        bar(p(-1,.034),p(1,.034),.0052);bar(p(-1,.018),p(1,.018),.0024,sides=3)
        for i in range(posts):k=2*i/posts-1;bar(p(k,0),p(k,.034),.0032,sides=3)
        for i in range(arches):  # brackets and dark panels between them along its edge
            k=2*(i+.5)/arches-1;o=w*2/arches
            d.add([turn(A(k*w+x*o*.36,y+yy,w+.0012)) for x,yy in((-1,-h*.38),(1,-h*.38),(1,h*.10),(-1,h*.10))],[(0,1,2,3)],lin('#3a2616'));bar(turn(A(k*w+o/2,y-h*.45,w+.003)),turn(A(k*w+o/2,y+h*.45,w+.003)),.0034)
floor(FIRST,wide(FIRST)+.022,.052,36,20);floor(SECOND,wide(SECOND)+.020,.040,22,12);floor(THIRD,.058,.028,12,6)
for s in range(4):  # small pavilions on the first floor
    a=s*pi/2;c,q=cos(a),sin(a);o=wide(FIRST)*.62
    with d.at(q*o,FIRST+.048,c*o,a):d.box(.17,.040,.055,lin('#7a4a2c'),b=.004);d.box(.18,.006,.065,lin('#d9b27a'),y=.022,b=.002);[d.box(.014,.022,.003,lin('#ffd98a'),x=x,y=-.002,z=.028,b=.0005) for x in np.linspace(-.066,.066,7)]
for yy,w,h in((THIRD+.040,.036,.045),(THIRD+.080,.027,.034)):
    with d.at(0,yy,0):d.box(2*w,h,2*w,iron(yy)*.85,b=.004);[d.box(.007,h*.5,2*w+.003,lin('#ffd98a'),x=x,b=.0005) for x in(-.018,0,.018)];d.box(2*w+.012,.005,2*w+.012,iron(yy)*1.1,y=h/2,b=.001)
d.lathe([(0,THIRD+.140),(.010,THIRD+.136),(.020,THIRD+.122),(.026,THIRD+.100),(.028,THIRD+.097)][::-1],iron(1),16)
d.lathe([(.009,THIRD+.13),(.007,THIRD+.20),(.0045,THIRD+.24),(.002,TIP),(0,TIP)],lin('#d8b47e'),8)
for yy,k in((.165,.017),(.190,.013),(.215,.015),(.24,.010)):
    d.lathe([(0,THIRD+yy-.003),(k,THIRD+yy-.003),(k,THIRD+yy+.003),(0,THIRD+yy+.003)],lin('#c9a068'),10)
d.write('tower',reach=.10,dark=np.array([.46,.38,.32]),samples=24)
# =============== the park
d=Round(9);G0=FOOT-.030;E=.555
grass=[lin('#3f8d33'),lin('#58a83c')];gravel,pale=lin('#d8c39b'),lin('#efe2c4')
def slab(x0,z0,x1,z1,h,c,f=None,m=.02,y=G0):
    nx,nz=max(2,int(abs(x1-x0)/m)+1),max(2,int(abs(z1-z0)/m)+1);P=[[(x,y+h,z) for x in np.linspace(x0,x1,nx)] for z in np.linspace(z1,z0,nz)];C=[[(f(p[0],p[2]) if f else c)*(.92+.16*r.random()) for p in row] for row in P];Dio.grid(d,np.array(P),np.array(C).reshape(-1,3))
    if h>.002:
        for a,b in(((x0,z1),(x1,z1)),((x1,z1),(x1,z0)),((x1,z0),(x0,z0)),((x0,z0),(x0,z1))):d.add([(a[0],y,a[1]),(b[0],y,b[1]),(b[0],y+h,b[1]),(a[0],y+h,a[1])],[(0,1,2,3)],np.asarray(c)*.8)
slab(-E,-E,E,E,.001,gravel,m=.025)
# mown lawns with stripes, edged, between the paths; paving under the tower
mow=lambda x,z:grass[int((x+z)*26+100)%2]
for sx in(-1,1):
    for sz in(-1,1):
        slab(*sorted((sx*.075,sx*.160))[:1],sz*.30 if sz>0 else sz*.535,sorted((sx*.075,sx*.160))[1],sz*.535 if sz>0 else sz*.30,.009,grass[0],mow)
        x0,x1=sorted((sx*.30,sx*.535));z0,z1=sorted((sz*.075,sz*.160));slab(x0,z0,x1,z1,.009,grass[0],mow)
for i in range(-9,10):
    for j in range(-9,10):
        x,z=i*.026,j*.026
        if max(abs(x),abs(z))>.235 or (abs(x)>.06 and abs(z)>.06 and max(abs(x),abs(z))>.21):continue
        q=math.hypot(x,z);c=pale if (i+j)%2 else lin('#c3a77c');c=lin('#c4603c') if abs(q-.15)<.012 else c;slab(x-.0125,z-.0125,x+.0125,z+.0125,.003,c,m=.03)
# the four stone feet: courses of blocks, narrower upwards
stone=[lin(c) for c in('#d9cdb6','#c8bba2','#e4dac6')]
for sx in(-1,1):
    for sz in(-1,1):
        w=wide(BASE)-thick(BASE)/2;T=thick(BASE)+.052;H=BASE-G0
        with d.at(sx*w,0,sz*w):
            y=G0
            for k,(W,h) in enumerate(((T+.030,.20*H),(T+.016,.23*H),(T+.006,.23*H),(T-.004,.22*H),(T+.004,.12*H))):
                m=6 if k not in(0,4) else 5
                for i in range(m):
                    for j in range(m):
                        if k<4 and 0<i<m-1 and 0<j<m-1:continue
                        with d.at(W*((i+.5)/m-.5),y+h/2,W*((j+.5)/m-.5)):d.box(W/m-.0022,h-.0016,W/m-.0022,stone[r.integers(3)]*(.92+.14*r.random()),b=.0024)
                y+=h
            d.box(T-.03,H*.8,T-.03,stone[1]*.9,y=G0+H*.4,b=.002)     # flat on top, and the iron stands on it
def tree(x,z,k,c):
    y=G0+.006;d.tube([(x,y,z),(x+.003,y+k*.9,z),(x,y+k*1.6,z+.002)],lambda t:k*.13*(1-.5*t),lin('#5e4028'),6)
    for i in range(5):
        a=i*2.4;q=k*.62*math.sqrt(i/5);h=2.35-.75*(i/5)+.2*cos(i*1.3);d.blob(x+cos(a)*q,y+k*h,z+sin(a)*q,k*(.74+.18*r.random()),c*(.72+.5*r.random())*(1+.12*(h-1.9)),2,.35,.9,0)
leafy=[lin('#2f7d31'),lin('#4a9a35'),lin('#6cae3a'),lin('#3a8a4a')]
for sx in(-1,1):
    for sz in(-1,1):
        for u in(.268,.335,.402,.469):
            for flip in(0,1):x,z=(sx*.515,sz*(u-.245)) if flip else (sx*(u-.245),sz*.515);tree(x+(r.random()-.5)*.012,z+(r.random()-.5)*.012,.030+.011*r.random(),leafy[r.integers(4)])
        # clipped hedges round the lawns' inner corners and beds of flowers
        for x,z,w_,l_ in((sx*.1175,sz*.305,.085,.012),(sx*.305,sz*.1175,.012,.085)):
            with d.at(x,G0+.018,z):d.box(w_,.020,l_,lin('#2c6b2c'),b=.004)
        for cx,cz in((sx*.1175,sz*.365),(sx*.365,sz*.1175)):
            for i in range(26):
                a=i*2.4;q=.036*math.sqrt(i/26);c=(lin('#ff3f8e'),lin('#ffcf2e'),lin('#ffffff'),lin('#ff6a3c'))[int(q*110)%4];d.blob(cx+cos(a)*q,G0+.0145,cz+sin(a)*q,.0052,c,1,.3,.9,.2)
        # lamps along the paths, with a warm globe, and benches
        for x,z in((sx*.062,sz*.29),(sx*.062,sz*.45),(sx*.29,sz*.062),(sx*.45,sz*.062)):
            with d.at(x,0,z):d.lathe([(.0065,G0),(.0050,G0+.007),(.0022,G0+.013),(.0019,G0+.066),(.0045,G0+.068),(0,G0+.070)],lin('#24382a'),7)
            d.blob(x,G0+.077,z,.0078,'#ffeab0',2,0,1,0)
        for x,z,a in((sx*.066,sz*.37,pi/2),(sx*.37,sz*.066,0)):
            with d.at(x,G0,z,a):d.box(.034,.003,.011,lin('#9a5c2c'),y=.011,b=.0006);d.box(.034,.010,.0025,lin('#9a5c2c'),y=.018,z=-.006*sz if a==0 else -.006*sx,b=.0006);[d.box(.002,.011,.010,lin('#22331f'),x=q,y=.0055,b=.0003) for q in(-.013,.013)]
d.write('tower-park',reach=.09,dark=np.array([.17,.17,.16]),samples=24,crease=58)
