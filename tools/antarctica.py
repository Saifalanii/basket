"""Blue ice with snow on it, under the southern lights: a tent, penguins, and cliffs of ice. python antarctica.py <scale> <samples> <out>"""
from street import *
sc=new();rng=np.random.default_rng(6)
# --- noise, for whole fields at once
T=rng.random((256,256))
def vn(x,y):
    i,j=np.floor(x).astype(int),np.floor(y).astype(int);u,v=x-i,y-j;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);t=lambda a,b:T[a&255,b&255];return (t(i,j)*(1-u)+t(i+1,j)*u)*(1-v)+(t(i,j+1)*(1-u)+t(i+1,j+1)*u)*v
def fbm(x,y,o=5,g=.5):return sum(g**k*vn(x*2**k+k*17.3,y*2**k+k*31.7) for k in range(o))/sum(g**k for k in range(o))
def ridge(x,y,o=6,g=.5):return sum(g**k*(1-np.abs(2*vn(x*2**k+k*17.3,y*2**k+k*31.7)-1))**2 for k in range(o))/sum(g**k for k in range(o))
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def field(x0,x1,z0,z1,step,f,m,attr=None,warp=None,far=False):
    X,Z=np.meshgrid(np.arange(x0,x1+step/2,step),np.arange(z0,z1+step/2,step));Y=f(X,Z);n,k=X.shape
    if warp is not None:X,Z=warp(X,Y,Z)
    i=np.arange(n*k).reshape(n,k);F=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4)
    me=bpy.data.meshes.new('f');me.vertices.add(n*k);me.vertices.foreach_set('co',np.stack([X,-Z,Y],-1).ravel().astype('f'));me.loops.add(len(F)*4);me.loops.foreach_set('vertex_index',F.ravel().astype('i'));me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,len(F)*4,4,dtype='i'));me.update(calc_edges=True);me.shade_smooth()
    if attr is not None:a=me.attributes.new('snow','FLOAT','POINT');a.data.foreach_set('value',attr(np.stack([X,Z,Y],-1)).ravel().astype('f'))
    if far:
        q=np.stack([X,Y,Z],-1);D=6.785-q[...,2];q[...,1]=1.8+(q[...,1]-1.8)*(1-.25*np.clip((D-22)/40,0,1))-.062*np.maximum(0,D-22);me.vertices.foreach_set('co',np.stack([q[...,0],-q[...,2],q[...,1]],-1).ravel().astype('f'));me.update()
    o=bpy.data.objects.new('f',me);sc.collection.objects.link(o);me.materials.append(m);return o
# --- materials
def snowy(name,ice,rough,cracks,top=None,slope=None):
    "ice, with snow where the attribute says so or where it faces up"
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];g=N.new('ShaderNodeNewGeometry');pos=g.outputs['Position']
    def noise(s,d=5,src=pos):n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=s;n.inputs['Detail'].default_value=d;L.new(src,n.inputs['Vector']);return n.outputs[0]
    def rng_(v,a,c,lo=0,hi=1):r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=a;r.inputs[2].default_value=c;r.inputs[3].default_value=lo;r.inputs[4].default_value=hi;r.interpolation_type='SMOOTHSTEP';L.new(v,r.inputs[0]);return r.outputs[0]
    def mix(f,a,c):
        x=N.new('ShaderNodeMix');x.data_type='RGBA';L.new(f,x.inputs[0])
        for i,q in((6,a),(7,c)):
            if isinstance(q,str):x.inputs[i].default_value=lin(q)
            else:L.new(q,x.inputs[i])
        return x.outputs[2]
    def math_(op,a,c):x=N.new('ShaderNodeMath');x.operation=op;[L.new(q,x.inputs[i]) if not isinstance(q,(int,float)) else setattr(x.inputs[i],'default_value',q) for i,q in enumerate((a,c))];return x.outputs[0]
    col=mix(rng_(noise(.9 if cracks else .35),.35,.68),ice[0],ice[1])
    if cracks:
        w=N.new('ShaderNodeVectorMath');w.operation='ADD';n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.3;n.inputs['Detail'].default_value=4;L.new(pos,n.inputs['Vector']);s=N.new('ShaderNodeVectorMath');s.operation='SCALE';s.inputs['Scale'].default_value=.28;L.new(n.outputs[1],s.inputs[0]);L.new(pos,w.inputs[0]);L.new(s.outputs[0],w.inputs[1])
        for sc_,wd,k in((.34,.022,.85),(.95,.007,.45)):
            v=N.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=sc_;L.new(w.outputs[0],v.inputs['Vector']);f=rng_(v.outputs[0],0,wd*sc_*1.2,k,0);col=mix(math_('MULTIPLY',f,rng_(noise(1.7),.35,.6,.25,1)),col,'#c9f2ff')
            f2=rng_(v.outputs[0],0,wd*sc_*12,k*.16,0);col=mix(f2,col,'#2f93b5')
        v=N.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=9;L.new(pos,v.inputs['Vector']);col=mix(math_('MULTIPLY',rng_(v.outputs[0],.10,.22,.5,0),rng_(noise(.8),.52,.62)),col,'#bfeefa')
    if slope:
        x=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Normal'],x.inputs[0]);F=rng_(math_('ADD',x.outputs[2],math_('MULTIPLY',noise(slope[2],6),.35)),slope[0],slope[1])
    else:A=N.new('ShaderNodeAttribute');A.attribute_name='snow';F=A.outputs['Fac']
    L.new(mix(F,col,'#eef5fb'),b.inputs['Base Color']);r=N.new('ShaderNodeMapRange');r.inputs[3].default_value=rough;r.inputs[4].default_value=.9;L.new(F,r.inputs[0]);L.new(r.outputs[0],b.inputs['Roughness'])
    b.inputs['Subsurface Radius'].default_value=(.05,.14,.22);b.inputs['Subsurface Scale'].default_value=.5 if cracks else 2.0;b.inputs['Subsurface Weight'].default_value=.25 if cracks else .55
    u=N.new('ShaderNodeBump');u.inputs['Distance'].default_value=.02 if cracks else .5;L.new(math_('ADD',noise(24 if cracks else 1.6,6),math_('MULTIPLY',noise(140 if cracks else 9,3),.4)),u.inputs['Height']);h=N.new('ShaderNodeMapRange');h.inputs[3].default_value=.03 if cracks else .6;h.inputs[4].default_value=.55 if cracks else .25;L.new(F,h.inputs[0]);L.new(h.outputs[0],u.inputs['Strength']);L.new(u.outputs[0],b.inputs['Normal']);return m
