"""Old gravestones and carved pumpkins behind the case: python graves.py <folder of models> <front|back> <moon|candle> <samples>
`candle` is only what the candles light, on black, to be added to the picture: so it can flicker."""
import sys,os,math,bpy,bmesh,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vista import *
FROM,ROW,LIGHT,N=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]);sc=new();ground=Ground('graves.json');q=np.random.default_rng(5 if ROW=='front' else 9);CANDLE=LIGHT=='candle';FEET=[]
def nodes(n):m=bpy.data.materials.new(n);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def add(me,mat):o=bpy.data.objects.new(me.name,me);me.materials.clear();me.materials.append(mat);sc.collection.objects.link(o);return o
def rock():
    m,T,L,P=nodes('stone');C=T.new('ShaderNodeTexCoord');M=T.new('ShaderNodeMapping');M.inputs['Scale'].default_value=(1.5,)*3;L.new(C.outputs['Object'],M.inputs[0]);J=T.new('ShaderNodeObjectInfo');j=T.new('ShaderNodeVectorMath');j.operation='SCALE';j.inputs[0].default_value=(37,19,53);L.new(J.outputs['Random'],j.inputs['Scale']);L.new(j.outputs[0],M.inputs['Location']);I=T.new('ShaderNodeTexImage');I.image=bpy.data.images.load(S+'stone.jpg');I.projection='BOX';I.projection_blend=.3;L.new(M.outputs[0],I.inputs[0])
    H=T.new('ShaderNodeHueSaturation');H.inputs['Saturation'].default_value=.35;H.inputs['Value'].default_value=1.5;L.new(I.outputs[0],H.inputs['Color'])
    # moss on top, at the foot and where the noise wants it
    G=T.new('ShaderNodeNewGeometry');X=T.new('ShaderNodeSeparateXYZ');L.new(G.outputs['Normal'],X.inputs[0]);n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=9;n.inputs['Detail'].default_value=9;L.new(C.outputs['Object'],n.inputs['Vector']);Z=T.new('ShaderNodeSeparateXYZ');L.new(C.outputs['Object'],Z.inputs[0])
    a=T.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=.22;L.new(X.outputs[2],a.inputs[0]);L.new(n.outputs[0],a.inputs[2]);b=T.new('ShaderNodeMath');b.operation='MULTIPLY_ADD';b.inputs[1].default_value=-.55;L.new(Z.outputs[2],b.inputs[0]);L.new(a.outputs[0],b.inputs[2]);r=T.new('ShaderNodeMapRange');r.inputs[1].default_value=.46;r.inputs[2].default_value=.60;L.new(b.outputs[0],r.inputs[0])
    K=T.new('ShaderNodeMix');K.data_type='RGBA';L.new(r.outputs[0],K.inputs[0]);L.new(H.outputs[0],K.inputs[6]);K.inputs[7].default_value=lin('#46552b');L.new(K.outputs[2],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.9
    B=T.new('ShaderNodeBump');B.inputs['Strength'].default_value=.6;B.inputs['Distance'].default_value=.008;L.new(I.outputs[0],B.inputs['Height']);L.new(B.outputs[0],P.inputs['Normal']);return m
STONE=rock()
def outline(kind):
    A=lambda cx,cy,r,a,b,n=20:[(cx+r*math.cos(a+(b-a)*i/n),cy+r*math.sin(a+(b-a)*i/n)) for i in range(n+1)]
    if kind=='round':return [(-.5,-.4),(.5,-.4),(.5,.85)]+A(0,.85,.5,0,math.pi)[1:]+[]
    if kind=='step':return [(-.5,-.4),(.5,-.4),(.5,.95),(.40,.95)]+A(0,1.0,.36,0,math.pi)+[(-.40,.95),(-.5,.95)]
    if kind=='gothic':return [(-.46,-.4),(.46,-.4),(.46,.8)]+[(.46-.46*(1-math.cos(t))*1.0,.8+.62*math.sin(t)) for t in np.linspace(.1,math.pi/2,10)]+[(-.46+.46*(1-math.cos(t)),.8+.62*math.sin(t)) for t in np.linspace(math.pi/2,.1,10)][1:]+[(-.46,.8)]
    a,b=.115,.40;return [(-a,-.4),(a,-.4),(a,.86),(b,.84),(b+.03,1.10),(a,1.08),(a+.02,1.46),(-a-.02,1.46),(-a,1.08),(-b-.03,1.10),(-b,.84),(-a,.86)]
def solid(P,d,bev=0):
    bm=bmesh.new();f=bm.faces.new([bm.verts.new((x,-d/2,y)) for x,y in P]);r=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,d,0));bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);me=bpy.data.meshes.new('s');bm.to_mesh(me);bm.free();return me
