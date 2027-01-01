"""What the sea has left behind the case at the beach: python beach.py <folder of models> <samples> [width]
Driftwood, a spider conch, a scallop and a starfish, each half in the sand, with sand blown over it."""
import sys,os,math,bpy,bmesh,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vista import *
FROM,N=sys.argv[1],int(sys.argv[2]);WIDE=int(sys.argv[3]) if len(sys.argv)>3 else 1500
sc=new();ground=Ground('beach.json');q=np.random.default_rng(6);link=sc.collection.objects.link;SAND=bpy.data.images.load(S+'sand.jpg')
def nodes(n):m=bpy.data.materials.new(n);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def co(me):P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);return P.reshape(-1,3)
def add(me,mat=None):
    o=bpy.data.objects.new(me.name,me)
    if mat:me.materials.clear();me.materials.append(mat)
    link(o);return o
def sandy(o,low,high,top=.0):
    "sand on it: all of it just above the ground, and lying on whatever faces up"
    bpy.context.view_layer.update();me=o.data;W=np.array(o.matrix_world);P=co(me)@W[:3,:3].T+W[:3,3];h=np.array([p[2]-ground(p[0],-p[1]) for p in P],'f');a=me.attributes.new('above','FLOAT','POINT');a.data.foreach_set('value',h)
    for m in me.materials:
        T,L=m.node_tree.nodes,m.node_tree.links;B=T['Principled BSDF'];s=B.inputs['Base Color'];old=s.links[0].from_socket if s.links else None;A=T.new('ShaderNodeAttribute');A.attribute_name='above';G=T.new('ShaderNodeNewGeometry');X=T.new('ShaderNodeSeparateXYZ');L.new(G.outputs['Normal'],X.inputs[0]);n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=34;n.inputs['Detail'].default_value=8;n.inputs['Roughness'].default_value=.7;L.new(G.outputs['Position'],n.inputs['Vector'])
        r=T.new('ShaderNodeMapRange');r.inputs[1].default_value=low;r.inputs[2].default_value=high;r.inputs[3].default_value=1;r.inputs[4].default_value=0;L.new(A.outputs['Fac'],r.inputs[0])
        u=T.new('ShaderNodeMapRange');u.inputs[1].default_value=.55;u.inputs[2].default_value=1;u.inputs[3].default_value=0;u.inputs[4].default_value=top;L.new(X.outputs[2],u.inputs[0]);c=T.new('ShaderNodeMath');c.operation='ADD';L.new(r.outputs[0],c.inputs[0]);L.new(u.outputs[0],c.inputs[1]);d=T.new('ShaderNodeMath');d.operation='ADD';L.new(c.outputs[0],d.inputs[0]);L.new(n.outputs[0],d.inputs[1]);e=T.new('ShaderNodeMapRange');e.inputs[1].default_value=.98;e.inputs[2].default_value=1.08;L.new(d.outputs[0],e.inputs[0])
        I=T.new('ShaderNodeTexImage');I.image=SAND;I.projection='BOX';I.projection_blend=.3;V_=T.new('ShaderNodeVectorMath');V_.operation='SCALE';V_.inputs['Scale'].default_value=1/1.1;L.new(G.outputs['Position'],V_.inputs[0]);L.new(V_.outputs[0],I.inputs[0]);H=T.new('ShaderNodeHueSaturation');H.inputs['Value'].default_value=1.45;H.inputs['Saturation'].default_value=.95;L.new(I.outputs[0],H.inputs['Color']);K=T.new('ShaderNodeMix');K.data_type='RGBA';L.new(e.outputs[0],K.inputs[0]);K.inputs[7].default_value=lin('#dca866');L.new(H.outputs[0],K.inputs[7])
        if old:L.new(old,K.inputs[6])
        else:K.inputs[6].default_value=s.default_value
        L.new(K.outputs[2],s)
    return o
