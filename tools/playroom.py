"""A playroom with an oak floor: python playroom.py <folder of Poly Haven files> <scale> <samples> <out>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from indoors import *
from mathutils.bvhtree import BVHTree
A=sys.argv[1]+'/';sc=new();rng=np.random.default_rng(4);WALL=-6.4
oak=photo('oak',A+'laminate_floor_03/',4.6,'xy',(1.12,1.02,.90),(.18,.62),.5)
box(-9,9,FL-.3,FL,9,WALL-.2,oak,0)
wall=paint('wall','#74bdb4',.85,grain=.10);white=paint('white','#f6f1e6',.38,coat=.2)
box(-9,9,FL,9,WALL,WALL-.3,wall,0);box(-9,9,FL,FL+.42,WALL+.10,WALL,white,.03);box(-9,9,FL+.40,FL+.47,WALL+.13,WALL,white,.025)
RED,BLUE,YEL,GRN,ORG=[paint(n,c,.34,coat=.5,wear=.10) for n,c in(('red','#e0241c'),('blue','#1f74d6'),('yel','#ffbd14'),('grn','#3aa655'),('org','#ff8126'))]
beech=photo('beech',A+'oak_veneer_01/',1.3,'xz',(1.25,1.12,.95),(.3,.6),.4)
lamp=paint('lamp','#fffbe8',.1,coat=1);black,chrome,glass,cream=paint('black','#1b1a1e',.6),paint('chrome','#dfe3e8',.12,1),paint('glass','#26323f',.05,coat=1),paint('cream','#fff3d8',.35,coat=.3)
# --- the red rally car
from rallycar import rally
def car():
    body,wheel,WX,y,z=rally();O=[body]
    for x in WX:
        for s in(-1,1):o=bpy.data.objects.new('w',wheel.data);sc.collection.objects.link(o);o.location=P(x,y,s*z);o.rotation_euler=(0,0,0 if s>0 else math.pi);O.append(o)
    wheel.hide_render=True
    return O
# --- blocks with a raised frame and a shape on each side
def block(m,letter,a=.62):
    h=a/2;O=[box(-h,h,0,a,-h,h,beech,.035)]
    for k in range(4):
        c=bpy.data.curves.new('t','FONT');c.body=letter;c.font=F;c.size=a*.80;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.012;c.bevel_depth=.006;t=bpy.data.objects.new('t',c);sc.collection.objects.link(t);t=mesh(t);t.data.materials.append(m);ang=k*math.pi/2;t.rotation_euler=(math.pi/2,0,ang);t.location=(math.sin(ang)*h,-math.cos(ang)*h,a*.5);O.append(t)
        for(x0,x1,y0,y1)in((-.43,.43,.07,.12),(-.43,.43,.88,.93),(-.43,-.38,.07,.93),(.38,.43,.07,.93)):
            b=box(x0*a,x1*a,y0*a,y1*a,.008,-.008,m,.005,2);b.rotation_euler=(0,0,ang);b.location=(math.sin(ang)*h,-math.cos(ang)*h,0);O.append(b)
    return O
F=bpy.data.fonts.load(S+'font.ttf')
# --- a teddy, sitting. Plush of short, real hairs.
def plush(o,n,long,thick,cols,seed):
    me=o.data;me.calc_loop_triangles();V=np.array([v.co for v in me.vertices]);T=np.array([t.vertices for t in me.loop_triangles]);N=np.array([v.normal for v in me.vertices]);a=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);ar=np.linalg.norm(a,axis=1);r=np.random.default_rng(seed);k=r.choice(len(T),n,p=ar/ar.sum());u,v=r.random(n),r.random(n);f=u+v>1;u[f]=1-u[f];v[f]=1-v[f];w=np.stack([1-u-v,u,v],1)[...,None]
    p=(V[T[k]]*w).sum(1);d=(N[T[k]]*w).sum(1);d/=np.linalg.norm(d,axis=1)[:,None];lie=r.normal(0,.42,(n,3))+[0,0,-.35];L=long*r.uniform(.6,1.15,n)[:,None];Q=np.stack([p-d*.004,p+d*L*.4+lie*L*.12,p+d*L*.72+lie*L*.38,p+d*L*.9+lie*L*.8],1)
    h=bpy.data.hair_curves.new('h');h.add_curves([4]*n);h.points.foreach_set('position',Q.astype('f').ravel());rad=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');rad.data.foreach_set('value',np.tile(np.array([1,.9,.65,.2],'f')*thick,n));q=bpy.data.objects.new('h',h);sc.collection.objects.link(q)
    m=bpy.data.materials.new('fur');m.use_nodes=True;X,K=m.node_tree.nodes,m.node_tree.links;X.clear();O=X.new('ShaderNodeOutputMaterial');b=X.new('ShaderNodeBsdfPrincipled');b.inputs['Roughness'].default_value=.75;b.inputs['Sheen Weight'].default_value=.3;i=X.new('ShaderNodeHairInfo');c=X.new('ShaderNodeValToRGB');c.color_ramp.elements[0].color=lin(cols[0]);c.color_ramp.elements[1].color=lin(cols[1]);K.new(i.outputs['Random'],c.inputs[0]);K.new(c.outputs[0],b.inputs['Base Color']);K.new(b.outputs[0],O.inputs[0]);h.materials.append(m);o.data.materials.clear();o.data.materials.append(paint('skin',cols[0],.9));return q
def teddy():
    def body(E,res=.05):
        mb=bpy.data.metaballs.new('m');mb.resolution=res;mb.threshold=.25;mo=bpy.data.objects.new('m',mb);sc.collection.objects.link(mo)
        for(x,y,z,a,b,c)in E:e=mb.elements.new();e.type='ELLIPSOID';e.co=(x,-z,y);e.size_x,e.size_y,e.size_z=a,c,b;e.radius=1;e.stiffness=3
        bpy.context.view_layer.update();o=mesh(mo);o.data.shade_smooth();return o
    k=1.25;main=[(0,.62,0,.62*k,.66*k,.52*k),(0,1.52,.04,.56*k,.50*k,.50*k)]
    for s in(-1,1):main+=[(s*.43,1.93,0,.20*k,.20*k,.11*k),(s*.62,.86,.22,.22*k,.20*k,.24*k),(s*.74,.66,.44,.19*k,.19*k,.22*k),(s*.44,.22,.50,.25*k,.24*k,.34*k),(s*.54,.24,.84,.25*k,.27*k,.24*k)]
    a=body(main);mz=body([(0,1.40,.50,.25*k,.20*k,.20*k)]);pads=[body([(s*.56,.27,1.075,.17*k,.19*k,.05*k)]) for s in(-1,1)]+[body([(s*.43,1.93,.095,.125*k,.125*k,.05*k)]) for s in(-1,1)]
    O=[a,mz,*pads,plush(a,150000,.062,.0022,('#9a5f2c','#d39a55'),1),plush(mz,22000,.04,.002,('#d9b47e','#f3dcb0'),2)]
    for i,p in enumerate(pads):O.append(plush(p,9000,.022,.002,('#d9b47e','#f3dcb0'),3+i))
    dark=paint('eye','#120d0c',.08,coat=1)
    for s in(-1,1):O.append(ball(s*.19,1.63,.57,.062,dark))
    O.append(ball(0,1.52,.755,.085,dark,1.15,.75,.6))
    # a ribbon round the neck
    O.append(ring(0,1.08,.04,.42,.055,BLUE));
    for s in(-1,1):O.append(ball(s*.15,1.07,.53,.15,BLUE,1,.62,.34))
    O.append(ball(0,1.07,.57,.06,BLUE));return O
# --- rings on a stick
def rings():
    O=[rod((0,0,0),(0,.10,0),.42,beech,64,.03),rod((0,.05,0),(0,1.22,0),.055,beech,24,.03)];y=.10
    for r,m in((.30,RED),(.265,ORG),(.23,YEL),(.195,GRN),(.16,BLUE)):O.append(ring(0,y+.105,0,r,.105,m));y+=.195
    O.append(ball(0,y+.09,0,.13,RED));return O
def panes(x0,x1,y0,y1,way,cols,rows,z=None,t=14):
    "the sun only comes through a window of some panes: x0..x1, y0..y1 is where it falls on the far wall"
    z=WALL if z is None else z;m=paint('k','#ffffff');f=lambda x,y:P(x+way[0]/way[2]*t,y+way[1]/way[2]*t,z+t)
    def q(a,b,c,d):
        me=bpy.data.meshes.new('p');me.from_pydata([f(a,c),f(b,c),f(b,d),f(a,d)],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',me);sc.collection.objects.link(o);o.visible_camera=o.visible_diffuse=o.visible_glossy=False;me.materials.append(m)
    q(-60,x0,-60,60);q(x1,60,-60,60);q(x0,x1,-60,y0);q(x0,x1,y1,60)
    for i in range(1,cols):c=x0+(x1-x0)*i/cols;q(c-.05,c+.05,y0,y1)
    for i in range(1,rows):c=y0+(y1-y0)*i/rows;q(x0,x1,c-.05,c+.05)
group(car(),(-.80,0,-3.75),-.60,.72)
group(teddy(),(1.0,0,-4.85),-.26,.92)
group(block(BLUE,'A'),(-1.50,0,-5.2),.30);group(block(RED,'B'),(-.78,0,-5.35),-.18);group(block(YEL,'C'),(-1.14,.62,-5.25),.12)
group(rings(),(.08,0,-4.95),0,.80)
scan(A,'rubber_duck_toy',(.62,0,-3.35),-.5,1.7)
W=(-.60,.62,.52);sun(W,5.6,'#ffe2b0',.008);panes(-1.9,1.5,-7.6,2.6,W,3,5)
area((-3,4.5,2),(0,-1.5,-4.5),5,4,330,'#e6efff');world('#e6ecf6',.75);EXP=.42
ghost(.13);shoot(sys.argv[4],float(sys.argv[2]),int(sys.argv[3]),focus=3.4,stop=1.6,exposure=EXP)
