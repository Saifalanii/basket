"""What stands in the rainforest globe. Run with Blender's python next to dio.py: writes rainforest.bin."""
import math,numpy as np
from math import sin,cos,pi
from dio import Round,lin
from mathutils import Vector,noise as mn
r=np.random.default_rng(21);d=Round(5);A=lambda *v:np.array(v,float);UP=A(0,1,0);unit=lambda v:v/np.linalg.norm(v)
ground=lambda x,z:-.512+.12*(1-(x*x+z*z)/.74)+.02*sin(4.3*x+.4)*cos(5.1*z+1.1)+.007*sin(13*x+5*z)   # as in jungle.ts
n3=lambda x,y,z,k,o=0:mn.noise(Vector((x*k+o,y*k,z*k)))
mix=lambda a,b,t:a+(b-a)*min(1,max(0,t))
# earth, moss and fallen leaves
earth,moss,light=lin('#5b4327'),lin('#4b8f2e'),lin('#86b83c');P=[];C=[]
for i in range(46):
    q=i/45*.86;row=[];cr=[]
    for a in np.linspace(0,2*pi,105):
        x,z=q*cos(a),q*sin(a);y=ground(x,z)+.006*n3(x,0,z,14)+.004*n3(x,0,z,38);row.append((x,max(y,-.512) if i>42 else y,z));m=n3(x,3,z,5)*1.6+.62+.5*n3(x,9,z,30);cr.append(mix(mix(earth,moss,m),light,(m-.75)*1.2)*(1+.35*n3(x,5,z,60)))
    P.append(row);C.append(cr)
d.grid(np.array(P),np.array(C));first=len(d.V)
def ribbon(at,wide,n,col,m=4,fold=.3,back=None):
    """a leaf: at(t) its spine, wide(t) its half width; col(t,s) its colour"""
    G=[];K=[]
    for i in range(n+1):
        t=i/n;p=at(t);way=unit(at(min(1,t+.02))-at(max(0,t-.02)));side=np.cross(way,UP);l=np.linalg.norm(side);side=side/l if l>1e-3 else A(1,0,0);up=np.cross(side,way);w=wide(t);row=[];cr=[]
        for s in np.linspace(-1,1,m+1):row.append(p+side*w*s+up*w*fold*abs(s));cr.append(np.asarray(col(t,s)))
        G.append(row);K.append(cr)
    d.grid(np.array(G),np.array(K))
def out(p,a,L,rise,hang):
    o=A(cos(a),0,sin(a));p=A(*p);return lambda t:p+o*L*(t-.17*t*t)+UP*L*(rise*t-hang*t*t)
# --- palms
def palm(x,z,tall,lean,turn,seed):
    q=np.random.default_rng(seed);y=ground(x,z)-.02;o=A(cos(turn),0,-sin(turn));way=lambda t:A(x,y,z)+o*lean*(t**2.1)+UP*tall*t
    G=[];K=[];N=int(tall*110)
    for i in range(N+1):
        t=i/N;ring=(t*tall*21)%1;k=(.036-.015*t+.024*math.exp(-t*15))*(1+.16*ring);p=way(t);c=mix(lin('#c09a6a'),lin('#6d4e2f'),(1-ring)*1.4-.2)*(.85+.3*q.random())
        G.append([p+A(cos(a),0,sin(a))*k for a in np.linspace(0,2*pi,13)]);K.append([c]*13)
    d.grid(np.array(G),np.array(K));top=way(1.)
    for i in range(15):
        lay=i%3;L=tall*(.46+.13*q.random());a=i/15*2*pi*1.0+q.random()*.3+lay*.2;f=out(top,a,L,(.95,.62,.22)[lay],(1.0,1.0,.86)[lay]);age=(lin('#5fc040'),lin('#2f9e3f'),lin('#1c7a3c'))[lay]*(.85+.3*q.random())
        d.tube([f(t) for t in np.linspace(0,1,9)],lambda t:.0062*(1-t*.8),lin('#9fb04a'),5)
        M=18
        for j in range(2,M+1):
            t=j/M;p=f(t*.985);way_=unit(f(min(1,t+.03))-f(t-.03));side=unit(np.cross(way_,UP));l=L*.40*math.sin(pi*(.12+.80*t))+.012
            for s in(-1,1):
                v=unit(way_*(.35+.65*t)+side*s*(.95-.5*t)-UP*.10);m=p+v*l*.5;tip=p+v*l*.86-UP*l*(.36+.2*q.random());a_=unit(np.cross(v,UP))*L*.030;c=age*(.75+.5*q.random())
                d.add([p-a_*.35,p+a_*.35,m+a_,m-a_,tip],[(0,1,2,3),(3,2,4)] if s>0 else [(3,2,1,0),(4,2,3)],np.array([c*.55,c*.55,c,c,mix(c,lin('#c8c04a'),.35 if q.random()<.3 else .1)]))
    for a in(.4,1.7,2.9,4.4):
        p=top+A(cos(a)*.044,-.045,sin(a)*.044);d.blob(*p,.034,lin('#7a4d24')*(.8+.4*q.random()),2,.12,1.12,0)
