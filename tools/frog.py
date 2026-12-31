"""A wind-up tin frog. Axes here: x to its left (viewer's right), y back, z up; it looks towards -y.
pip install bpy, then: python tools/frog.py look (two pictures) or python tools/frog.py bake (frog.bin and its paint)."""
import bpy,os,sys,math,numpy as np
from mathutils import Vector,Matrix
S=os.path.dirname(os.path.abspath(__file__))+'/';MODE=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
def active(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
def apply(o):
    active(o);bpy.ops.object.convert(target='MESH');return bpy.context.object
def smooth(o,a=40):
    active(o);bpy.ops.object.shade_auto_smooth(angle=math.radians(a));return apply(o)
def move(o,loc=(0,0,0),rot=(0,0,0)):
    o.location=loc;o.rotation_euler=[math.radians(r) for r in rot];active(o);bpy.ops.object.transform_apply();return o
# --- the shell: blown up from soft balls, then smoothed like pressed tin
mb=bpy.data.metaballs.new('m');mb.resolution=.03;mb.threshold=.35;mo=bpy.data.objects.new('m',mb);col.objects.link(mo)
def ball(x,y,z,rx,ry,rz,r=1,st=2):
    e=mb.elements.new();e.type='ELLIPSOID';e.co=(x,y,z);e.size_x,e.size_y,e.size_z=rx,ry,rz;e.radius=r;e.stiffness=st
ball(0,.22,.02,.70,.86,.50);ball(0,-.40,.20,.66,.56,.42)
for sx in(-1,1):ball(sx*.29,-.36,.50,.24,.25,.23,1,3)
bpy.context.view_layer.update();body=apply(mo);body.name='body'
active(body);d=body.modifiers.new('r','REMESH');d.mode='VOXEL';d.voxel_size=.02;d=body.modifiers.new('s','SMOOTH');d.iterations=10;d.factor=.6;d=body.modifiers.new('d','DECIMATE');d.ratio=.30;body=apply(body)
co=np.array([v.co for v in body.data.vertices]);print('body',co.min(0).round(2),co.max(0).round(2),len(co))
Z0=.03
def ringpts(z,off):
    "the outline of the shell at a height"
    from mathutils.bvhtree import BVHTree
    t=BVHTree.FromObject(body,bpy.context.evaluated_depsgraph_get());out=[]
    for i in range(96):
        a=i/96*2*math.pi;d=Vector((math.cos(a),math.sin(a),0));c=Vector((0,.05,z));h=t.ray_cast(c+d*3,-d)[0];out.append(h+d*off)
    return out
def tube(pts,r,closed=False,name='t',flat=1,res=3,cyc_res=8):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res;p=c.splines.new('NURBS' if not closed else 'POLY');p.points.add(len(pts)-1)
    for q,v in zip(p.points,pts):q.co=(*v,1)
    p.use_cyclic_u=closed
    if not closed:p.use_endpoint_u=True;p.order_u=3;c.resolution_u=cyc_res
    o=bpy.data.objects.new(name,c);col.objects.link(o);o=apply(o);return o
seam=tube(ringpts(Z0,.004),.017,True,'seam')
for v in seam.data.vertices:v.co.z=Z0+(v.co.z-Z0)*.75
# --- flat pressed legs: an outline, thickened, with round edges
def plate(pts,thick,bev,name):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=thick/2-bev;c.bevel_depth=bev;c.bevel_resolution=2;p=c.splines.new('BEZIER');p.bezier_points.add(len(pts)-1)
    for q,v in zip(p.bezier_points,pts):q.co=(v[0],v[1],0);q.handle_left_type=q.handle_right_type='AUTO'
    p.use_cyclic_u=True;c.resolution_u=6;o=bpy.data.objects.new(name,c);col.objects.link(o);return apply(o)
def cyl(r,h,loc,rot,name,bev=.012,n=24):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=n,location=loc,rotation=[math.radians(q) for q in rot]);o=bpy.context.object;o.name=name;d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=3;d.limit_method='ANGLE';return apply(o)
def join(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.join();o=bpy.context.object;o.name=name;return o
FL=-.44;HIND,FRONT=.487,.388  # how far out the legs stand: right beside the shell
parts={}
# hind leg, seen from the side: (along y, up z). Thigh from the hip up to the knee and down to a long foot.
hind=[(.24,.02),(.40,.22),(.64,.27),(.80,.12),(.82,-.08),(.76,-.24),(.79,-.36),(.76,-.44),(.40,-.44),(-.02,-.44),(.02,-.385),(.36,-.375),(.58,-.345),(.62,-.27),(.52,-.19),(.38,-.17),(.26,-.12)]
front=[(-.42,.05),(-.30,.05),(-.26,-.06),(-.32,-.22),(-.36,-.36),(-.36,-.44),(-.62,-.44),(-.64,-.395),(-.50,-.37),(-.47,-.26),(-.47,-.08)]
for sx,n in((1,'L'),(-1,'R')):
    for nm,pts,x,pv in(('hind',hind,HIND,(.46,.03)),('front',front,FRONT,(-.36,-.02))):
        o=plate(pts,.05,.018,nm+n);co=[v.co.copy() for v in o.data.vertices]
        for v,c in zip(o.data.vertices,co):
            y,z,t=c;out=0
            foot=max(0,min(1,(-.30-z)/.09))  # the foot is bent outwards to stand on
            X=x+t+out; 
            if nm=='hind':X-=.42*max(0,y-.50)**1.3  # it follows the shell, which gets narrower
            v.co=(sx*X,y,z)
        if sx<0:o.data.flip_normals()
        # toes lie flat on the table
        tp=plate([(0,0),(.05,.10),(.14,.13),(.13,.05),(.24,.045),(.25,0),(.24,-.045),(.13,-.05),(.14,-.13),(.05,-.10)],.032,.012,'toe');y0=-.06 if nm=='hind' else -.60
        move(tp,(0,0,0),(0,0,-90));tp.scale=(1.05,1.05,1);move(tp,(sx*(x+.0),y0+.10,FL+.016),(0,0,sx*10))
        r=cyl(.052,.05,(sx*(x+.03),pv[0],pv[1]),(0,90,0),'rivet',.018);
        # the hip: a cone from inside the shell to the leg. It turns with the leg, round its own middle, so it never comes loose
        a,b=(.29,.165) if nm=='hind' else (.20,.135);bpy.ops.mesh.primitive_cone_add(radius1=b,radius2=.088,depth=x-a,vertices=32,location=(sx*(a+x)/2,pv[0],pv[1]),rotation=(0,math.radians(90*sx),0));hip=bpy.context.object;d=hip.modifiers.new('b','BEVEL');d.width=.014;d.segments=3;d.limit_method='ANGLE';hip=apply(hip)
        for q in(o,tp,r,hip):  # every face looks outwards
            import bmesh;m_=bmesh.new();m_.from_mesh(q.data);bmesh.ops.remove_doubles(m_,verts=m_.verts,dist=.0008);bmesh.ops.recalc_face_normals(m_,faces=m_.faces)
            if m_.calc_volume(signed=True)<0:bmesh.ops.reverse_faces(m_,faces=m_.faces)
            print('volume',nm+n,q.name,round(m_.calc_volume(signed=True),4));m_.to_mesh(q.data);m_.free()
        o=smooth(join([o,tp,r,hip],nm+n));parts[nm+n]=(o,(sx*x,pv[0],pv[1]))
# --- the key on its left side
kx,ky,kz=.70,.10,.10
shaft=cyl(.032,.52,(.67,ky,kz),(0,90,0),'shaft',.008,16);coll=cyl(.05,.07,(.88,ky,kz),(0,90,0),'coll',.012,20)
def loop(sg):
    pts=[]
    for i in range(28):
        a=i/28*2*math.pi;r=.135;pts.append((1.0+.0*math.cos(a),ky+sg*(.135+.135*math.cos(a)),kz+.115*math.sin(a)*(1+.15*sg*math.cos(a))))
    o=tube(pts,.030,True,'loop',res=3)
    for v in o.data.vertices:v.co.x=1.0+(v.co.x-1.0)*.75
    return o
web=cyl(.045,.13,(.95,ky,kz),(0,90,0),'web',.012,16)
key=smooth(join([shaft,coll,loop(1),loop(-1),web],'key'),50);parts['key']=(key,(0,ky,kz))
# --- eyes: domes set into the bumps
eyes=[]
for sx in(-1,1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=.155,location=(sx*.315,-.44,.545));e=bpy.context.object;e.name='eye';eyes.append(e)
body=smooth(join([body,seam]+eyes,'body'),45);parts['body']=(body,(0,0,0))
# --- paint. Which part a face belongs to is written down first: the look is made of it.
names=['body','hindL','hindR','frontL','frontR','key']
for i,n in enumerate(names):
    o=parts[n][0];a=o.data.attributes.new('part','INT','FACE');a.data.foreach_set('value',[i]*len(o.data.polygons));o.data.materials.clear()
whole=join([parts[n][0] for n in names],'frog');print('faces',len(whole.data.polygons),'verts',len(whole.data.vertices))
active(whole);bpy.ops.object.modifier_add(type='TRIANGULATE');whole=apply(whole)
active(whole);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(62),island_margin=.004);bpy.ops.object.mode_set(mode='OBJECT')
m=bpy.data.materials.new('tin');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;N.clear();whole.data.materials.append(m)
out=N.new('ShaderNodeOutputMaterial');B=N.new('ShaderNodeBsdfPrincipled');L.new(B.outputs[0],out.inputs[0])
geo=N.new('ShaderNodeNewGeometry');sep=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Position'],sep.inputs[0]);X,Y,Z=sep.outputs
def M(op,a,b=None,c=None,clamp=False):
    n=N.new('ShaderNodeMath');n.operation=op;n.use_clamp=clamp
    for i,v in enumerate((a,b,c)):
        if v is None:continue
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:L.new(v,n.inputs[i])
    return n.outputs[0]
