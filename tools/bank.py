"""The south bank of the Thames, under the wheel: python tools/bank.py"""
from dio import *
D=Dio(5);rr=D.r;Y=-1.04;T=Y+.0055;RAD=.978
# flagstones, a lawn, and the wall along the river
def flat(x0,x1,z0,z1,nx,nz,col,y=T,gap=.0014):
    for i in range(nx):
        for j in range(nz):
            s=(j%2)*.5;a=x0+(x1-x0)*(i+s)/nx;b=a+(x1-x0)/nx;c=z0+(z1-z0)*j/nz;d=c+(z1-z0)/nz
            if max(math.hypot(q,w) for q in(a,b) for w in(c,d))>RAD:continue
            g=gap;D.add([(a+g,y,d-g),(b-g,y,d-g),(b-g,y,c+g),(a+g,y,c+g)],[(0,1,2,3)],col(0),.16)
n=64;a=np.linspace(math.asin(.17/RAD),math.pi-math.asin(.17/RAD),n);rim=[(RAD*math.cos(t),-RAD*math.sin(t)) for t in a]
D.add([(0,T-.0015,-.4)]+[(x,T-.0015,z) for x,z in rim],[(0,i+1,i+2) for i in range(n-1)]+[(0,n,1)],'#6f6b66')
D.grid([[(x,T-.0015,z) for x,z in rim],[(x,Y-.03,z) for x,z in rim]],'#57534f')
flat(-.96,.96,-.30,-.19,46,3,lambda _:'#b9b2a6');flat(-.96,.96,-.40,-.30,46,3,lambda _:'#a59d92')
# the road
D.box(1.80,.002,.085,'#3d3d42',0,T,-.452,.0004)
for x in np.linspace(-.8,.8,17):D.box(.045,.0024,.0035,'#e9e6da',x,T,-.452,.0002)
flat(-.86,.86,-.56,-.50,42,2,lambda _:'#b9b2a6')
lawn=[]
for i in range(29):
    row=[]
    for j in range(61):z=-.565-i/28*.40;w=math.sqrt(max(0,(RAD-.01)**2-z*z));x=(j/60*2-1)*min(w,.82);row.append((x,T+.004+.010*mn.noise(Vector((x*6,z*6,1)))+.003*rr.random(),z))
    lawn.append(row)
lawn=np.array(lawn);c=np.array([lin('#4f8f3a')*(.8+.5*mn.noise(Vector((x*9,z*9,4)))+.3*rr.random()) for x,y,z in lawn.reshape(-1,3)]);D.grid(lawn[::-1],c.reshape(29,61,3)[::-1].reshape(-1,3))
for i in range(24):    # granite blocks
    w=1.93/24;x=-.965+w*(i+.5)
    if abs(x)+w/2>.963:continue
    D.box(w-.002,.028,.034,lin('#a39d94')*(.8+.35*rr.random()),x,Y-.012,-.17,.002);D.box(w-.001,.030,.030,lin('#b1aba0')*(.8+.35*rr.random()),x,Y+.016,-.171,.002);D.box(w+.0002,.010,.040,'#cbc5b9',x,Y+.036,-.170,.002)
    if i%3==1:D.tube([(x+.009*math.cos(t),Y+.012+.009*math.sin(t),-.150) for t in np.linspace(0,6.283,13)],.0018,'#2a2a30',6)
def lamp(x,z,y=Y+.041):
    with D.at(x,y,z):
        D.lathe([(.011,0),(.011,.006),(.007,.012),(.0045,.02),(.0035,.066),(.006,.070),(.006,.074),(.003,.078),(.010,.082),(0,.083)],'#1b1c22',10);D.blob(0,.094,0,.0135,'#fff3cf',2,0,1,0)
        D.lathe([(.006,.106),(.0035,.112),(0,.118)],'#1b1c22',8)
for i in range(13):
    if i!=6:lamp(-.9+.15*i,-.17)
