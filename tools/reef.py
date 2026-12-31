"""The corals behind the case. The shapes are scans of real ones: python reef.py <folder of scans> <row> <samples>"""
import sys,os,math,bpy,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vista import *
FROM,ROW,N=sys.argv[1],sys.argv[2],int(sys.argv[3]);sc=new();ground=Ground('reef.json');ground.mesh();got={}
def skin(name,img,deep,mid,tip,lo,hi,rise):
    m=bpy.data.materials.new(name);m.use_nodes=True;T=m.node_tree.nodes;L=m.node_tree.links;P=T['Principled BSDF'];I=T.new('ShaderNodeTexImage');I.image=img;B=T.new('ShaderNodeRGBToBW');L.new(I.outputs[0],B.inputs[0])
    M=T.new('ShaderNodeMapRange');M.inputs[1].default_value=lo;M.inputs[2].default_value=hi;L.new(B.outputs[0],M.inputs[0])
    C=T.new('ShaderNodeTexCoord');X=T.new('ShaderNodeSeparateXYZ');L.new(C.outputs['Generated'],X.inputs[0]);n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=5;L.new(C.outputs['Generated'],n.inputs['Vector'])
    A=T.new('ShaderNodeMath');A.operation='MULTIPLY_ADD';A.inputs[1].default_value=.62;L.new(M.outputs[0],A.inputs[0])
    H=T.new('ShaderNodeMath');H.operation='MULTIPLY_ADD';H.inputs[1].default_value=rise;L.new(X.outputs[2],H.inputs[0]);O=T.new('ShaderNodeMath');O.operation='MULTIPLY_ADD';O.inputs[1].default_value=.5;O.inputs[2].default_value=-.27;L.new(n.outputs[0],O.inputs[0]);L.new(O.outputs[0],H.inputs[2]);L.new(H.outputs[0],A.inputs[2])
    R=T.new('ShaderNodeValToRGB');e=R.color_ramp.elements;e[0].color=lin(deep);e[0].position=.05;e[1].color=lin(tip);e[1].position=.95;k=e.new(.5);k.color=lin(mid);L.new(A.outputs[0],R.inputs[0]);L.new(R.outputs[0],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.75
    P.inputs['Subsurface Weight'].default_value=.12;P.inputs['Subsurface Radius'].default_value=(.02,.012,.008);return m
def scan(name):
    if name in got:return got[name]
    f=[q for q in os.listdir(FROM+'/glb') if q.startswith(name)] ;before=set(sc.objects)
    bpy.ops.import_scene.gltf(filepath=FROM+'/glb/'+f[0] if f else f'{FROM}/{name}/{name}.gltf');O=[o for o in sc.objects if o not in before and o.type=='MESH'];o=max(O,key=lambda o:len(o.data.vertices));me=o.data;me.transform(o.matrix_world)
    P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);P=P.reshape(-1,3);lo,hi=np.percentile(P,.2,0),np.percentile(P,99.8,0);P-=(lo+hi)/2*[1,1,0]+lo*[0,0,1];P/=max(hi[0]-lo[0],hi[1]-lo[1]);me.vertices.foreach_set('co',P.ravel())
    img=next(n.image for n in me.materials[0].node_tree.nodes if n.type=='TEX_IMAGE' and n.image.colorspace_settings.name=='sRGB');q=np.empty(len(img.pixels),'f');img.pixels.foreach_get(q);q=q.reshape(-1,4);g=q[::37,:3]@[.21,.72,.07];g=g[g>.02];g=np.where(g<.04045,g/12.92,((g+.055)/1.055)**2.4);got[name]=(me,img,*np.percentile(g,(8,93)),float(P[:,2].max()))
    for q in [q for q in sc.objects if q not in before]:bpy.data.objects.remove(q)
    return got[name]
ROCKS=[]
def put(name,x,z,size,turn,sink,c,rise=.5,rock=False,y=None):
    me,img,lo,hi,tall=scan(name);k=(name,c,rise)
    if k not in got:got[k]=skin(name,img,*c,float(lo),float(hi),rise)
    o=bpy.data.objects.new(name,me.copy());o.data.materials.clear();o.data.materials.append(got[k]);sc.collection.objects.link(o);o.scale=(size,)*3
    y=ground(x,z) if rock else high(x,z,size) if y is None else y
    o.rotation_euler=(0,0,turn);o.location=V(x,y-sink*tall*size,z)
    if rock:ROCKS.append(o);bpy.context.view_layer.update()