blue=snowy('lake',('#06263c','#0c4f73'),.05,1);berg=snowy('berg',('#1a86b8','#a6e0f4'),.25,0,slope=(.72,.98,.9));rock=snowy('rock',('#1c2a3c','#33465c'),.8,0,slope=(.62,.86,.25))
# --- the lake: bare ice where the wind is, snow in low drifts
def lay(x,z):
    n=fbm(x*.42+3.1,z*.62+1.7,4);near=np.hypot(x*.85,(z+1.2)*.55);k=.50+.16*np.exp(-(near/1.9)**2)-.10*sm(1.4,2.6,np.abs(x))-.16*sm(-8.5,-12,z);return sm(k,k+.16,n),n
def ground(x,z):
    s,n=lay(x,z);d=s*(.05+.22*np.maximum(0,n-.45)+.05*ridge(x*.9+.3*z,z*2.6,4));return FL+d-.012*(1-s)*0+.004*s*fbm(x*9,z*9,3)
field(-9,9,-16,4,.022,ground,blue,lambda p:sm(.02,.55,lay(p[...,0],p[...,1])[0]))
at=lambda x,z:float(ground(np.array([[x]],'d'),np.array([[z]],'d'))[0,0])-FL
# --- cliffs of ice on the far shore: plateaus with broken edges
def cliff(x,z):
    e=fbm(x*.075+5.2,z*.10+2.2,5);side=sm(4.0,12,np.abs(x-.5-.02*z));back=sm(-34,-46,z);e=e+.20*side+.18*back-.17;s=sm(.53,.575,e)+.55*sm(.64,.67,e);return FL-.3+s*(1.7+1.5*fbm(x*.05+9,z*.05,3)+.035*np.maximum(0,-z-24))+.5*ridge(x*.35,z*.35,5)*(s>.02)+.9*fbm(x*.5,z*.5,4)*s*.5
def jag(X,Y,Z):
    h=np.clip((Y-FL)/3,0,1);a=(vn(X*.9+Y*.25,Y*1.6+Z*.9)-.5)*.9+(vn(X*2.6+Y*.6,Y*4.2+Z*2.6)-.5)*.35;b=(vn(X*.8+40,Y*1.5+Z*.8)-.5)*.9+(vn(X*2.4+9,Y*4+Z*2.4)-.5)*.35;return X+a*h*.7,Z+b*h*.7
field(-34,36,-64,-15.5,.085,cliff,berg,None,jag,True)
# --- mountains behind
def mounts(x,z):
    r=ridge(x*.021+1.3,z*.026+4.1,7,.52);return FL-2+37*np.maximum(0,r-.16)**1.25*sm(-70,-112,z)*(.55+.75*sm(6,48,np.abs(x-4)))