def tree(x,z,k):
    with D.at(x,T,z,rr.random()*6,k):
        D.tube([(0,0,0),(.004,.05,0),(0,.085,.004)],lambda t:.0085-.003*t,'#6d5a48',7);tips=[(0,.15,0,.045)]
        for i in range(6):a=i*1.047+rr.random()*.5;e=(.043*math.cos(a),.105+.03*rr.random(),.043*math.sin(a));D.tube([(0,.07,0),(e[0]*.6,.09,e[2]*.6),e],.0032,'#6d5a48',4);tips.append((*e,.034))
        g=lin(['#4c8a35','#6aa03c','#3b7a3a'][int(rr.integers(3))])
        for px,py,pz,q in tips:
            for _ in range(30):
                d=rr.normal(size=3);d/=np.linalg.norm(d);p=np.array([px,py,pz])+d*q*rr.random()**.35;D.leaf(p,np.cross(d,rr.normal(size=3)),d+[0,.6,0],.025,.021,g*(.75+.6*(d[1]+1)/2),.1,.2)
for i in range(13):
    x=-.84+.14*i
    if abs(abs(x)-.46)>.07 and math.hypot(x,-.60)<.93:tree(x,-.60-.05*rr.random(),.95+.3*rr.random())
for x,z in((-.62,-.35),(-.30,-.345),(.30,-.345),(.66,-.35),(-.78,-.34),(.80,-.345),(0,-.35)):tree(x,z,.72+.12*rr.random())
def wheel(x,y,z,r,w):
    with D.at(x,y,z,rx=math.pi/2):D.lathe([(0,-w/2),(r*.55,-w/2),(r*.6,-w/2+.001),(r,-w/2+.001),(r,w/2-.001),(r*.6,w/2-.001),(r*.55,w/2),(0,w/2)],'#17171b',14);D.lathe([(0,w/2+.0004),(r*.5,w/2+.0004)],'#b9bcc4',10);D.lathe([(r*.5,-w/2-.0004),(0,-w/2-.0004)],'#b9bcc4',10)
def bus(x,z,ry):
    red,gl='#dc1420','#1a2736'
    with D.at(x,T+.002,z,ry,1.2):
        D.box(.176,.100,.050,red,0,.067,0,.006);D.box(.166,.004,.040,'#f2ede2',0,.1175,0,.0015)
        for s in(-1,1):
            for y,h in((.048,.024),(.093,.023)):
                for i in range(7):
                    if y<.06 and((s>0 and i==0) or i==6 and s<0):continue
                    D.box(.0205,h,.002,gl,-.0705+.0235*i,y,s*.0251,.0004)
            D.box(.176,.0035,.0012,'#f4ead2',0,.0695,s*.0253,.0003);D.box(.07,.012,.0012,['#f3c22e','#2f7fd0'][s>0],.01,.0755 if False else .0735,s*.0254,.0003) if False else None
            D.box(.017,.038,.0014,'#2b3a4c',-.0705,.040,s*.0253,.0004) if s>0 else None
        for s in(-1,1):
            D.box(.002,.028,.041,gl,s*.0885,.049,0,.0004);D.box(.002,.024,.041,gl,s*.0885,.094,0,.0004);D.box(.0024,.008,.026,'#ffd98a',s*.0887,.0725,0,.0004)
            for w in(-1,1):D.box(.0024,.006,.007,'#fff4d0' if s>0 else '#ff5a48',s*.0887,.026,w*.017,.0008)
        for q in(-.054,.056):
            for s in(-1,1):wheel(q,.0165,s*.0215,.0165,.0085)