def high(x,z,size):
    "what it grows on: the rock below its middle, or the sand"
    best=ground(x,z)
    for o in ROCKS:
        m=o.matrix_world.inverted();hit,p,n,i=o.ray_cast(m@V(x,3,z),(m.to_3x3()@Vector((0,0,-1))).normalized())
        if hit:best=max(best,(o.matrix_world@p).z)
    return best
STONE=('#1d2a2c','#6d6a5c','#a39c86');ALGA=('#22301f','#7a7a48','#b9ad78');PINKISH=('#3b2030','#94606c','#c99aa0')
ROSE=('#5a1a3a','#d9587a','#ffd2cf');VIOLET=('#2c1f66','#8a63cf','#e6d2ff');GOLD=('#5a3a12','#d39a35','#ffe7a0');OLIVE=('#2c3a16','#8b9a3c','#dfe79a');RUST=('#5a1e10','#d8653a','#ffd0a4');BLUE=('#182a63','#4c74cf','#cfe2ff');CREAM=('#5a4a34','#c4a878','#fff0cf');TEAL=('#0e3b40','#2f9a90','#c6ffe6')
CAE,DIP,MON,DAM,ORB,CER,SEC,FAV,MEA,HEL,FI1,PUL,MOL,PAL,POR='pocillopora_damicornis_caespitosa','diploria_labyrinthiformis','montipora_danae_34b5','pocillopora_damicornis_5dbb','astraea_orbicella_curta','acropora_cervicornis_31d1','acropora_secale','goniastrea_favulus_0094','pocillopora_meandrina','heliopora_coerulea','astraea_fissicella_favistella_3063','astraea_fissicella_pulchra','pocillopora_molokensis_7d6d','acropora_palmata','porites_monticulosa'
# how deep each one sits, so that its foot or the museum's stand is out of sight
DEEP={CAE:.22,DIP:.32,MON:.45,DAM:.22,ORB:.5,CER:.30,SEC:.48,FAV:.30,MEA:.22,HEL:.25,FI1:.35,PUL:.45,MOL:.20,PAL:.52,POR:.42};LOW=(DIP,ORB,FAV,FI1,PUL)
q=np.random.default_rng(dict(front=3,middle=8,back=5)[ROW])
def rocks(L):
    for i,(x,z,k,t) in enumerate(L):put(('rock_07','boulder_01','rock_07')[i%3],x,z,k,t,.32,(STONE,ALGA,PINKISH)[i%3],rock=True)
def grow(L):
    for n,x,z,k,c in L:put(n,x,z,k,q.random()*6.28,DEEP[n],c,rise=.2 if n in LOW else .5)
def small(m,xs,zs,kinds,colours,least,more):
    "young ones in between, only where there is rock"
    for i in range(m):
        x,z=xs[0]+(xs[1]-xs[0])*q.random(),zs[0]+(zs[1]-zs[0])*q.random();n=kinds[q.integers(len(kinds))]
        if high(x,z,0)>ground(x,z)+.02:put(n,x,z,least+more*q.random(),q.random()*6.28,DEEP[n],colours[q.integers(len(colours))],rise=.2 if n in LOW else .5)