field(-75,80,-165,-68,.34,mounts,rock,None,None,True)
# --- the tent: a dome of orange cloth over bent poles, lit from inside
def dome(X,Z,r,h,turn,door):
    y0=FL+at(X,Z)-.05;cl=bpy.data.materials.new('tent');cl.use_nodes=True;N,L=cl.node_tree.nodes,cl.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');d=N.new('ShaderNodeBsdfDiffuse');d.inputs[0].default_value=lin('#d42a04');t=N.new('ShaderNodeBsdfTranslucent');t.inputs[0].default_value=lin('#ff4a08');x=N.new('ShaderNodeMixShader');x.inputs[0].default_value=.55;L.new(d.outputs[0],x.inputs[1]);L.new(t.outputs[0],x.inputs[2]);L.new(x.outputs[0],O.inputs[0])
    dark=paint('pole','#22252c',.4,.4);yel=cloth('yel','#ffc21a',.3,.5);V=[];F=[];K=70;n=288
    rad=lambda a,t:r*(math.cos(t*math.pi/2)**.62)*(1-.055*abs(math.sin(3*a))**1.0*math.sin(math.pi*min(1,t*1.15))+.0)
    for i in range(K+1):
        t=i/K
        for j in range(n):a=2*math.pi*j/n;q=rad(a,t);V.append((X+q*math.cos(a+turn),y0+h*math.sin(t*math.pi/2)**1.08,Z+q*math.sin(a+turn)))
    inside=[];
    for i in range(K):
        for j in range(n):
            a=2*math.pi*(j+.5)/n;F.append((i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n))
    heap(V,F,cl,True);pt=lambda a,t,k=1.006:(X+k*rad(a,t)*math.cos(a+turn),y0+h*math.sin(t*math.pi/2)**1.08*k,Z+k*rad(a,t)*math.sin(a+turn));half=lambda t:.40*math.sqrt(max(0,1-(t/.62)**2.6));M=24;T=np.linspace(0,.62,30);V2=[pt(door+half(t)*u,t) for t in T for u in np.linspace(-1,1,M)];heap(V2,[(q*M+u,(q+1)*M+u,(q+1)*M+u+1,q*M+u+1) for q in range(29) for u in range(M-1)],yel,True)
    for sgn in(-1,0,1):P0=[pt(door+half(t)*sgn,t,1.012) for t in (T if sgn else T[:-1])];[rod(p,q,.013,dark,6) for p,q in zip(P0,P0[1:])]
    for k in range(6):
        a=k*math.pi/3;P0=[(X+1.006*rad(a,t)*math.cos(a+turn),y0+1.005*h*math.sin(t*math.pi/2)**1.08,Z+1.006*rad(a,t)*math.sin(a+turn)) for t in np.linspace(0,1,24)];[rod(p,q,.022,dark,8) for p,q in zip(P0,P0[1:])]
        p=P0[9];b=(X+(r+1.0)*math.cos(a+turn),y0+.02,Z+(r+1.0)*math.sin(a+turn));rod(p,b,.008,paint('rope','#ffe9b0',.6) if k==0 else ROPE,6);rod((b[0],b[1]-.1,b[2]),(b[0],b[1]+.16,b[2]),.02,dark,8)
    lamp((X,y0+h*.40,Z),150,'#ffb860',.2)