def scan(name,part,x,z,size,roll,pitch,turn,rise,tone=None):
    was=set(sc.objects);bpy.ops.import_scene.gltf(filepath=f'{FROM}/{name}/{name}.gltf');L=sorted((o for o in sc.objects if o not in was and o.type=='MESH'),key=lambda o:o.name);o=L[part];me=o.data.copy();me.transform(o.matrix_world)
    for b in [b for b in sc.objects if b not in was]:bpy.data.objects.remove(b)
    P=co(me);e=P.max(0)-P.min(0);k=int(np.argmax(e));P=P[:,[k,(k+1)%3,(k+2)%3]];P-=(P.max(0)+P.min(0))/2;P/=e.max();me.vertices.foreach_set('co',P.astype('f').ravel());me.materials[0]=me.materials[0].copy()
    o=add(me);o.scale=(size,)*3;o.rotation_euler=(Matrix.Rotation(turn,3,'Z')@Matrix.Rotation(pitch,3,'Y')@Matrix.Rotation(roll,3,'X')).to_euler();o.location=V(x,ground(x,z)+rise,z)
    if tone:
        m=me.materials[0];T,L=m.node_tree.nodes,m.node_tree.links;B=T['Principled BSDF'].inputs['Base Color'];H=T.new('ShaderNodeHueSaturation');H.inputs['Saturation'].default_value,H.inputs['Value'].default_value=tone[0],tone[1];L.new(B.links[0].from_socket,H.inputs['Color']);M=T.new('ShaderNodeMix');M.data_type='RGBA';M.inputs[0].default_value=tone[2];L.new(H.outputs[0],M.inputs[6]);M.inputs[7].default_value=lin(tone[3]);L.new(M.outputs[2],B)
    return o
def starfish(x,z,R,turn):
    P=[]
    for i in range(5):
        a=turn+i*1.2566+.10*q.normal();bend=.35*q.normal();c=np.array((x,z));n=26
        for j in range(n+1):
            t=j/n;r=R*(.225*(1-t)**.75+.050);P.append((*c,r,t,a));a+=bend/n*(1+t);c=c+R/n*np.array((math.cos(a),math.sin(a)))
    bm=bmesh.new()
    for px,pz,r,t,a in P:
        s=bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1)['verts'];y=ground(px,pz)+r*.16
        for v in s:v.co=V(px,y,pz)+Vector((v.co.x*r,v.co.y*r,v.co.z*r*.72))
    me=bpy.data.meshes.new('star');bm.to_mesh(me);bm.free();o=add(me);bpy.context.view_layer.objects.active=o
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.0045;m=o.modifiers.new('s','SMOOTH');m.iterations=9;m.factor=.5;dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me;me.shade_smooth()
    m,T,L,B=nodes('star');C=T.new('ShaderNodeTexCoord');n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=14;n.inputs['Detail'].default_value=7;L.new(C.outputs['Object'],n.inputs['Vector']);R_=T.new('ShaderNodeValToRGB');e=R_.color_ramp.elements;e[0].position=.34;e[0].color=lin('#b8431a');e[1].position=.68;e[1].color=lin('#ef8a3c');L.new(n.outputs[0],R_.inputs[0]);w=T.new('ShaderNodeTexVoronoi');w.inputs['Scale'].default_value=95;L.new(C.outputs['Object'],w.inputs['Vector']);r=T.new('ShaderNodeMapRange');r.inputs[1].default_value=.18;r.inputs[2].default_value=.42;r.inputs[3].default_value=1;r.inputs[4].default_value=0;L.new(w.outputs['Distance'],r.inputs[0])
    K=T.new('ShaderNodeMix');K.data_type='RGBA';f=T.new('ShaderNodeMath');f.operation='MULTIPLY';f.inputs[1].default_value=.55;L.new(r.outputs[0],f.inputs[0]);L.new(f.outputs[0],K.inputs[0]);L.new(R_.outputs[0],K.inputs[6]);K.inputs[7].default_value=lin('#ffc98a');L.new(K.outputs[2],B.inputs['Base Color']);b=T.new('ShaderNodeBump');b.inputs['Strength'].default_value=.8;b.inputs['Distance'].default_value=.004;L.new(r.outputs[0],b.inputs['Height']);L.new(b.outputs[0],B.inputs['Normal']);B.inputs['Roughness'].default_value=.6;B.inputs['Subsurface Weight'].default_value=.15;B.inputs['Subsurface Radius'].default_value=(.02,.006,.003);me.materials.append(m)
    # the row of knobs along every arm
    D=plain('knob','#ffd9a0')
    for px,pz,r,t,a in P:
        for s in(-.42,0,.42):
            if q.random()<(.62 if s==0 else .4) and t<.96:
                u,v=px-s*r*math.sin(a),pz+s*r*math.cos(a);h,p,nn,_=o.ray_cast(V(u,2,v),Vector((0,0,-1)))
                if h:bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.0052*(1.25-.6*t));k=bpy.data.meshes.new('k');bm.to_mesh(k);bm.free();k.shade_smooth();w_=add(k,D);w_.location=p
    return o
