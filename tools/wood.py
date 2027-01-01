"""The floor of a wood in autumn, for the pumpkin to stand on: python tools/wood.py"""
from dio import *
D=Dio(9);rr=D.r;nz=lambda x,y,z,k,s=0:mn.noise(Vector((x*k+s,y*k+s,z*k)))
out=lambda a:.985*(1+.055*nz(math.cos(a),math.sin(a),0,1.1,3)+.030*nz(math.cos(a),math.sin(a),0,3.4,8))
def high(x,z):
    r=math.hypot(x,z)/out(math.atan2(z,x));return -.985+.020*nz(x,z,0,3.2,2)+.012*nz(x,z,0,9,5)-.045*max(0,(r-.86)/.14)**2+.018*max(0,1-abs(r-.72)/.2)
A=150;rows=[];cols=[]
for i in range(27):                                 # on top: earth and moss
    t=(i/26)**.8
    if t<.38:t=.38*i/ (26*.38**1.25+1e-9) if False else t
    row=[];c=[]
    for j in range(A+1):
        a=j/A*2*math.pi;r=t*out(a);x,z=r*math.cos(a),r*math.sin(a);y=high(x,z);m=min(1,max(0,.5+1.9*nz(x,z,0,2.6,11)+.7*nz(x,z,0,12,4)));y+=.010*m+.004*rr.random()*(j<A);row.append((x,y,z));q=lin('#4a3222')*(.75+.5*rr.random())*(1-m)+lin('#4f7d22')*(.65+.7*rr.random())*m;c.append(q)
    row[-1]=row[0];c[-1]=c[0];rows.append(row);cols.append(c)
D.grid(np.array(rows)[::-1],np.array(cols)[::-1].reshape(-1,3))
rows=[];cols=[]
for i in range(12):                                 # its side: earth, stones and roots in layers
    t=i/11;row=[];c=[]
    for j in range(A+1):
        a=j/A*2*math.pi;k=out(a)*(1-.03*t-.16*t**3)*(1+.030*nz(math.cos(a)*1.0,math.sin(a),t*.6,6,2)*(0<i));x,z=k*math.cos(a),k*math.sin(a);y=high(out(a)*.9999*math.cos(a),out(a)*.9999*math.sin(a))*(1-t)-1.17*t;row.append((x,y,z));q=lin('#3b2618')*(1-t)+lin('#5a4a42')*t;c.append(q*(.7+.6*(.5+nz(x,z,y*3,8,1)))*(1.0 if i else .8))
    c[-1]=c[0];rows.append(row);cols.append(c)
D.grid(np.array(rows),np.array(cols).reshape(-1,3))
for _ in range(46): # stones in the side
    a=rr.random()*6.283;k=out(a)*.915;D.blob(k*math.cos(a),rr.uniform(-1.12,-1.05),k*math.sin(a),rr.uniform(.018,.055),['#5a5058','#463f48','#66594f'][int(rr.integers(3))],2,.6,.7,.2)
def place(lo=.56,hi=.95):
    a=rr.random()*6.283;r=out(a)*rr.uniform(lo,hi);return r*math.cos(a),r*math.sin(a)
def maple(x,y,z,k,c,tip=.35,ry=None):
    lobes=[(0,1.0),(.42,.40),(.80,.92),(1.18,.38),(1.65,.72),(2.2,.30),(2.75,.34)];P=[(0,0,0)];O=[(a,r) for a,r in lobes]+[(math.pi,.16)]+[(-a,r) for a,r in lobes[:0:-1]]
    for a,r in O:P.append((r*math.sin(a),.22*r*r+.10*math.sin(a*3+x*40)*r,-r*math.cos(a)))
    n=len(O);P=np.array(P)+[0,0,.0];cc=np.array([c*.8]+[c*(.9+.45*(r>.6)) for a,r in O])
    with D.at(x,y,z,rr.random()*6.283 if ry is None else ry,k,rr.uniform(-tip,tip),rr.uniform(-tip,tip)):
        D.add(P,[(0,(i+1)%n+1,i+1) for i in range(n)],cc);D.tube([(0,0,0),(.03,.02,.35),(.10,.0,.75)],.022,c*.6,3)
C=[lin(q) for q in('#d9571a','#b8321a','#eda226','#e0761c','#8f3f1c','#f2c23a')]
for i in range(170):x,z=place(.50,.97);maple(x,high(x,z)+.012+.016*rr.random(),z,rr.uniform(.055,.105),C[int(rr.integers(6))]*(.85+.4*rr.random()))
for i in range(520):                                # grass in tufts
    if i%13==0:gx,gz=place(.60,.96)
    x,z=gx+rr.normal()*.012,gz+rr.normal()*.012;h=rr.uniform(.05,.11);w=np.array([rr.normal()*.35,1,rr.normal()*.35]);b=np.array([x,high(x,z),z]);s=np.cross(w,rr.normal(size=3));s/=np.linalg.norm(s);s*=.0042;q=b+w*h*.55;e=b+w*h+np.array([w[0],-.2,w[2]])*h*.5
    D.add([b-s,b+s,q+s*.8,q-s*.8,e],[(0,1,2,3),(3,2,4)],np.array([lin('#2f5a1c')]*2+[lin('#5b8f2c')]*2+[lin('#a5bf4a')])*(.8+.4*rr.random()))