ROPE=paint('rope0','#ffe9b0',.6)
dome(-2.35,-8.9,1.62,2.05,.35,.95)
area((-1.5,FL+.7,-7.6),(-.6,FL,-5.6),.8,.6,26,'#ff9a3c')
# a flag beside it, in the wind
red=cloth('fl','#e3122a',.3,.35);FX,FZ=-2.35,-10.9;rod((FX,FL,FZ),(FX,FL+4.0,FZ),.03,paint('pl','#d9dde4',.3,1),10);V=[(FX+1.15*u,FL+3.9-.60*w-.05*u+.06*math.sin(u*6),FZ+.16*math.sin(u*7+w*.8)*u) for w in(0,1) for u in np.linspace(0,1,24)];heap(V,[(j,j+1,24+j+1,24+j) for j in range(23)],red,True)
# --- blocks of ice pushed up, and lumps about them
def block(x,z,s,seed,lean=.3):
    import bmesh;r=np.random.default_rng(seed);b=bmesh.new()
    for _ in range(14):p=r.random(3)*2-1;k=r.integers(3);p[k]=np.sign(p[k])*(.85+.15*r.random());b.verts.new((p[0]*s[0],p[1]*s[2],p[2]*s[1]))
    bmesh.ops.convex_hull(b,input=b.verts[:]);bmesh.ops.delete(b,geom=[v for v in b.verts if not v.link_faces],context='VERTS');bmesh.ops.triangulate(b,faces=b.faces[:])
    for _ in range(5):bmesh.ops.subdivide_edges(b,edges=[e for e in b.edges if e.calc_length()>.05],cuts=1);bmesh.ops.triangulate(b,faces=b.faces[:])
    for _ in range(2):bmesh.ops.smooth_vert(b,verts=b.verts[:],factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    from mathutils import noise as mn;b.normal_update();q=Vector(r.random(3)*40)
    for v,nn in [(v,v.normal.copy()) for v in b.verts]:v.co+=nn*(.05*mn.fractal(v.co*2.6+q,1,2,5)*min(s)*2+.03*max(0,nn.z))
    me=bpy.data.meshes.new('b');b.to_mesh(me);b.free();me.shade_smooth();me.materials.append(near);o=bpy.data.objects.new('b',me);sc.collection.objects.link(o);o.location=P(x,FL+at(x,z)+s[1]*.45,z);o.rotation_euler=(r.uniform(-lean,lean),r.uniform(-lean,lean),r.uniform(0,6))
near=snowy('near',('#2aa0cc','#c4eefa'),.12,0,slope=(.80,1.02,3.2));near.node_tree.nodes['Principled BSDF'].inputs['Subsurface Scale'].default_value=.6
for i,(x,z,s) in enumerate(((2.55,-10.6,(.75,1.15,.55)),(3.6,-11.0,(.8,1.6,.6)),(1.75,-11.2,(.5,.55,.4)),(3.1,-9.3,(.5,.5,.45)),(-4.6,-13,(1,1.5,.8)),(-1.0,-13.6,(.7,.6,.5)),(1.0,-13.8,(.8,.7,.6)),(2.35,-4.4,(.34,.30,.30)),(-2.2,-4.9,(.30,.24,.28)),(-1.8,-5.3,(.14,.11,.14)),(1.95,-4.95,(.13,.10,.12)))):block(x,z,s,i+2)
# --- penguins, the same that stands frozen among the toys
def penguins(L_):
    B=open(PENG+'penguin.bin','rb').read();n=(len(B) and 5);import struct
    for n in range(3,9):
        H=np.frombuffer(B,'<f4',n*5).reshape(n,5);a=int(H[:,0].sum());c=int(H[:,1].sum())
        if n*20+a*16+c*2==len(B):break
    off=n*20;Vs=[];Fs=[];k=0
    for h in H:v=np.frombuffer(B,'<i2',int(h[0])*8,off).reshape(-1,8)/32767;off+=int(h[0])*16;Vs.append(v)
    for h in H:f=np.frombuffer(B,'<u2',int(h[1]),off).reshape(-1,3).astype(int);off+=int(h[1])*2;Fs.append(f)
    m=bpy.data.materials.new('peng');m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;i=N.new('ShaderNodeTexImage');i.image=bpy.data.images.load(PENG+'penguin.jpg');b=N['Principled BSDF'];L.new(i.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.45;b.inputs['Sheen Weight'].default_value=.3
    V=np.concatenate([v[:,:3]*1.5+h[2:5] for v,h in zip(Vs,H)]);U=np.concatenate([v[:,6:8] for v in Vs]);o0=np.cumsum([0]+[len(v) for v in Vs]);F=np.concatenate([f+q for f,q in zip(Fs,o0)]);print('PENG',n,V.min(0),V.max(0))
    me=bpy.data.meshes.new('p');me.from_pydata([P(*v) for v in V],[],F.tolist());uv=me.uv_layers.new();uv.data.foreach_set('uv',U[F.ravel()].ravel().astype('f'));me.shade_smooth();me.materials.append(m)
    for x,z,t,s in L_:o=bpy.data.objects.new('p',me);sc.collection.objects.link(o);o.location=P(x,FL+at(x,z)-V[:,1].min()*s-.02,z);o.rotation_euler=(0,0,t);o.scale=(s,)*3
PENG=os.environ.get('TOYS','/home/user/basket/public/toys/')
penguins([(1.85,-7.4,-.45,1.02),(2.75,-8.2,-1.0,.98),(2.28,-7.9,.3,.56),(1.25,-9.9,.9,.95),(-.9,-11.6,1.2,.95)])
shrink(.84,-3.4,lambda o:o.name[0]!='f' or o.name[:2]=='fl')
# --- light: the sky, the moon behind us to the left, and the tent
card(S+'sc-aurora.png',-195,-46,46,-25,33,float(os.environ.get('CARD','1.15')));world('#4f86d0',float(os.environ.get('SKY','.22')))
sun((-.72,.42,-.42),3.0,'#c8dcff',.02)
g=area((3,16,-16),(0,FL,-12),26,10,900,'#5dffb4');g.visible_glossy=False
area((10,12,-60),(0,FL+2,-34),40,12,1800,'#58e6c0');sun((.5,.35,-.8),.18,'#48ffb4',.5)
mist(-66,.40,'#16507c',.5,-3,9)
ghost(.06);shoot(sys.argv[3],float(sys.argv[1]),int(sys.argv[2]),focus=8.0,stop=float(os.environ.get('STOP','3')),exposure=float(os.environ.get('EXP','0')))