def plain(n,c,rough=.6):m,T,L,P=nodes(n);P.inputs['Base Color'].default_value=lin(c);P.inputs['Roughness'].default_value=rough;return m
def scallop(x,z,R,turn,lean,sink,col):
    n,k=241,90;A,F,C=[],[],[];ribs=17
    for i in range(k+1):
        v=i/k
        for j in range(n):
            u=j/(n-1)*2-1;a=u*1.08;edge=1-.05*abs(u)**3+.012*math.cos(u*ribs*math.pi);r=R*v*edge;rib=(.5+.5*math.cos(u*ribs*math.pi))**.8;dome=.36*R*math.sin(min(1,v)*2.25)*(1-abs(u)**2.6)**.5*(.55+.45*math.cos(a*.9));A.append((r*math.sin(a),-dome-.026*R*rib*v**.8*(1-abs(u)**6),r*math.cos(a)));g=(.5+.5*math.sin(v*31+1.5*math.sin(v*9)))**2;C.append((v,g,rib))
    for i in range(k):
        for j in range(n-1):F.append((i*n+j,i*n+j+1,(i+1)*n+j+1,(i+1)*n+j))
    b=len(A);A+=[(-.30*R,-.02*R,-.02*R),(.30*R,-.02*R,-.02*R),(.25*R,-.05*R,.19*R),(-.25*R,-.05*R,.19*R)];C+=[(.1,0,.5)]*4;F.append((b,b+1,b+2,b+3))
    me=bpy.data.meshes.new('scallop');me.from_pydata(A,[],F);me.shade_smooth();c=me.color_attributes.new('c','FLOAT_COLOR','POINT');lo,mid,hi=(np.array(lin(h)) for h in col)
    c.data.foreach_set('color',np.array([(lo*(1-v)+mid*v)*(1-.55*g*v)+hi*.55*g*v+.10*(r-.5) for v,g,r in C],'f').clip(0,1).ravel());m,T,L,B=nodes('scallop');a=T.new('ShaderNodeAttribute');a.attribute_name='c';L.new(a.outputs[0],B.inputs['Base Color']);B.inputs['Roughness'].default_value=.38;o=add(me,m);s=o.modifiers.new('s','SOLIDIFY');s.thickness=.025*R;o.rotation_euler=(lean,0,turn);o.location=V(x,ground(x,z)-sink*R,z);return o
Z=-2.36;box=(-1.9,1.9,-.06,.92);DRY=(.62,2.3,.16,'#d6bd98')
sandy(scan('dry_branches_medium_01',2,-.78,-2.96,1.30,.4,.02,.10,.004,DRY),-.01,.035,.06)
sandy(scan('dry_branches_medium_01',0,-.62,-3.10,1.25,.9,-.16,-.16,.085,DRY),-.01,.03,.04)
sandy(scan('lambis_shell',0,1.00,-3.08,.44,.75,-.02,.22,.026,(1.1,1.1,0,'#ffffff')),-.01,.022,.03)
sandy(starfish(.77,-2.56,.165,.25),-.012,.006,.02)
sandy(scallop(-.27,-2.72,.14,.25,-.62,.20,('#eebfa6','#d9705f','#ffe6d2')),-.01,.022,.02)
ground.mesh();sun(sc,(-.72,.52,-.05),4.0,'#ffe3b4',.03);sun(sc,(.3,.8,.7),.7,'#ffeacb',1.4);sky(sc,'#c98f4c','#b9d8f5',.75)
shoot(sc,S+'beach-front.png',*box,Z,WIDE,N)
