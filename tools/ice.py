"""Slabs of old sea ice behind the case, half under the snow: python ice.py <row> <samples>"""
import sys,os,math,bpy,bmesh,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vista import *
from mathutils import Euler
ROW,N=sys.argv[1],int(sys.argv[2]);sc=new();ground=Ground('snow.json');q=np.random.default_rng(dict(front=12,middle=7,back=4)[ROW]);SLABS=[]
def nodes(m):m.use_nodes=True;return m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def ice():
    m=bpy.data.materials.new('ice');T,L,P=nodes(m);C=T.new('ShaderNodeTexCoord')
    n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=7;n.inputs['Detail'].default_value=8;L.new(C.outputs['Object'],n.inputs['Vector'])
    R=T.new('ShaderNodeValToRGB');e=R.color_ramp.elements;e[0].position=.32;e[0].color=lin('#1c6f9f');e[1].position=.72;e[1].color=lin('#c4ecf8');k=e.new(.5);k.color=lin('#5fb4d8');L.new(n.outputs[0],R.inputs[0])
    # cracks inside, white where the ice is full of air
    v=T.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=5;w=T.new('ShaderNodeVectorMath');w.operation='ADD';s=T.new('ShaderNodeVectorMath');s.operation='SCALE';s.inputs['Scale'].default_value=.35;L.new(n.outputs[1],s.inputs[0]);L.new(C.outputs['Object'],w.inputs[0]);L.new(s.outputs[0],w.inputs[1]);L.new(w.outputs[0],v.inputs['Vector'])
    c=T.new('ShaderNodeMapRange');c.inputs[1].default_value=0;c.inputs[2].default_value=.02;c.inputs[3].default_value=.55;c.inputs[4].default_value=0;L.new(v.outputs[0],c.inputs[0]);X=T.new('ShaderNodeMix');X.data_type='RGBA';g=T.new('ShaderNodeTexNoise');g.inputs['Scale'].default_value=4;L.new(C.outputs['Object'],g.inputs['Vector']);z=T.new('ShaderNodeMapRange');z.inputs[1].default_value=.5;z.inputs[2].default_value=.68;L.new(g.outputs[0],z.inputs[0]);u=T.new('ShaderNodeMath');u.operation='MULTIPLY';L.new(c.outputs[0],u.inputs[0]);L.new(z.outputs[0],u.inputs[1]);L.new(u.outputs[0],X.inputs[0]);L.new(R.outputs[0],X.inputs[6]);X.inputs[7].default_value=lin('#e6f8ff')
    # snow lies on what faces up
    A=T.new('ShaderNodeAttribute');A.attribute_name='snow';Y=T.new('ShaderNodeMix');Y.data_type='RGBA';L.new(A.outputs['Fac'],Y.inputs[0]);L.new(X.outputs[2],Y.inputs[6]);Y.inputs[7].default_value=lin('#eef6fb');L.new(Y.outputs[2],P.inputs['Base Color'])
    r=T.new('ShaderNodeMapRange');r.inputs[3].default_value=.22;r.inputs[4].default_value=.95;L.new(A.outputs['Fac'],r.inputs[0]);L.new(r.outputs[0],P.inputs['Roughness'])
    P.inputs['Subsurface Weight'].default_value=.75;P.inputs['Subsurface Radius'].default_value=(.03,.06,.08);P.inputs['Subsurface Scale'].default_value=.6
    b=T.new('ShaderNodeBump');b.inputs['Strength'].default_value=.8;b.inputs['Distance'].default_value=.03;L.new(n.outputs[0],b.inputs['Height']);L.new(b.outputs[0],P.inputs['Normal']);return m