def cab(x,z,ry):
    with D.at(x,T+.002,z,ry,1.15):
        b='#15161c';D.box(.082,.020,.038,b,0,.019,0,.004);D.box(.046,.020,.034,b,-.004,.037,0,.005,.86);D.box(.048,.012,.0335,'#33485c',-.004,.038,0,.001,.9);D.box(.036,.012,.0352,'#33485c',-.004,.038,0,.001,.9);D.box(.012,.004,.006,'#ffc83a',.004,.0485,0,.001)
        for s in(-1,1):D.box(.002,.005,.006,'#fff4d0',.041,.021,s*.013,.0008);D.box(.002,.005,.006,'#e8382c',-.041,.021,s*.013,.0008)
        D.box(.0015,.008,.014,'#c9ccd4',.0412,.017,0,.0004)
        for q in(-.026,.027):
            for s in(-1,1):wheel(q,.010,s*.0165,.010,.006)
bus(-.22,-.47,0);bus(.69,-.435,math.pi);cab(-.68,-.472,0);cab(.12,-.435,math.pi)
def phone(x,z,ry=0):
    with D.at(x,T,z,ry,1.1):
        r='#d81f1f';D.box(.034,.006,.034,'#2a2a2e',0,.003,0);D.box(.027,.064,.027,'#3b4c5c',0,.037,0,.001)
        for i in range(4):
            with D.at(ry=i*math.pi/2):
                for s in(-1,1):D.box(.004,.068,.004,r,s*.0135,.038,.0135,.0006)
                for y in np.linspace(.012,.062,7):D.box(.026,.0017,.002,r,0,y,.0140,.0003)
                for u in(-.0045,.0045):D.box(.0015,.056,.002,r,u,.036,.0140,.0003)
                D.box(.030,.006,.003,r,0,.0085,.0138,.0005);D.box(.022,.006,.002,'#fff3d8',0,.0705,.0152,.0004)
        D.box(.032,.011,.032,r,0,.0705,0,.0012);D.lathe([(.020,.076),(.0185,.0805),(.011,.0845),(0,.086)],r,12)
phone(-.66,-.235);phone(-.615,-.235)
def bench(x,z):
    with D.at(x,T,z):
        for q in(-.008,0,.008):D.box(.052,.0025,.006,'#8a5a34',0,.013,q,.0005)
        for y in(.020,.026):D.box(.052,.005,.0022,'#8a5a34',0,y,-.012,.0005)
        for s in(-1,1):D.box(.003,.014,.020,'#1b1c22',s*.020,.006,0,.0005);D.box(.003,.017,.003,'#1b1c22',s*.020,.021,-.013,.0005)
for x in(-.45,.45,.75):bench(x,-.235)
# people on their way
for i in range(38):
    x,z=rr.uniform(-.88,.88),rr.uniform(-.285,-.205) if i<30 else rr.uniform(-.55,-.51)
    if math.hypot(x,z)>.93 or any(abs(x-q)<.035 for q in(-.66,-.615,-.45,.45,.75)):continue
    with D.at(x,T,z,rr.random()*6,1.0):
        c=['#d8343a','#2d6fc4','#f0c23a','#efece6','#2f8f5b','#30343f','#e67a2c','#7d4bb5'][int(rr.integers(8))]
        for s in(-1,1):D.tube([(s*.0024,0,s*.0015),(s*.0020,.013,0)],.0021,'#2b3142',5)
        D.lathe([(.0042,.012),(.0050,.018),(.0052,.024),(.0030,.0275),(.0015,.0285)],c,8,1,.75);D.blob(0,.0325,0,.0040,['#f0c6a0','#8a5a3c','#d9a273'][int(rr.integers(3))],1,0,1.1,.05)
# where one gets on: a jetty on piles, with glass at its sides
D.box(.54,.010,.135,'#8f949c',0,Y+.022,-.055,.003);D.box(.53,.003,.125,'#c9ccd2',0,Y+.0275,-.055,.0008)
for x in(-.24,-.08,.08,.24):
    for z in(-.085,-.012):D.tube([(x,Y-.03,z),(x,Y+.02,z)],.010,'#6d727b',10)