def step(v,a,b):  # 0 below a, 1 above b
    n=N.new('ShaderNodeMapRange');n.interpolation_type='SMOOTHSTEP'
    lo,hi,t0,t1=(a,b,0,1) if a<b else (b,a,1,0)
    n.inputs['From Min'].default_value=lo;n.inputs['From Max'].default_value=hi;n.inputs['To Min'].default_value=t0;n.inputs['To Max'].default_value=t1;L.new(v,n.inputs['Value']);return n.outputs[0]
def rgb(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple((c/12.92 if c<.04045 else((c+.055)/1.055)**2.4) for c in v)+(1,)
def mix(a,b,f):
    n=N.new('ShaderNodeMix');n.data_type='RGBA'
    for i,v in((6,a),(7,b)):
        if isinstance(v,str):n.inputs[i].default_value=rgb(v)
        else:L.new(v,n.inputs[i])
    L.new(f,n.inputs[0]);return n.outputs[2]
def near(p,r0,r1):
    n=N.new('ShaderNodeVectorMath');n.operation='DISTANCE';L.new(geo.outputs['Position'],n.inputs[0]);n.inputs[1].default_value=p;return step(n.outputs['Value'],r0,r1)
def noise(scale,detail=4,rough=.6):
    n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail;n.inputs['Roughness'].default_value=rough;L.new(geo.outputs['Position'],n.inputs['Vector']);return n.outputs[0]
pt=N.new('ShaderNodeAttribute');pt.attribute_name='part';P_=pt.outputs['Fac'];iskey=M('GREATER_THAN',P_,4.5);isleg=M('MULTIPLY',M('GREATER_THAN',P_,.5),M('LESS_THAN',P_,4.5));isbody=M('LESS_THAN',P_,.5)
c=mix('#2a9c3c','#5cc94a',step(Z,.12,.62))                      # sprayed: darker towards the seam
c=mix(c,'#f4c63a',step(M('ADD',Z,M('MULTIPLY',noise(2),.0)),Z0+.004,Z0-.004)) # the lower half is yellow
xy=N.new('ShaderNodeCombineXYZ');L.new(X,xy.inputs[0]);L.new(Y,xy.inputs[1]);top_=step(Z,.16,.17)
def spot(p,r0,r1):
    n=N.new('ShaderNodeVectorMath');n.operation='DISTANCE';L.new(xy.outputs[0],n.inputs[0]);n.inputs[1].default_value=(p[0],p[1],0);return M('MULTIPLY',step(n.outputs['Value'],r0,r1),top_)
bf=step(M('ADD',Y,M('MULTIPLY',M('ABSOLUTE',X),M('ABSOLUTE',X))),-.60,-.80)
for p,r in(((.22,.10,.50),.125),((-.20,.16,.52),.135),((.03,.42,.50),.13),((.36,.42,.36),.115),((-.36,.46,.36),.12),((-.02,-.12,.60),.095),((.42,.02,.30),.10),((-.44,.10,.30),.10),((.18,.72,.36),.10),((-.17,.76,.34),.105)):
    r*=.82;c=mix(c,'#f3d23c',spot(p,r+.003,r-.003));c=mix(c,'#0d4a1e',spot(p,r-.019,r-.025))
# the smile, a red line round the front
smile=M('ABSOLUTE',M('SUBTRACT',Z,M('ADD',M('MULTIPLY',M('MULTIPLY',X,X),.42),.155)));front_=step(Y,-.36,-.42)
c=mix(c,'#b3141c',M('MULTIPLY',step(smile,.024,.016),front_));
for sx in(-1,1):
    c=mix(c,'#e2574c',M('MULTIPLY',near((sx*.47,-.66,.23),.09,.03),.8))
    c=mix(c,'#0c3316',near((sx*.055,-.90,.335),.024,.017))
    e=(sx*.315,-.44,.545);c=mix(c,'#fbf6e6',near(e,.1585,.1555));f=Vector((sx*.30,-1,.12)).normalized();q=Vector(e)+f*.155
    white=near(e,.1585,.1555);c=mix(c,'#d79a12',M('MULTIPLY',white,near(q,.108,.102)));c=mix(c,'#080808',M('MULTIPLY',white,near(q,.076,.070)));c=mix(c,'#fbf6e6',M('MULTIPLY',white,near(q+Vector((.032,-.02,.045)),.022,.017)))
leg=mix('#2a9a38','#3fae3e',step(Z,-.4,.2));leg=mix(leg,'#f3d23c',step(Z,FL+.045,FL+.038))
c=mix(c,leg,isleg);tin='#c9c6be'
riv=[near((sx*(x+.03),y,z),.0600,.0570) for sx in(-1,1) for x,y,z in((HIND,.46,.03),(FRONT,-.36,-.02))];rv=riv[0]
for r in riv[1:]:rv=M('MAXIMUM',rv,r)
# worn on the edges and scratched: the bare tin comes through
bw=N.new('ShaderNodeBevel');bw.inputs['Radius'].default_value=.022;bw.samples=8;dt=N.new('ShaderNodeVectorMath');dt.operation='DOT_PRODUCT';L.new(bw.outputs[0],dt.inputs[0]);L.new(geo.outputs['True Normal'],dt.inputs[1]);edge=step(dt.outputs['Value'],.985,.90)
wear=M('MULTIPLY',edge,step(noise(9,6,.7),.50,.60));mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(3,26,20);mp.inputs['Rotation'].default_value=(.3,.5,.9);L.new(geo.outputs['Position'],mp.inputs[0]);sn=N.new('ShaderNodeTexNoise');sn.inputs['Scale'].default_value=2.4;sn.inputs['Detail'].default_value=2;L.new(mp.outputs[0],sn.inputs['Vector'])
scr=M('MULTIPLY',step(sn.outputs[0],.675,.69),step(noise(3.2),.48,.56));chip=M('MULTIPLY',step(noise(24,3),.68,.70),step(noise(2.1),.5,.6))
seamed=M('MULTIPLY',isbody,M('MULTIPLY',step(M('ABSOLUTE',M('SUBTRACT',Z,Z0)),.0135,.0125),1))
bare=M('MAXIMUM',M('MAXIMUM',M('MAXIMUM',wear,scr),chip),M('MAXIMUM',M('MAXIMUM',iskey,rv),seamed))
c=mix(c,mix('#a9a59b','#d9d6cd',noise(14)),bare)
ao=N.new('ShaderNodeAmbientOcclusion');ao.samples=24;ao.inputs['Distance'].default_value=.45;aof=M('POWER',ao.outputs['AO'],.9)
dirt=M('MULTIPLY',step(ao.outputs['AO'],.62,.25),.55);c=mix(c,'#33291a',dirt)
rough=M('ADD',M('ADD',M('MULTIPLY',noise(7,5),.16),.13),M('ADD',M('MULTIPLY',bare,.14),M('MULTIPLY',dirt,.5)),clamp=True)
L.new(c,B.inputs['Base Color']);L.new(rough,B.inputs['Roughness']);L.new(bare,B.inputs['Metallic']);B.inputs['Coat Weight'].default_value=.6;B.inputs['Coat Roughness'].default_value=.06
s.render.engine='CYCLES'
if MODE=='look':
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.30,.12,.75,1);w.node_tree.nodes['Background'].inputs[1].default_value=.5
    def area(loc,sz,e,cc):
        l=bpy.data.lights.new('a','AREA');l.size=sz;l.energy=e;l.color=cc;a=bpy.data.objects.new('a',l);a.location=loc;col.objects.link(a);a.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-2.6,-3,3.6),1.6,190,(1,.96,.9));area((3,-1.5,1.5),1,40,(.8,.85,1));area((1.5,3,2.5),1.5,90,(.7,.75,1))
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,FL));g=bpy.context.object;gm=bpy.data.materials.new('g');gm.use_nodes=True;gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.22,.06,.62,1);g.data.materials.append(gm)
    cam=bpy.data.cameras.new('c');cam.lens=60;co=bpy.data.objects.new('c',cam);col.objects.link(co);s.camera=co;s.cycles.samples=40;s.cycles.use_denoising=True;s.view_settings.view_transform='Standard';s.render.resolution_x=560;s.render.resolution_y=480
    for i,l in enumerate([(2.6,-4.3,1.7),(-3.6,-2.6,1.6),(.7,4.9,.75),(-3.2,3.6,1.6)]):
        co.location=l;co.rotation_euler=(Vector((0,0,.03))-co.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=S+f'frog{i}.png';bpy.ops.render.render(write_still=True)
else:
    R=1024;s.cycles.samples=12
    def bake(name,sock,color):
        im=bpy.data.images.new(name,R,R);im.colorspace_settings.name='sRGB' if color else 'Non-Color';t=N.new('ShaderNodeTexImage');t.image=im;N.active=t;t.select=True
        E=N.new('ShaderNodeEmission');L.new(sock,E.inputs[0]);L.new(E.outputs[0],out.inputs[0]);bpy.ops.object.bake(type='EMIT',margin=6);im.filepath_raw=S+name+'.png';im.file_format='PNG';im.save()
    active(whole);dark=N.new('ShaderNodeMix');dark.data_type='RGBA';dark.blend_type='MULTIPLY';dark.inputs[0].default_value=.75;L.new(c,dark.inputs[6]);cc=N.new('ShaderNodeCombineColor');[L.new(aof,cc.inputs[i]) for i in range(3)];L.new(cc.outputs[0],dark.inputs[7]);bake('frog-c',dark.outputs[2],True)
    orm=N.new('ShaderNodeCombineColor');L.new(aof,orm.inputs[0]);L.new(rough,orm.inputs[1]);L.new(bare,orm.inputs[2]);bake('frog-m',orm.outputs[0],False)
    me=whole.data;me.calc_loop_triangles();uv=me.uv_layers.active.data;pa=me.attributes['part'].data;cn=me.corner_normals;blob=[];head=[]
    for i,n in enumerate(names):
        pv=Vector(parts[n][1]);seen={};V=[];I=[]
        for t in me.loop_triangles:
            if pa[t.polygon_index].value!=i:continue
            for l,vi in zip(t.loops,t.vertices):
                p=me.vertices[vi].co-pv;q=cn[l].vector;u=uv[l].uv;k=(vi,round(q.x,2),round(q.y,2),round(q.z,2),round(u.x,4),round(u.y,4))
                if k not in seen:seen[k]=len(V);V.append((p.x,p.z,-p.y,q.x,q.z,-q.y,u.x,u.y))
                I.append(seen[k])
        head+=[len(V),len(I),pv.x,pv.z,-pv.y];blob.append((np.array(V,'<f4'),np.array(I,'<u2')));print(n,len(V),len(I)//3)
    with open(S+'frog.bin','wb') as f:
        f.write(np.array(head,'<f4').tobytes())
        for v,i in blob:f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())  # whole numbers are half as big
        for v,i in blob:f.write(i.tobytes())