ICE=ice()
def slab(x,z,w,h,d,lean,turn,sink=.3):
    "a broken piece: the hull of points in a box, with chipped edges"
    bm=bmesh.new()
    for _ in range(15):
        p=q.random(3)*2-1;k=q.integers(3);p[k]=np.sign(p[k])*(.86+.14*q.random());bm.verts.new((p[0]*w/2,p[1]*d/2,p[2]*h/2))
    bmesh.ops.convex_hull(bm,input=bm.verts[:]);bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
    bmesh.ops.triangulate(bm,faces=bm.faces[:])
    for _ in range(7):
        E=[e for e in bm.edges if e.calc_length()>.018]
        if not E or len(bm.verts)>60000:break
        bmesh.ops.subdivide_edges(bm,edges=E,cuts=1);bmesh.ops.triangulate(bm,faces=bm.faces[:])
    for _ in range(2):bmesh.ops.smooth_vert(bm,verts=bm.verts[:],factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    turnm=Matrix.Translation(V(x,ground(x,z)+h*(.5-sink),z))@Euler((lean[0],lean[1],turn)).to_matrix().to_4x4();bm.transform(turnm);bm.normal_update();seed=Vector(q.random(3)*50)
    lay=bm.verts.layers.float.new('snow');M=[(v,v.normal.copy()) for v in bm.verts]
    for v,n in M:
        r=mn.fractal(v.co*7+seed,1,2,4);v.co+=n*(.014*r-.012*max(0,1-6*abs(mn.noise(v.co*9+seed)))+.003*mn.noise(v.co*60))
        k=min(1,max(0,(n.z+.22*mn.noise(v.co*11+seed)-.52)/.2));v[lay]=k;v.co.z+=.028*k*k
    me=bpy.data.meshes.new('ice');bm.to_mesh(me);bm.free();me.shade_smooth();me.materials.append(ICE);o=bpy.data.objects.new('ice',me);sc.collection.objects.link(o);SLABS.append((x,z,w,h,d,turn));return o
def drift():
    "snow blown up against the ice, thickest on the side away from the wind; it thins out to nothing, so that it runs into the ground of the game"
    B=[(x+.10*w,z,max(.05,.50*w+.05),max(.06,.5*d+.06),min(.34*h,.12)) for x,z,w,h,d,t in SLABS]
    def rise(x,z):
        r=0
        for a,b,w,d,h in B:
            u=(x-a)/(w*(1.9 if x>a else 1.05));v=(z-b)/(d*1.35);r=max(r,h*math.exp(-1.4*(u*u+v*v)))
        return r*(.8+.4*mn.noise(Vector((x*5,z*7,3))))
    m=bpy.data.materials.new('snow');T,L,P=nodes(m);P.inputs['Base Color'].default_value=lin('#e9f3fa');P.inputs['Roughness'].default_value=.95;P.inputs['Subsurface Weight'].default_value=.3;P.inputs['Subsurface Radius'].default_value=(.01,.02,.03)
    n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=90;C=T.new('ShaderNodeTexCoord');L.new(C.outputs['Object'],n.inputs['Vector']);b=T.new('ShaderNodeBump');b.inputs['Strength'].default_value=.25;b.inputs['Distance'].default_value=.01;L.new(n.outputs[0],b.inputs['Height']);L.new(b.outputs[0],P.inputs['Normal'])
    A=T.new('ShaderNodeAttribute');A.attribute_name='deep';L.new(A.outputs['Fac'],P.inputs['Alpha'])
    o=ground.mesh(m,False,lambda x,z:rise(x,z)-.004);a=o.data.attributes.new('deep','FLOAT','POINT');H=ground.H;K=np.array([rise(-2.4+.02*j,-4.8+.02*i) for i in range(H.shape[0]) for j in range(H.shape[1])]);t=np.clip((K-.006)/.045,0,1);a.data.foreach_set('value',(t*t*(3-2*t)).astype('f'))
def heap(x,z,k,n=3):
    "slabs pushed up over each other, with broken pieces at their feet"
    for i in range(n):
        m=i-(n-1)/2;a=x+m*.36*k;big=1-.28*abs(m)
        slab(a,z-.16*k*(i%2)+.05*q.random(),k*(.60+.25*q.random()),k*(.42+.22*q.random())*big,k*(.30+.14*q.random()),(.30*(q.random()-.3),(.28+.35*q.random())*(1 if m<=0 else -1)*(1 if q.random()<.8 else -1)),.8*(q.random()-.5),.30)
    for _ in range(n):
        s=k*(.10+.10*q.random());slab(x+k*1.6*(q.random()-.5),z+k*(.14+.34*q.random()),s*1.9,s*.6,s*1.4,(.5*q.random()-.25,.9*q.random()-.45),q.random()*6,.36)
if ROW=='front':
    Z=-2.36;box=(-1.9,1.9,-.06,.66);heap(-1.16,-2.72,.50,4);heap(1.20,-2.74,.58,4);slab(.36,-2.72,.20,.12,.15,(.1,.3),.5,.42);slab(-.40,-2.66,.17,.075,.12,(.1,-.2),.3,.42)
else:
    Z=-2.95;box=(-2,2,-.06,.80);heap(-1.70,-3.3,.66,4);heap(-.60,-3.36,.36,3);heap(.55,-3.42,.26,2);heap(1.66,-3.28,.74,4)
ground.mesh();drift()
sun(sc,(-.62,.62,-.30),2.6,'#cfe6ff',.12);sun(sc,(-.5,.7,.8),.9,'#8fd8e8',.8);sky(sc,'#24567c','#3f9f98',.75)
shoot(sc,S+f'ice-{ROW}.png',*box,Z,1500,N)