def apply(o):
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
def cut(o,me,where):
    c=bpy.data.objects.new('cut',me);sc.collection.objects.link(c);c.matrix_world=where;m=o.modifiers.new('b','BOOLEAN');m.object=c;m.operation='DIFFERENCE';m.solver='EXACT';bpy.context.view_layer.update();apply(o);bpy.data.objects.remove(c)
def words(t,size):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.05;c.offset=0;o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o);return me
UP=Matrix.Rotation(math.pi/2,4,'X')
def stone(kind,x,z,size,lean,turn,back=0,text=None):
    o=add(solid(outline(kind),.2),STONE)
    if text:
        cut(o,words(text,.36),Matrix.Translation((0,-.10,.90))@UP)
        for i in range(3):cut(o,solid([(-.26+.03*i,-.012),(.26-.02*i,-.012),(.26-.02*i,.012),(-.26+.03*i,.012)],.03),Matrix.Translation((0,-.10,.62-.11*i)))
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.008 if ROW=='front' else .02;apply(o);me=o.data;P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);P=P.reshape(-1,3);M=np.empty_like(P).ravel();me.vertices.foreach_get('normal',M);M=M.reshape(-1,3);w=Vector(q.random(3)*40)
    # weather: chipped edges and worn faces
    for i in range(len(P)):
        v=Vector(P[i]);e=abs(M[i]).max();c=(max(0,mn.noise(v*5+w)-.05)*(1-e)*.22 if P[i,2]<.7 or P[i,2]>1.08 or abs(P[i,0])>.36 else 0)+max(0,mn.noise(v*2.1+w*2)-.38)*.35*(P[i,2]>1.05);P[i]-=M[i]*(c+.012*mn.fractal(v*9+w,1,2,3))
    me.vertices.foreach_set('co',P.ravel());me.shade_smooth();o.scale=(size,)*3;o.rotation_euler=(back,lean,turn);o.location=V(x,ground(x,z)-.03,z);FEET.append((x,z,size*.55));return o
def shell(n,k,inner):
    V_,F=[],[]
    for i in range(k+1):
        t=math.pi*i/k
        for j in range(n):
            a=2*math.pi*j/n;r=(1-.115*abs(math.cos(a*5+.4))**.55*(1 if not inner else .5))*math.sin(t)**.86;h=.78*math.cos(t)-(.20*math.exp(-(t/.33)**2));k_=.86 if inner else 1;V_.append((k_*r*math.cos(a),k_*r*math.sin(a),k_*h))
    for i in range(k):
        for j in range(n):f=(i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n);F.append(f if not inner else f[::-1])
    return V_,F