for x in np.linspace(-.262,.262,15):D.box(.003,.026,.003,'#e8eaf0',x,Y+.041,.008,.0005)
D.box(.53,.0035,.004,'#e8eaf0',0,Y+.0545,.008,.0008);D.box(.52,.018,.0010,'#9fc3dd',0,Y+.041,.008,.0003)
for s in(-1,1):D.box(.05,.034,.055,'#f0f2f6',s*.232,Y+.046,-.075,.003);D.box(.052,.004,.060,'#c23a4c',s*.232,Y+.065,-.075,.001);D.box(.038,.018,.0012,'#33485c',s*.232,Y+.047,-.0470,.0003)
def ship(x,z,ry,k,c2):
    with D.at(x,Y-.028,z,ry,k):
        u=np.linspace(0,1,21);w=lambda t:.044*np.minimum(1,np.minimum((t/.10)**.5,((1-t)/.34)**.62));P=[]
        for yy,q,col in((-.004,.72,c2),(.012,.92,c2),(.0125,.925,'#f4f2ec'),(.030,1,'#f4f2ec'),(.034,1.02,'#f4f2ec'),(.034,.93,'#f4f2ec'),(.029,.92,'#c89a62')):
            P.append(([(-.17+.34*t+(yy*.35 if t>.7 else 0),yy+(.012*max(0,t-.6)**1.5/.25 if yy>.02 else 0),s) for t,s in list(zip(u,w(u)*q))+list(zip(u[::-1],-w(u[::-1])*q))],col))
        for (a,c),(b,d) in zip(P,P[1:]):D.grid([a+[a[0]],b+[b[0]]],np.array([lin(d)]*((len(a)+1)*2)))
        top=P[-1][0];D.add([(0,.0295,0)]+top,[(0,i+1,(i+1)%len(top)+1) for i in range(len(top))],'#c89a62')
        D.box(.200,.030,.062,'#f4f2ec',-.030,.045,0,.004);D.box(.206,.004,.070,'#e2e4ea',-.032,.062,0,.0015)
        for s in(-1,1):
            for i in range(9):D.box(.0165,.014,.0014,'#22405c',-.115+.021*i,.047,s*.0312,.0003)
            D.tube([(-.128,.082,s*.031),(.062,.082,s*.031)],.0011,'#ffffff',5)
            for q in np.linspace(-.128,.062,8):D.tube([(q,.063,s*.031),(q,.082,s*.031)],.0010,'#ffffff',4)
        for i in range(7):
            for s in(-1,1):D.box(.010,.006,.018,'#d9443c' if i%2 else '#2f6fc0',-.112+.023*i,.068,s*.014,.001);D.box(.002,.012,.018,'#d9443c' if i%2 else '#2f6fc0',-.117+.023*i,.074,s*.014,.0005)
        D.box(.036,.024,.044,'#f4f2ec',.044,.076,0,.003);D.box(.037,.010,.0445,'#22405c',.046,.079,0,.0006);D.box(.044,.003,.050,'#e2e4ea',.044,.089,0,.001)
        D.tube([(.034,.09,0),(.034,.118,0)],.0012,'#d9dce4',5);D.add([(.033,.117,0),(.033,.105,0),(.010,.106,.002),(.010,.116,.002)],[(0,1,2,3)],'#d8343a')
ship(.40,.46,.16,1.0,'#17357e');ship(-.50,.16,-.10,.52,'#a3262a')
D.write('bank',None,.05,dark=.30)
# ripples: one picture that fits to itself on all sides
N=256;g=np.arange(N)/N*2*math.pi;X,Z=np.meshgrid(g,g);r=np.random.default_rng(2);H=np.zeros((N,N))
for _ in range(60):
    a,b=r.integers(-14,15),r.integers(-14,15);k=math.hypot(a,b)
    if 2<k<15:H+=np.sin(a*X+b*Z+r.random()*6.283)/k**1.15
H/=np.abs(H).max();gz,gx=[(np.roll(H,-1,i)-np.roll(H,1,i))*3.2 for i in(0,1)];n=np.stack([-gx,gz,np.ones_like(H)],-1);save(n/np.linalg.norm(n,axis=-1,keepdims=True)*.5+.5,'ripples',False,88)