palm(-.5,-.28,1.02,.13,2.6,3);palm(-.18,-.6,.80,.16,.2,8);palm(.74,.02,.60,.10,.6,12)
# --- the temple: laid blocks, worn and overgrown
stone=[lin(c) for c in('#b7aa90','#a59a82','#c4b89c','#988d78')]
def block(w,h,dp,x,y,z,mossy):
    j=lambda k:(r.random()-.5)*k
    with d.at(x+j(.004),y+j(.003),z+j(.006),j(.05),1,j(.03),j(.03)):
        b=.007;V=[];c=stone[r.integers(4)]*(.85+.3*r.random())
        d.box(w-.002,h-.002,dp-.002,c,b=b)
        if not mossy:  # a top with enough points to take the shade evenly
            n=5;d.grid(np.array([[(w*.49*u,h/2+.0015+.003*n3(x+u,y,z+v,4)*(1-u*u)*(1-v*v),dp*.49*v) for u in np.linspace(-1,1,n)] for v in np.linspace(1,-1,n)]),c*(.95+.1*r.random()))
        if mossy:
            n=7;G=[[(w*.52*u,h/2+.006+.010*max(0,1-u*u*v*v)*(1+n3(x+u,y,z+v,3))-(.018 if max(abs(u),abs(v))>.99 else 0),dp*.52*v) for u in np.linspace(-1,1,n)] for v in np.linspace(1,-1,n)]
            K=[[mix(lin('#3f8a2c'),lin('#8cc63f'),.5+n3(x+u*w,y,z+v*dp,30)) for u in np.linspace(-1,1,n)] for v in np.linspace(1,-1,n)];d.grid(np.array(G),np.array(K))
ty=ground(.36,-.36)-.04
with d.at(.36,ty,-.36,-.32):
    y=0
    for k,(w,h,dp,nx) in enumerate(((.62,.065,.46,6),(.60,.065,.44,5),(.5,.06,.36,5),(.485,.06,.345,4),(.38,.055,.26,4),(.365,.055,.245,3))):
        x0=-w/2;cuts=np.sort(np.concatenate([[0,1],(np.arange(1,nx)+(r.random(nx-1)-.5)*.35)/nx]))
        for a,b in zip(cuts[:-1],cuts[1:]):
            for z0 in(-1,1):block(w*(b-a),h,dp/2,x0+w*(a+b)/2,y+h/2,z0*dp/4,k%2 and r.random()<.72)
        y+=h
    for i in range(7):block(.16,.052,.054,0,.026+i*.05,.268-i*.026,False)
    for i in range(16):  # vines hanging down the steps
        x=(r.random()-.5)*.56;k=r.integers(3);z=(.24,.19,.14)[k];y1=(.125,.245,.35)[k];x*=(1,.8,.6)[k]
        if abs(x)<.10:continue
        L=.07+.09*r.random();p=[A(x+.01*sin(t*5+i),y1+.008-L*t,z+.012+.004*sin(t*9)) for t in np.linspace(0,1,6)];d.tube(p,.0028,lin('#4a7a2c'),4)
        for q in p[1:]:
            for s in(-1,1):d.leaf(q,(s,.0-.4*r.random(),.45),(0,.4,1),.030,.022,lin('#3f9a35')*(.8+.5*r.random()),.2)
