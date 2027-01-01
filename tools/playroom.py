"""A playroom with an oak floor: python playroom.py <folder of Poly Haven files> <scale> <samples> <out>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from indoors import *
from mathutils.bvhtree import BVHTree
A=sys.argv[1]+'/';sc=new();rng=np.random.default_rng(4);WALL=-6.4
oak=photo('oak',A+'laminate_floor_03/',4.6,'xy',(1.12,1.02,.90),(.18,.62),.5)
box(-9,9,FL-.3,FL,9,WALL-.2,oak,0)
wall=paint('wall','#74bdb4',.85,grain=.10);white=paint('white','#f6f1e6',.38,coat=.2)
box(-9,9,FL,9,WALL,WALL-.3,wall,0);box(-9,9,FL,FL+.42,WALL+.10,WALL,white,.03);box(-9,9,FL+.40,FL+.47,WALL+.13,WALL,white,.025)
RED,BLUE,YEL,GRN,ORG=[paint(n,c,.34,coat=.5,wear=.10) for n,c in(('red','#c8140f'),('blue','#1f74d6'),('yel','#ffbd14'),('grn','#3aa655'),('org','#ff8126'))]
beech=photo('beech',A+'oak_veneer_01/',1.3,'xz',(1.25,1.12,.95),(.3,.6),.4)
lamp=paint('lamp','#fffbe8',.1,coat=1);black,chrome,glass,cream=paint('black','#1b1a1e',.6),paint('chrome','#dfe3e8',.12,1),paint('glass','#26323f',.05,coat=1),paint('cream','#fff3d8',.35,coat=.3)
# --- the red rally car
from rallycar import rally
def car():
    body,wheel,WX,y,z=rally();O=[body]
    for x in WX:
        for s in(-1,1):o=bpy.data.objects.new('w',wheel.data);sc.collection.objects.link(o);o.location=P(x,y,s*z);o.rotation_euler=(0,0,0 if s>0 else math.pi);O.append(o)
    wheel.hide_render=True
    for m in body.data.materials:
        # deep enough to stay red in the sun
        b=m.node_tree.nodes.get('Principled BSDF') if m else None
        if b:
            for n in [b]+list(m.node_tree.nodes):
                for i in n.inputs:
                    if i.type=='RGBA' and not i.is_linked and i.default_value[0]>.3 and i.default_value[1]<.25*i.default_value[0]:i.default_value=(.50,.006,.006,1)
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
# --- a shelf with books and a plant
def shelf(x0,x1,y):
    return [box(x0,x1,y-.055,y,WALL+.46,WALL,plank,.012)]+[box(x-.022,x+.022,y-.24,y-.055,WALL+.30,WALL,plank,.008) for x in(x0+.12,x1-.12)]
def books(x,y,seed):
    r=np.random.default_rng(seed);C=['#c8452f','#2f6fb0','#e9b13a','#3f8f6b','#e7dcc4','#8a4f9a','#d97a34','#31506e'];pages=paint('pages','#f3e9d2',.9)
    for i,c in enumerate(C):
        w,h,d=r.uniform(.055,.095),r.uniform(.36,.50),r.uniform(.26,.32);z=WALL+.06+d;m=paint('b'+c,c,.62,wear=.18,grain=.15);lean=-.16 if i==len(C)-1 else 0
        O=[box(0,w,0,h,d,d-.014,m,.006,3),box(0,.010,0,h,d,0,m,.004,2),box(w-.010,w,0,h,d,0,m,.004,2),box(.010,w-.010,.012,h-.012,d-.014,.01,pages,0)]
        for k in(.14,.80):O.append(box(.004,w-.004,h*k,h*k+.018,d+.003,d-.004,cream,.002,2))
        e=group(O);e.location=P(x+(.07 if lean else 0),y,WALL+.06);e.rotation_euler=(0,-lean*1.0,0);x+=w+.006
# --- a picture in a frame: a basketball for a planet
def frame(x,y,w,h):
    z=WALL;f=.065
    for(a,b,c,d)in((-w/2,w/2,h/2-f,h/2),(-w/2,w/2,-h/2,-h/2+f),(-w/2,-w/2+f,-h/2,h/2),(w/2-f,w/2,-h/2,h/2)):box(x+a,x+b,y+c,y+d,z+.075,z,plank,.012)
    flat=lambda n,c:paint(n,c,.9,grain=.12);box(x-w/2+f,x+w/2-f,y-h/2+f,y+h/2-f,z+.02,z,flat('mount','#f4ecda'),0);i=.055;box(x-w/2+f+i,x+w/2-f-i,y-h/2+f+i,y+h/2-f-i,z+.026,z,flat('night','#243a78'),0)
    def disc(cx,cy,r,m,d,sx=1,sy=1,rot=0):
        bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=.006,vertices=72,location=P(cx,cy,z+d),rotation=(math.pi/2,rot,0));o=bpy.context.object;o.scale=(sx,sy,1);o.data.materials.append(m);return o
    org,line,gold,pale=flat('o','#ee7a2b'),flat('l','#4a2012'),flat('g','#ffcf4d'),flat('p','#fdf3d6');R=.155
    def stroke(pts,r,m,d):
        c=bpy.data.curves.new('s','CURVE');c.dimensions='3D';c.bevel_depth=r;p=c.splines.new('POLY');p.points.add(len(pts)-1)
        for q,(u,v) in zip(p.points,pts):q.co=(*P(x+u,y+v,z+d),1)
        o=bpy.data.objects.new('s',c);sc.collection.objects.link(o);c.materials.append(m);o.scale=(1,1,1)
    L=[(.29*math.cos(t)*math.cos(.38)-.065*math.sin(t)*math.sin(.38),.29*math.cos(t)*math.sin(.38)+.065*math.sin(t)*math.cos(.38)) for t in np.linspace(0,2*math.pi,80)]
    stroke(L[:41],.011,gold,.030);disc(x,y,R,org,.034)
    stroke([(0,-R),(0,R)],.006,line,.038);stroke([(-R,0),(R,0)],.006,line,.038)
    for s in(-1,1):stroke([(s*(R*.52-.0+ (R*.40)*(1-math.cos(a))*.9),R*.86*math.sin(a)/1) for a in np.linspace(-1.1,1.1,24)],.006,line,.038)
    stroke(L[40:],.011,gold,.044)
    for(u,v,r)in((-.24,.20,.016),(.22,.24,.022),(.27,-.20,.014),(-.20,-.24,.020),(.02,.29,.012),(-.29,-.05,.012),(.10,-.28,.012)):disc(x+u,y+v,r,pale,.03)
plank=photo('plank',A+'oak_veneer_01/',1.5,'xz',(1.02,.86,.66),(.35,.65),.5)
def window(way,y0,y1,z0,z1,nz,ny,X=-7.5,c=.075):
    "the sun only comes in through a window in the wall on the left"
    m=paint('k','#ffffff')
    def q(a,b,d,e):
        me=bpy.data.meshes.new('p');me.from_pydata([P(X,d,a),P(X,d,b),P(X,e,b),P(X,e,a)],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',me);sc.collection.objects.link(o);o.visible_camera=o.visible_diffuse=o.visible_glossy=False;me.materials.append(m)
    q(-60,z0,-60,60);q(z1,60,-60,60);q(z0,z1,-60,y0);q(z0,z1,y1,60)
    for i in range(1,nz):k=z0+(z1-z0)*i/nz;q(k-c,k+c,y0,y1)
    for i in range(1,ny):k=y0+(y1-y0)*i/ny;q(z0,z1,k-c,k+c)
group(car(),(-.80,0,-3.75),-.60,.72)
group(teddy(),(1.0,0,-4.85),-.26,.92)
group(block(BLUE,'A'),(-1.50,0,-5.2),.30);group(block(RED,'B'),(-.78,0,-5.35),-.18);group(block(YEL,'C'),(-1.14,.62,-5.25),.12)
group(rings(),(.08,0,-4.95),0,.80)
scan(A,'rubber_duck_toy',(.62,0,-3.35),-.5,1.7)
shelf(-2.3,-.62,.58);books(-1.50,.58,3);frame(1.13,.92,.98,.98)
W=(-.80,.45,.42);sun(W,6.4,'#ffdcaa',.012);window(W,1.1,6.4,-4.25,1.3,4,3)
area((3,4.5,3),(0,-1.0,-5),5,4,120,'#bcd6ff');area((-1,3,3),(0,-2,-3),4,3,170,'#ffe2bd');world('#b9cdf0',.62);EXP=-.06
ghost(.13);shoot(sys.argv[4],float(sys.argv[2]),int(sys.argv[3]),focus=3.4,stop=1.6,exposure=EXP,look='Khronos PBR Neutral',contrast='None')