def pumpkin(x,z,r,turn,face,watts):
    A,F=shell(160,80,False);B,G=shell(80,40,True);me=bpy.data.meshes.new('p');me.from_pydata(A+B,[],F+[tuple(i+len(A) for i in g) for g in G]);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-4);bm.to_mesh(me);bm.free()
    m,T,L,P=nodes('skin');C=T.new('ShaderNodeTexCoord');n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=4;n.inputs['Detail'].default_value=8;L.new(C.outputs['Object'],n.inputs['Vector']);R=T.new('ShaderNodeValToRGB');e=R.color_ramp.elements;e[0].position=.3;e[0].color=lin('#b8480c');e[1].position=.7;e[1].color=lin('#ef8a22');L.new(n.outputs[0],R.inputs[0]);L.new(R.outputs[0],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.42;P.inputs['Subsurface Weight'].default_value=.25;P.inputs['Subsurface Radius'].default_value=(.10,.03,.01);P.inputs['Subsurface Scale'].default_value=.3
    o=add(me,m)
    eye=lambda s:[(s*.52,.16),(s*.16,.10),(s*.27,.42)];nose=[(-.08,-.04),(.08,-.04),(0,.10)];top=[(-.62,.0),(-.44,-.10),(-.36,-.03),(-.26,-.15),(-.10,-.18),(-.04,-.10),(.08,-.18),(.26,-.15),(.34,-.04),(.44,-.10),(.62,.0)];low=[(.50,-.24),(.32,-.37),(.24,-.29),(.12,-.42),(-.10,-.43),(-.18,-.33),(-.30,-.38),(-.50,-.24)]
    if face:nose,top,low=[(-.05,-.02),(.05,-.02),(0,.09)],[(-.50,-.08),(-.2,-.17),(.2,-.17),(.50,-.08)],[(.42,-.30),(.15,-.42),(.10,-.32),(-.04,-.32),(-.08,-.43),(-.42,-.30)]
    for S_ in(eye(1),eye(-1)[::-1],nose,top+low):cut(o,solid(S_,.9),Matrix.Translation((0,-.75,0)))
    o.data.shade_smooth();Y=ground(x,z)+.80*r;tilt=Euler_(q);o.scale=(r,)*3;o.rotation_euler=(tilt[0],tilt[1],turn);o.location=V(x,Y,z)
    # its stalk
    b=bpy.data.curves.new('k','CURVE');b.dimensions='3D';b.bevel_depth=.085*r;s=b.splines.new('BEZIER');s.bezier_points.add(1)
    for p,c,w in zip(s.bezier_points,((0,0,.55*r),(.12*r,.05*r,.86*r)),(1.5,.9)):p.co=c;p.radius=w;p.handle_left_type=p.handle_right_type='AUTO'
    g,T,L,P=nodes('stalk');P.inputs['Base Color'].default_value=lin('#5c5a30');P.inputs['Roughness'].default_value=.9;b.use_fill_caps=True;k=bpy.data.objects.new('k',b);b.materials.append(g);sc.collection.objects.link(k);k.location=o.location;k.rotation_euler=o.rotation_euler;FEET.append((x,z,-r*.95))
    if CANDLE:
        l=bpy.data.lights.new('c','POINT');l.energy=watts;l.color=lin('#ff8a2c')[:3];l.shadow_soft_size=.10*r;a=bpy.data.objects.new('c',l);sc.collection.objects.link(a);a.location=V(x,Y-.18*r,z)
        g,T,L,P=nodes('flame');P.inputs['Emission Color'].default_value=lin('#ffc04a');P.inputs['Emission Strength'].default_value=2.2;bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=12,radius=.52*r);me=bpy.data.meshes.new('f');bm.to_mesh(me);bm.free();f=add(me,g);f.location=V(x,Y-.08*r,z-.12*r);f.visible_diffuse=f.visible_glossy=f.visible_shadow=False
        # what spills out in front, a little more than so small a hole gives
        l=bpy.data.lights.new('d','POINT');l.energy=watts*.22;l.color=lin('#ff7a22')[:3];l.shadow_soft_size=.05;a=bpy.data.objects.new('d',l);sc.collection.objects.link(a);a.location=V(x+.0,Y+.02,z+r*1.6)
def Euler_(q):return (.16*q.random()-.02,.22*(q.random()-.5))
def leaves(n,spread):
    "dry leaves, thickest against whatever stands there"
    O=np.array([(0,-.55),(.10,-.30),(.42,-.36),(.30,-.08),(.52,.10),(.24,.14),(.20,.34),(0,.60),(-.20,.34),(-.24,.14),(-.52,.10),(-.30,-.08),(-.42,-.36),(-.10,-.30)]);P,F,K=[],[],[];C=[lin(c) for c in('#6d3514','#8a4a1b','#4f2a14','#a3611f','#7d3a12','#5c4020','#8f2f12')]
    for i in range(n):
        if q.random()<.82:
            x,z,r=FEET[q.integers(len(FEET))];a=q.random()*6.28;low,r=r<0,abs(r);d=r*(.75+abs(q.normal())*.5);x,z=x+d*math.cos(a)*1.1,z+d*math.sin(a)*.62+.02
        else:low=False;x,z=spread[0]+(spread[1]-spread[0])*q.random(),spread[2]+(spread[3]-spread[2])*q.random();d,r=1,0
        pile=(.02 if low else .055)*math.exp(-max(0,d-r*.6)*14) if r else 0;s=.034+.026*q.random();c=(q.random()-.3)*2.2;R=(Matrix.Rotation(q.random()*6.28,3,'Z')@Matrix.Rotation((q.random()-.5)*(1.7 if pile>.01 else .7),3,'X')@Matrix.Rotation((q.random()-.5)*(1.4 if pile>.01 else .6),3,'Y'));k=len(P);y=ground(x,z)+pile*q.random()+.006
        for u,v in [(0,0)]+list(O):P.append(V(x,y,z)+R@Vector((u*s,v*s,c*s*(u*u+v*v*.6))))
        F+=[(k,k+1+j,k+1+(j+1)%14) for j in range(14)];w=C[q.integers(7)];g=.6+.7*q.random();K+=[(w[0]*g,w[1]*g,w[2]*g,1)]*15
    me=bpy.data.meshes.new('leaves');me.from_pydata(P,[],F);a=me.color_attributes.new('c','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.array(K,'f').ravel());m,T,L,B=nodes('leaf');A=T.new('ShaderNodeAttribute');A.attribute_name='c';L.new(A.outputs[0],B.inputs['Base Color']);B.inputs['Roughness'].default_value=.6;add(me,m)
got={}
def model(name,part,x,z,size,turn,sink=0,tip=0):
    if name not in got:
        was=set(sc.objects);bpy.ops.import_scene.gltf(filepath=f'{FROM}/{name}/{name}.gltf');L=[]
        for o in [o for o in sc.objects if o not in was]:
            if o.type=='MESH':
                me=o.data.copy();me.transform(o.matrix_world);P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);P=P.reshape(-1,3);lo,hi=P.min(0),P.max(0);P-=(lo+hi)/2*[1,1,0]+lo*[0,0,1];P/=(hi-lo).max();me.vertices.foreach_set('co',P.ravel());L.append(me)
            bpy.data.objects.remove(o)
        got[name]=L
    L=got[name];o=bpy.data.objects.new(name,L[part%len(L)]);sc.collection.objects.link(o);o.scale=(size,)*3;o.rotation_euler=(tip,0,turn);o.location=V(x,ground(x,z)-sink*size,z)