# --- leaves in clumps
def fan(x,z,L,n,kind):
    y=ground(x,z)-.01
    for i in range(n):
        l=L*(.78+.45*r.random());a=(i+r.random()*.5)/n*2*pi;f=out((x,y,z),a,l,.95+.55*r.random(),.95+.25*r.random());c0,c1=[(lin('#0f6a3c'),lin('#3fb050')),(lin('#1d8a45'),lin('#86cf45')),(lin('#157a55'),lin('#4cc27a'))][kind if r.random()<.75 else r.integers(3)];k=.85+.3*r.random()
        W=l*(.15+.05*r.random());cutn=8+int(r.random()*3)
        def wide(t,W=W):return W*max(.02,sin(pi*min(1,.05+.95*t)**.72))*(.80+.20*abs(cos(t*cutn*pi))**.5 if kind==0 else 1)+.0015
        def col(t,s):
            s=abs(s);v=.5+.5*cos((t*15-s*2.2)*2*pi);c=mix(c0,c1,.25+.45*t+.22*v)*k;return mix(lin('#cfe08a'),c,(s-.02)/.16) if s<.18 else c*(1-.12*s)
        ribbon(f,wide,15,col,6,.26)
        d.tube([f(t) for t in np.linspace(0,.35,4)],lambda t:.0075*(1-t*.6),lin('#8fb548'),5)
for q in((-.68,.16,.36,7,1),(-.36,-.46,.44,7,0),(.1,-.72,.46,6,1),(.62,.32,.25,8,2),(.02,-.2,.24,7,0),(-.42,.56,.17,7,2)):fan(*q)
def fern(x,z,L,n):
    y=ground(x,z)
    for i in range(n):
        a=(i+.6*r.random())/n*2*pi;f=out((x,y,z),a,L*(.8+.4*r.random()),1.15,1.25);c=lin('#4fb03a')*(.75+.5*r.random());d.tube([f(t) for t in np.linspace(0,1,6)],lambda t:.0026*(1-t*.7),lin('#7d8f3a'),4)
        for j in range(2,14):
            t=j/14;p=f(t);way=unit(f(t+.03)-f(t-.03));side=unit(np.cross(way,UP));l=L*.30*(1-t)**.8+.004
            for s in(-1,1):d.leaf(p,side*s+way*.45,UP,l,l*.34,c*(.8+.5*t),.1,.1)
for q in((.26,.12,.17,9),(-.70,-.06,.18,8),(.50,.60,.12,8),(.07,.46,.10,7),(-.22,.64,.11,7),(.76,.24,.12,7)):fern(*q)
# grass between it all
for i in range(110):
    a=r.random()*2*pi;q=.80*math.sqrt(r.random());x,z=q*cos(a),q*sin(a)
    if abs(x-.36)<.36 and abs(z+.36)<.28 or n3(x,3,z,5)<-.12:continue
    p=A(x,ground(x,z)-.002,z)
    for j in range(4):b=r.random()*6.3;d.leaf(p+A(cos(b),0,sin(b))*.006,A(cos(b)*.45,1,sin(b)*.45),A(cos(b),0,sin(b)),.022+.028*r.random(),.006,mix(lin('#3f8f2c'),lin('#a4cf48'),r.random()),-.12)