def shroom(x,z,k,lean):
    with D.at(x,high(x,z)-.004,z,rr.random()*6,k,lean,lean*.5):
        D.lathe([(.034,0),(.028,.02),(.021,.05),(.019,.11),(.021,.135)],'#f3ead6',14);D.lathe([(.020,.088),(.040,.076),(.043,.080),(.021,.097)],'#e8dcc2',16)
        D.lathe([(.020,.132),(.074,.122),(.083,.126)],'#e9dcbf',24);line=[(.083,.126),(.082,.138),(.070,.162),(.046,.183),(.020,.192),(0,.194)];D.lathe(line,'#cf1f16',24)
        for i in range(17):
            t=(i+.5)/17;a=i*2.4;ph=t**.6*1.25;r=.083*math.sin(ph);y=.126+.068*math.cos(ph);n=np.array([math.sin(ph)*math.cos(a),math.cos(ph),math.sin(ph)*math.sin(a)]);D.blob(r*math.cos(a),y+.001,r*math.sin(a),.0075*(1.2-.5*t),'#fff8ea',1,.3,.7,0)
for x,z,k,l in((.70,.60,1.25,.10),(.80,.50,.85,-.12),(.61,.70,.62,.16),(-.80,.42,1.0,-.10),(-.86,.31,.66,.12)):shroom(x,z,k,l)
def acorn(x,z):
    with D.at(x,high(x,z)+.018,z,rr.random()*6,rr.uniform(.9,1.2),1.35):
        D.lathe([(0,-.036),(.004,-.032),(.013,-.022),(.016,-.006),(.0155,.004)],'#a8662a',12);D.lathe([(.0185,.0),(.0195,.006),(.015,.015),(.006,.019),(.003,.021),(.003,.030),(0,.031)],'#5e432b',12)
for x,z in((-.30,.86),(-.22,.90),(.22,.88),(-.60,.66),(.45,.80),(.90,-.1),(-.9,-.1)):acorn(x,z)
for _ in range(16):                                  # twigs
    x,z=place(.6,.95);a=rr.random()*6.283;L=rr.uniform(.05,.12);p=[(x+math.cos(a)*L*t+rr.normal()*.004,0,z+math.sin(a)*L*t+rr.normal()*.004) for t in(-1,-.4,.3,1)];D.tube([(q[0],high(q[0],q[2])+.014,q[2]) for q in p],lambda t:.006-.003*t,'#5a4230',5)
edge=[rows[-1][j] for j in range(A+1)];low=lambda x,z:-1.17-.035*(1-min(1,(x*x+z*z)/.75))+.020*nz(x,z,0,3.1,7)+.010*nz(x,z,0,8,9)
under=[];tint=[]                                    # below: bare earth, where it was lifted out of the wood
for i in range(18):
    t=1-i/17;row=[];c=[]
    for j in range(A+1):
        x,y,z=edge[j];x*=t;z*=t;k=min(1,i/3);row.append((x,y*(1-k)+low(x,z)*k,z));q=lin('#5a4a42')*(1-.5*k)+lin('#3b2618')*.5*k;e=min(1,i/7);e=e*e*(3-2*e);c.append(q*(1+.55*e)*((.7+.6*(.5+nz(x,z,y*3,8,1)))*(1-e)+e*(.62+.75*(.5+nz(x,z,0,7,1))))*(.9+.2*rr.random()))
    c[-1]=c[0];row[-1]=row[0];under.append(row);tint.append(c)
D.grid(np.array(under),np.array(tint).reshape(-1,3))
for _ in range(60):
    a=rr.random()*6.283;k=.78*math.sqrt(rr.random());x,z=k*math.cos(a),k*math.sin(a);w=rr.uniform(.012,.048);D.blob(x,low(x,z)+.35*w,z,w,['#7d7078','#665d68','#8c7b6d'][int(rr.integers(3))],1,.5,.6,.2)
for _ in range(15):                                  # roots, half in it
    a=rr.random()*6.283;k=.62*math.sqrt(rr.random());x,z=k*math.cos(a),k*math.sin(a);b=rr.random()*6.283;p=[]
    for i in range(9):p.append((x,low(x,z)-.006+.012*abs(i/8-.5),z));b+=rr.normal()*.38;x+=math.cos(b)*.036;z+=math.sin(b)*.036
    w=rr.uniform(.009,.017);D.tube(p,lambda t,w=w:w*(1-.8*t),'#a88460',6)
D.write('wood',None,.07,dark=.22,scale=1.5)