if ROW=='front':
    Z=-2.36;box=(-1.9,1.9,-.06,.92)
    stone('step',.70,-2.80,.34,.07,-.16,-.05,'R.I.P');stone('round',-.74,-2.86,.36,-.09,.20,-.08,'1883');stone('cross',-.06,-3.12,.40,.05,.12);stone('gothic',1.44,-2.92,.38,-.11,-.30,-.03);stone('cross',-1.50,-2.95,.42,.10,.28,-.04)
    pumpkin(.27,-2.64,.125,.10,0,.75);pumpkin(-.36,-2.60,.085,-.22,1,.32);pumpkin(1.08,-2.62,.095,-.35,1,.4);pumpkin(-1.12,-2.66,.11,.35,0,.55)
    for i,(x,z,s) in enumerate(((.98,-2.86,.13),(-.45,-2.90,.12),(-1.02,-2.92,.14),(.36,-2.92,.10),(1.70,-2.75,.16),(-1.75,-2.75,.15))):model('rock_moss_set_01',i,x,z,s,i*1.9,.25)
    for i in range(46):
        x,z,r=FEET[q.integers(5)];a=q.random()*6.28;model('grass_medium_02',q.integers(3,9),x+r*(.8+.3*q.random())*math.cos(a),z+.6*r*math.sin(a),.08+.09*q.random(),q.random()*6,.03)
    model('dry_branches_medium_01',0,.02,-2.62,.30,1.3,0,1.45);model('dry_branches_medium_01',1,-1.42,-2.58,.26,.8,0,1.5);leaves(5200,(-1.9,1.9,-3.1,-2.45))
else:
    Z=-3.20;box=(-2.1,2.1,-.06,.95)
    for i,(k,x,z,s) in enumerate((('round',-1.80,-3.55,.40),('gothic',-1.16,-3.75,.42),('step',-.52,-3.6,.36),('cross',.34,-3.85,.48),('round',.92,-3.6,.38),('cross',1.42,-3.8,.46),('step',1.92,-3.5,.42))):stone(k,x,z,s,.26*(q.random()-.5),.5*(q.random()-.5),-.08*q.random())
    for i in range(50):x,z,r=FEET[q.integers(len(FEET))];model('grass_medium_02',q.integers(3,9),x+r*1.6*(q.random()-.5),z+.2*q.random(),.10+.12*q.random(),q.random()*6,.03)
    leaves(3000,(-2.1,2.1,-3.9,-3.25))
if CANDLE:
    m,T,L,P=nodes('earth');g=ground.mesh(m,False);u=g.data.uv_layers.new();I=np.empty(len(g.data.loops),'i');g.data.loops.foreach_get('vertex_index',I);W=np.empty(len(g.data.vertices)*3,'f');g.data.vertices.foreach_get('co',W);W=W.reshape(-1,3)[I];u.data.foreach_set('uv',np.stack([W[:,0]/1.7+.36,W[:,1]/1.7],1).astype('f').ravel());t=T.new('ShaderNodeTexImage');t.image=bpy.data.images.load(S+'graves.jpg');L.new(t.outputs[0],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.9
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0
else:
    ground.mesh();sun(sc,(-.55,.75,-.35),2.4,'#c3d4ff',.06);sun(sc,(.35,.8,.75),.55,'#7f9be0',1.2);sky(sc,'#1b2648','#5b76b8',.55)
shoot(sc,S+f'graves-{ROW}-{LIGHT}.png',*box,Z,1500,N)