# --- flowers
def flower(x,z,R,c0,c1,heart,h=.085):
    y=ground(x,z);b=r.random()*6;top=A(x+.012*cos(b),y+h,z+.03);d.tube([A(x,y,z),A(x,y+h*.6,z+.008),top],lambda t:.0045,lin('#4c9a3a'),6);face=unit(A(.15*cos(b),.80,.62));u=unit(np.cross(face,A(1,0,.1)));v=np.cross(face,u)
    for ring,(n,k,lift) in enumerate(((6,1,.28),(5,.66,.75))):
        for i in range(n):
            a=(i+ring*.5)/n*2*pi;o=u*cos(a)+v*sin(a);s_=np.cross(o,face);G=[];K=[]
            for t in np.linspace(0,1,7):
                w=R*k*.42*sin(pi*(.10+.84*t)**.8);G.append([top+o*R*k*t*1.05+face*(R*k*(lift*t-lift*.75*t*t)+w*.35*abs(s))+s_*w*s for s in(-1,-.5,0,.5,1)]);K.append([mix(c1,c0,t*1.5-.1)*(1-.10*(s==0)) for s in(-1,-.5,0,.5,1)])
            d.grid(np.array(G),np.array(K))
    for i in range(9):a=i*2.4;q=R*.075*math.sqrt(i);d.blob(*(top+(u*cos(a)+v*sin(a))*q+face*R*.16),R*.065,heart,1,0)
    for s in(-1,1):d.leaf((x,y+h*.25,z),(s,.5,.3),UP,.05,.024,lin('#2f9a40'),.2)
pk,ye,wh,oj=lin('#ff3f8e'),lin('#ffcf2e'),lin('#fff3e2'),lin('#ff7a1c');dk=lin('#c4125c')
for q in((.30,.52,.068,pk,dk,'#ffd22e'),(.43,.43,.056,ye,oj,'#c4125c'),(-.52,.42,.060,pk,dk,'#ffd22e'),(.17,.62,.050,wh,lin('#ffb3cf'),'#ffb52e'),(-.10,.67,.046,ye,oj,'#c4125c'),(.56,.12,.056,wh,lin('#ffb3cf'),'#ffb52e'),(-.62,.36,.044,oj,dk,'#ffe08a')):flower(*q)
# --- stones
for x,z,s in((.68,.2,.07),(.5,.56,.045),(-.72,-.1,.08),(.05,-.02,.05),(.13,.03,.030)):
    d.blob(x,ground(x,z)+s*.15,z,s,lin('#8d8676')*(.85+.3*r.random()),3,.5,.7,0);d.blob(x-.006,ground(x,z)+s*.30,z-.004,s*.86,lin('#5c9a34'),3,.6,.62,0)
d.inside(ground,start=first)
# --- the log
X,Z=-.2,.24;by=ground(X,Z);ax=unit(A(cos(.25),0,-sin(.25)));mid=A(X,by+.045,Z+.03);u,v=UP,np.cross(ax,UP);G=[];K=[]
for i in range(31):
    t=i/30;row=[];cr=[]
    for a in np.linspace(0,2*pi,41):
        g=abs(sin(a*7+2.2*sin(t*5+a)))**.5;k=(.066+.004*sin(t*4))*(.90+.13*g+.05*n3(t*3,a,0,2));p=mid+ax*(t-.5)*.42+(u*cos(a)+v*sin(a))*k;row.append(p);c=mix(lin('#3b2415'),lin('#8d623a'),g);cr.append(mix(c,lin('#69a637'),2.2*cos(a)-1.1+1.6*n3(t*5,cos(a)*2,sin(a)*2,1)))
    G.append(row);K.append(cr)
d.grid(np.array(G),np.array(K))
for s in(-1,1):
    e=mid+ax*s*.205;G=[];K=[]
    for i in range(9):q=i/8;G.append([e+ax*s*.004*(1-q)+(u*cos(a)+v*sin(a))*q*.0635 for a in np.linspace(0,2*pi,25)[::s]]);K.append([mix(lin('#e2bb80'),lin('#a87842'),i%2*.8+q*.2)]*25)
    P_=np.array(G);K_=np.array(K);from dio import Dio;Dio.grid(d,P_,K_.reshape(-1,3))