if ROW=='front':
    Z=-2.36
    rocks([(-1.55,-2.72,.72,.4),(-1.05,-2.74,.62,2.1),(-.72,-2.66,.30,4.2),(1.02,-2.74,.62,.3),(1.50,-2.74,.74,3.6),(.70,-2.62,.26,1.1),(-1.3,-2.56,.34,5.),(1.26,-2.56,.32,2.2)])
    grow([(CAE,-1.42,-2.66,.40,ROSE),(DIP,-1.02,-2.60,.27,GOLD),(MON,-1.22,-2.78,.44,VIOLET),(DAM,-.76,-2.60,.19,RUST),(ORB,-1.22,-2.50,.15,OLIVE),(CER,-1.74,-2.70,.36,CREAM),(FI1,-.88,-2.50,.13,TEAL),(FAV,-1.56,-2.52,.24,TEAL),(PAL,-.96,-2.82,.36,OLIVE),(POR,-1.12,-2.86,.20,PINKISH),
          (SEC,1.04,-2.70,.42,VIOLET),(FAV,1.40,-2.56,.32,GOLD),(MEA,.78,-2.62,.22,ROSE),(HEL,1.68,-2.72,.34,BLUE),(DAM,1.18,-2.50,.15,RUST),(FI1,.94,-2.50,.13,OLIVE),(PAL,1.40,-2.82,.40,CREAM),(CER,.84,-2.80,.28,CREAM),(CAE,1.70,-2.52,.24,TEAL),(DIP,1.22,-2.66,.20,RUST)])
    small(60,(-1.85,-.62),(-2.95,-2.44),(DAM,FI1,ORB,CAE,MEA,PUL),(ROSE,GOLD,OLIVE,RUST,CREAM,PINKISH,TEAL),.05,.08);small(60,(.6,1.85),(-2.95,-2.44),(DAM,FI1,ORB,CAE,MEA,PUL),(VIOLET,GOLD,OLIVE,RUST,CREAM,PINKISH,BLUE),.05,.08)
    # rubble, and single ones that go over into the open sand
    for x,z,k in((.44,-2.66,.13),(-.40,-2.74,.12),(.10,-2.84,.09),(-.52,-2.50,.07),(.55,-2.46,.06),(-.12,-2.70,.05),(.24,-2.58,.04),(-.60,-2.60,.10)):put('rock_07' if k<.1 else 'boulder_01',x,z,k,k*90,.45,STONE,rock=True)
    grow([(PUL,.45,-2.64,.11,ALGA),(DAM,-.40,-2.72,.10,CREAM),(FI1,.11,-2.82,.07,GOLD)])
    box=(-1.9,1.9,-.06,.66)
elif ROW=='middle':
    Z=-2.95
    rocks([(-1.85,-3.35,.9,1.),(-1.25,-3.35,.8,2.4),(-.70,-3.42,.62,.2),(-.15,-3.45,.46,4.),(.40,-3.42,.60,3.),(.95,-3.38,.74,5.),(1.55,-3.35,.92,.6),(2.0,-3.3,.7,2.),(-1.55,-3.18,.40,3.3),(.70,-3.20,.34,1.4),(1.25,-3.16,.38,.1)])
    grow([(PAL,-1.42,-3.26,.60,CREAM),(MOL,-.92,-3.22,.36,ROSE),(POR,-.55,-3.32,.28,OLIVE),(FI1,-.14,-3.32,.22,GOLD),(CAE,.36,-3.28,.36,VIOLET),(CER,.80,-3.26,.42,CREAM),(FAV,1.16,-3.16,.32,RUST),(PAL,1.62,-3.3,.62,OLIVE),(MEA,-1.84,-3.2,.38,GOLD),(DIP,-.70,-3.18,.24,TEAL),(CAE,-1.18,-3.14,.28,BLUE),(SEC,1.95,-3.2,.44,ROSE),(MON,.60,-3.45,.5,PINKISH),(DAM,1.40,-3.12,.2,VIOLET),(MON,-1.6,-3.5,.6,ALGA)])
    small(130,(-2,2),(-3.6,-3.05),(DAM,FI1,ORB,CAE,MEA,PUL,CER),(ROSE,GOLD,OLIVE,RUST,CREAM,PINKISH,TEAL,VIOLET),.08,.14)
    box=(-2.0,2.0,-.06,.80)
else:
    Z=-3.55
    rocks([(-2.2+i*.31,-4.0-.2*q.random(),.70+.35*q.random(),q.random()*6) for i in range(15)])
    A=(CAE,POR,PAL,MON,MEA,CER,FAV,MOL);C=(ROSE,OLIVE,CREAM,VIOLET,GOLD,RUST,TEAL)
    grow([(A[i%8],-2.1+i*.2,-3.85-.25*q.random(),.30+.24*q.random(),C[(i*3)%7]) for i in range(22)])
    small(110,(-2.2,2.2),(-4.2,-3.65),(DAM,FI1,ORB,CAE,MEA,PUL,CER),(ROSE,GOLD,OLIVE,CREAM,PINKISH,TEAL),.12,.16)
    box=(-2.2,2.2,-.05,.95)
sun(sc,(-.35,1,.30),3.4,'#e9fbff',.45);sky(sc,'#1f6f8c','#a9ecff',1.0)
shoot(sc,S+f'reef-{ROW}.png',*box,Z,1500,N)
