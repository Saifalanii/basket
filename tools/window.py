"""The Rainy Window, for the eye of the game. pip install bpy, then: python tools/window.py 1.0 48 out.png
Needs sharp.png and soft.png beside it: the garden seen through the window, sharp and out of focus (tiergarten, Poly Haven)."""
import bpy,os,sys,math,time,numpy as np
S=os.path.dirname(os.path.abspath(__file__))+'/';scale=float(sys.argv[1]);spp=int(sys.argv[2]);out=sys.argv[3]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;rng=np.random.default_rng(5)
P=lambda x,y,z:(x,-z,y)   # game axes to Blender's
FL=-2.178;GZ=-3.42
def mat(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;m.node_tree.nodes.clear();return m,m.node_tree.nodes,m.node_tree.links
def paint(name,col,rough,axis):
    m,N,L=mat(name);o=N.new('ShaderNodeOutputMaterial');b=N.new('ShaderNodeBsdfPrincipled');L.new(b.outputs[0],o.inputs[0]);b.inputs['Roughness'].default_value=rough
    t=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=axis;L.new(t.outputs['Object'],mp.inputs[0])
    n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=3;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.62;L.new(mp.outputs[0],n.inputs['Vector'])
    n2=N.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=2.2;n2.inputs['Detail'].default_value=5;L.new(t.outputs['Object'],n2.inputs['Vector'])
    r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.72;r.color_ramp.elements[0].color=(*[c*.80 for c in col],1);r.color_ramp.elements[1].color=(*col,1);L.new(n2.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color'])
    bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.35;bu.inputs['Distance'].default_value=.012;L.new(n.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal']);return m
def box(name,x0,x1,y0,y1,z0,z1,m,bev=.02):
    a=P(x0,y0,z0);c=P(x1,y1,z1);bpy.ops.mesh.primitive_cube_add(size=1,location=[(p+q)/2 for p,q in zip(a,c)]);o=bpy.context.object;o.name=name;o.scale=[abs(p-q) for p,q in zip(a,c)];bpy.ops.object.transform_apply(location=False,scale=True)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=5;bpy.ops.object.shade_smooth()
    if m:o.data.materials.append(m)
    return o
sill=paint('sill',(.84,.79,.70),.34,(1,14,14));fr=paint('frame',(.88,.85,.78),.38,(14,14,1));fh=paint('frameh',(.88,.85,.78),.38,(1,14,14))
box('sill',-4,4,FL-.3,FL,2,GZ-.05,sill,.03)
box('bottom',-4,4,FL,FL+.24,GZ+.10,GZ-.14,fh,.035);box('lip',-4,4,FL+.24,FL+.29,GZ+.03,GZ-.1,fh,.02)
for sx in(-1,1):
    a,b=sorted((sx*1.33,sx*2.0));box('stile',a,b,FL+.1,5,GZ+.115,GZ-.15,fr,.035);a,b=sorted((sx*1.29,sx*1.35));box('lip',a,b,FL+.2,5,GZ+.036,GZ-.105,fr,.02)
box('bar',-2,2,-.62,-.50,GZ+.055,GZ-.12,fh,.028)
box('mull',-.055,.055,FL+.1,5,GZ+.068,GZ-.13,fr,.028)
for x in(-4.2,4.2):box('wall',min(x,x*.55),max(x,x*.55),FL-1,6,1,GZ+.0,None,0)
# water: caps of a sphere on the outer side of the pane, some of them run and leave a trail
V=[];F=[];ns,nr=20,7
def drop(x,y,r,fat,tall=1,tip=0):
    base=len(V)*0+sum(len(v) for v in V);th=np.arange(ns)*2*np.pi/ns;ph=rng.uniform(0,6.28,3);am=rng.uniform(0,.09,3)
    rim=1+am[0]*np.cos(2*th+ph[0])+am[1]*np.cos(3*th+ph[1])+am[2]*.6*np.cos(5*th+ph[2]);pts=[]
    for i in range(nr):
        k=1-i/nr;h=fat*r*np.sqrt(max(0,1-k**2.6));sag=-.18*(h)*tall
        X=np.cos(th)*rim*k*r;Y=np.sin(th)*rim*k*r;Y=np.where(Y>0,Y*tall,Y);X=np.where(Y>0,X*(1-tip*np.clip(Y/(r*tall),0,1)),X)
        pts.append(np.stack([x+X,y+Y+sag,np.full(ns,GZ-.004-h)],1))
    pts=np.concatenate(pts+[[[x,y,GZ-.004-fat*r]],[[x,y,GZ-.004]]]);V.append(np.stack([pts[:,0],-pts[:,2],pts[:,1]],1))
    for i in range(nr-1):
        for j in range(ns):a=base+i*ns+j;b=base+i*ns+(j+1)%ns;F.append((a,b,b+ns,a+ns))
    for j in range(ns):F.append((base+(nr-1)*ns+j,base+(nr-1)*ns+(j+1)%ns,base+nr*ns));F.append((base+(j+1)%ns,base+j,base+nr*ns+1))
placed=np.zeros((0,3))
def free(x,y,r,g=.92):
    return not len(placed) or np.all(np.hypot(placed[:,0]-x,placed[:,1]-y)>(placed[:,2]+r)*g)
def put(x,y,r,*a):
    global placed
    drop(x,y,r,*a);placed=np.vstack([placed,[x,y,r*max(1,(a[1] if len(a)>1 else 1)*.7)]])
for _ in range(22):   # runners
    x=rng.uniform(-1.3,1.3);y=rng.uniform(FL+.6,3.4);r=rng.uniform(.030,.044);put(x,y,r,.62,rng.uniform(1.5,2.1),.45);t=y+r*2.4;X=x
    top=y+rng.uniform(.8,2.6)
    while t<top:
        X+=rng.normal(0,.0035);q=rng.uniform(.004,.013)
        if free(X,t,q):put(X,t,q,.5,rng.uniform(1,1.9),.2)
        t+=q*rng.uniform(2.2,4.5)
for n,lo,hi in((150,.026,.040),(660,.013,.026),(3700,.005,.012),(6400,.0025,.005)):
    for _ in range(n):
        x=rng.uniform(-1.42,1.42);y=rng.uniform(FL+.25,4.3);r=rng.uniform(lo,hi)
        if free(x,y,r):put(x,y,r,rng.uniform(.42,.6),rng.uniform(1,1.22),0)
me=bpy.data.meshes.new('water');me.from_pydata(np.concatenate(V).tolist(),[],F);me.shade_smooth();wo=bpy.data.objects.new('water',me);s.collection.objects.link(wo)
m,N,L=mat('water');o=N.new('ShaderNodeOutputMaterial');g=N.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=1.33;g.inputs['Roughness'].default_value=0
sh=N.new('ShaderNodeBsdfTransparent');lp=N.new('ShaderNodeLightPath');mx=N.new('ShaderNodeMixShader');L.new(lp.outputs['Is Shadow Ray'],mx.inputs[0]);L.new(g.outputs[0],mx.inputs[1]);L.new(sh.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0]);me.materials.append(m)
print('drops',len(placed))
# outside: the photo, soft to the eye, a little sharper in the drops
bz=-12;bw,bh=12,14;cy=-3.3+(980/1400-.5)*bh
bpy.ops.mesh.primitive_plane_add(size=1,location=P(0,cy,bz),rotation=(math.pi/2,0,0));o=bpy.context.object;o.scale=(bw,bh,1)
m,N,L=mat('out');O=N.new('ShaderNodeOutputMaterial');E=N.new('ShaderNodeEmission');mi=N.new('ShaderNodeMix');mi.data_type='RGBA';lp=N.new('ShaderNodeLightPath');L.new(lp.outputs['Is Camera Ray'],mi.inputs[0])
for k,i in(('sharp',6),('soft',7)):
    t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(S+k+'.png');t.extension='EXTEND';L.new(t.outputs[0],mi.inputs[i])
L.new(mi.outputs[2],E.inputs[0]);E.inputs[1].default_value=1.15;L.new(E.outputs[0],O.inputs[0]);o.data.materials.append(m)
# light: the grey sky outside, and a warm lamp in the room
def area(loc,rot,sx,sy,e,c):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;a=bpy.data.objects.new('a',l);a.location=loc;a.rotation_euler=rot;s.collection.objects.link(a);a.visible_camera=False;a.visible_transmission=False;return a
area(P(0,3.2,-6.2),(math.radians(-62),0,0),7,5,620,(.86,.93,1));area(P(2.4,3.4,4.5),(math.radians(48),0,math.radians(26)),2.2,2.2,170,(1,.74,.48))
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.55,.62,1);w.node_tree.nodes['Background'].inputs[1].default_value=.22
# the case throws its shadow without being seen
m,N,L=mat('ghost');O=N.new('ShaderNodeOutputMaterial');a=N.new('ShaderNodeBsdfTransparent');b=N.new('ShaderNodeBsdfDiffuse');x=N.new('ShaderNodeMixShader');x.inputs[0].default_value=.16;L.new(a.outputs[0],x.inputs[1]);L.new(b.outputs[0],x.inputs[2]);L.new(x.outputs[0],O.inputs[0])
gh2=m.copy();[setattr(n.inputs[0],'default_value',.8) for n in gh2.node_tree.nodes if n.type=='MIX_SHADER']
for o in(box('case',-1.04,1.04,FL+.05,2.17,.02,-2.16,m,0),box('base',-1.0,1.0,FL+.08,FL+.13,-.02,-2.12,gh2,.02)):o.visible_camera=False
# the game's own eye
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co;co.location=P(0,1.8,6.785);co.rotation_euler=(math.pi/2,0,0)
D=12.785;x0,x1,y0,y1=-2.6,2.6,-7.5,4.8;W=x1-x0;Hh=y1-y0;c.sensor_fit='VERTICAL';c.sensor_height=36;c.lens=36*D/Hh;c.shift_y=((y0+y1)/2-1.8)/Hh
c.dof.use_dof=True;c.dof.focus_distance=6.785+3.1;c.dof.aperture_fstop=c.lens/1000/.05*1 if 0 else 1.0;c.lens_unit='MILLIMETERS'
s.render.engine='CYCLES';cy=s.cycles;cy.samples=spp;cy.use_denoising=True;cy.max_bounces=10;cy.transmission_bounces=8;cy.caustics_refractive=False;cy.caustics_reflective=False
s.view_settings.view_transform='Standard';s.render.resolution_x=int(1040*scale);s.render.resolution_y=int(1040*scale*Hh/W);s.render.filepath=out;s.render.image_settings.file_format='PNG'
t=time.time();bpy.ops.render.render(write_still=True);print('SEC',round(time.time()-t))