for x,h,k in((-.13,.030,.020),(-.105,.020,.013),(.155,.026,.017)):
    p=mid+ax*x+UP*.055+A(0,0,.03);d.tube([p,p+UP*h],.0055,lin('#f3e6cc'),7)
    with d.at(*(p+UP*h)):d.lathe([(0,k*.62),(k*.55,k*.50),(k*.95,k*.12),(k,-.002),(k*.5,.002),(0,.004)],lin('#e2412e'),14);[d.blob(k*.6*cos(a),k*.46,k*.6*sin(a),k*.13,'#fff3e2',1,0) for a in(.3,1.9,3.4,5.)]
# --- the toucan
with d.at(X,by+.005,Z,.5):
    ink,blue,cream,yolk=lin('#15131f'),lin('#2b3566'),lin('#fff6d2'),lin('#ffd84a')
    # one body, from the tail to the crown: where its middle is, and how wide and deep
    key=[(0,-.135,.055,.030,.024),(.10,-.11,.115,.066,.060),(.25,-.055,.205,.120,.118),(.42,-.012,.300,.146,.148),(.58,.018,.395,.130,.132),(.70,.030,.465,.100,.102),(.80,.036,.525,.104,.106),(.90,.040,.585,.100,.102),(.945,.040,.626,.084,.086),(.98,.039,.654,.052,.054),(1,.038,.664,.002,.002)]
    ks=np.array(key);f=lambda t:[np.interp(t,ks[:,0],ks[:,i]) for i in range(1,5)]
    def smooth(t):k=min(1,t/.05,(1-t)/.05);return np.mean([f(t+e*k) for e in(-.05,-.025,0,.025,.05)],0)
    def skin(t,a):z,y,w,h=smooth(t);return A(sin(a)*w,y-cos(a)*h*.18,z+cos(a)*h)     # a: 0 in front, pi behind
    G=[];K=[]
    for t in np.linspace(0,1,56):
        row=[];cr=[]
        for a in np.linspace(-pi,pi,57):
            p=skin(t,a);k=1+.016*sin(t*150+abs(a)*6)*(.4+abs(sin(a*14+t*70)));row.append(A(p[0]*k,p[1],p[2]*k));front=cos(a)
            c=mix(ink,blue,.10+.35*n3(t*9,a*2,0,2)+.25*(t>.5))
            bib=front-.52+.55*(1-((t-.76)/.17)**2);c=mix(c,mix(yolk,cream,(t-.64)*7),bib*7) if .56<t<.93 else c
            if .555<t<.625 and front>.42:c=mix(c,lin('#e0263c'),(front-.42)*9)
            if t<.17 and front<-.1:c=mix(c,lin('#e0263c'),1.)
            cr.append(c)
        G.append(row);K.append(cr)
    d.grid(np.array(G),np.array(K))
    # feathers lie over each other like tiles: on its back and its wings
    def feather(p,way,up,l,w,c0,c1):
        way,up=unit(way),unit(up);a_=unit(np.cross(way,up));up=np.cross(a_,way);G=[];K=[]
        for t in np.linspace(0,1,5):
            q=w*(.72+.5*t-.95*t**4);G.append([p+way*l*t+a_*q*s+up*(.006*sin(pi*t)+.004*t-.35*q*s*s) for s in(-1,-.45,0,.45,1)]);K.append([mix(c0,c1,.15+.65*t+.25*(s==0)) for s in(-1,-.45,0,.45,1)])
        d.grid(np.array(G),np.array(K))
    for i in range(9):
        t=.60-.055*i
        for a in np.linspace(pi-1.0,pi+1.0,8 if i%2 else 7):p=skin(t,a);q=skin(max(0,t-.10),a);n=A(sin(a),.15,cos(a));feather(p+n*.002,q-p,n,.062,.021,ink,mix(lin('#28305c'),blue,r.random()))
    for s in(-1,1):
        # the wing: its shape first, then three rows of coverts, and the long quills
        at=lambda t,e:skin(.60-.40*t,s*(1.62+.52*e))+A(s*(.016+.012*sin(pi*t)),0,0)
        for row,(n,t0,l,w) in enumerate(((7,.34,.185,.020),(7,.22,.120,.021),(7,.10,.085,.022),(6,-.03,.070,.023))):
            for i in range(n):
                e=(i+.5)/n*2-1;p=at(t0+.05*abs(e),e);q=at(min(1,t0+.3),e*.55+.25);n_=A(s,.12,-.25*e);feather(p+unit(n_)*(.004+.004*row),q-p,n_,l*(1-.12*abs(e)),w,ink,[lin('#22305f'),lin('#2c4a86'),lin('#1f5f8c'),lin('#2a3568')][row])
    for i in np.linspace(-1,1,6):feather(A(i*.020,.105,-.125),A(i*.16,-.52,-.62),A(0,.6,-.5),.215-.02*abs(i),.020,ink,lin('#29325f'))
    # the bill
    top_,side_,tip_=lin('#ffd21f'),lin('#ff7a14'),lin('#17121c');G=[];K=[]
    for i in range(31):
        t=i/30;th=math.sqrt(max(0,1-t**2.6))*(.9+.22*sin(t*2.4));row=[];cr=[]
        for a in np.linspace(0,2*pi,29):
            groove=1-.10*math.exp(-((abs(sin(a))-1)/.02)**2);row.append(A(sin(a)*.038*th*groove,.553+cos(a)*.067*th+.022*sin(t*2.2)-.110*t*t,.120+.30*(t-.12*t*t)));c=mix(side_,top_,cos(a)*1.8-.1);c=mix(c,lin('#e23d1c'),(.5-abs(sin(t*21+cos(a)*2)))*1.2*(abs(cos(a))<.55)*(t<.72))
            line=abs(cos(a)+.12)<.10;c=c*(.35 if line else 1);c=mix(c,tip_,(t-.80)*22+.8*cos(a)) if t>.72 else c;cr.append(tip_ if t<.05 else c)
        G.append(row);K.append(cr)
    d.grid(np.array(G),np.array(K))
    # the eyes, each in a ring of blue skin
    for s in(-1,1):
        t_,q_=.885,s*1.12;e=skin(t_,q_);n_=unit(np.cross(skin(t_,q_+.05)-skin(t_,q_-.05),skin(t_+.02,q_)-skin(t_-.02,q_)));n_=n_*np.sign(n_[0]*s);e=e-n_*.006     # on the skin of its head
        a_=unit(np.cross(n_,UP));b_=np.cross(a_,n_)
        for R_,lift,c,z_ in((.036,.006,'#23a8e6',.35),(.022,.013,'#fff0b0',.4),(.0155,.017,'#0b0910',.7)):
            G=[[e+n_*(lift*0+lift*.7+R_*z_*cos(q)*.6)+(a_*cos(a)+b_*sin(a))*R_*sin(q)*(1+.05*sin(a*6)*(R_>.03)) for a in np.linspace(0,2*pi,21)] for q in np.linspace(0,pi/2,6)];d.grid(np.array(G),c)
        g_=e+n_*.0205+UP*.006+a_*(-.004);d.blob(*g_,.0036,'#ffffff',1,0)
    # its feet hold on to the log
    fc=lin('#6f97b8')
    for s in(-1,1):
        k0=A(s*.060,.165,.010);k1=A(s*.062,.112,.036);d.tube([k0,k1],lambda t:.0105,fc,8)
        for i in(-1,0,1):e_=k1+A(i*.017,.006,.030);d.tube([k1,e_,e_+A(i*.006,-.012,.026),e_+A(i*.007,-.034,.034)],lambda t:.0080*(1-.45*t)*(1+.10*sin(t*25)),fc*(.85+.2*r.random()),7)
d.write('rainforest',reach=.20,dark=np.array([.16,.17,.13]),samples=32)
