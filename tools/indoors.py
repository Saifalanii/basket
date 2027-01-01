"""Rooms around the case, photographed in Blender from where the game's camera is. The whole view is one picture, so that
everything in it stands on its own floor. Game axes: x right, y up, z towards the viewer."""
import bpy,math,os,time,numpy as np
from mathutils import Vector
S=os.path.dirname(os.path.abspath(__file__))+'/'
FL=-2.178;P=lambda x,y,z:(x,-z,y)
lin=lambda h:tuple((lambda c:c/12.92 if c<.04045 else((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
def new():
    bpy.ops.wm.read_factory_settings(use_empty=True);return bpy.context.scene
def active(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
def mesh(o):active(o);bpy.ops.object.convert(target='MESH');return bpy.context.object
def paint(name,c,rough=.5,metal=0,coat=0,wear=0,grain=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];b.inputs['Base Color'].default_value=lin(c);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08
    if wear or grain:
        t=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=3.2;n.inputs['Detail'].default_value=8;L.new(t.outputs['Object'],n.inputs['Vector'])
        r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;r.inputs[3].default_value=max(0,rough-.15);r.inputs[4].default_value=rough+.2;L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Roughness'])
        if wear:
            k=N.new('ShaderNodeMix');k.data_type='RGBA';k.inputs[6].default_value=tuple(q*(1-wear) for q in lin(c)[:3])+(1,);k.inputs[7].default_value=lin(c);L.new(r.outputs[0],k.inputs[0]);r2=N.new('ShaderNodeMapRange');r2.inputs[1].default_value=.32;r2.inputs[2].default_value=.62;L.new(n.outputs[0],r2.inputs[0]);L.new(r2.outputs[0],k.inputs[0]);L.new(k.outputs[2],b.inputs['Base Color'])
        if grain:
            g=N.new('ShaderNodeTexNoise');g.inputs['Scale'].default_value=90;g.inputs['Detail'].default_value=4;L.new(t.outputs['Object'],g.inputs['Vector']);u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=grain;u.inputs['Distance'].default_value=.01;L.new(g.outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    return m
def photo(name,folder,size,axes,tint=(1,1,1),rough=(.3,.9),bump=1,turn=0,gamma=1):
    "a photographed surface, laid along two of Blender's axes, `size` across"
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];t=N.new('ShaderNodeTexCoord');s=N.new('ShaderNodeSeparateXYZ');c=N.new('ShaderNodeCombineXYZ');L.new(t.outputs['Object'],s.inputs[0])
    for i,a in enumerate(axes):L.new(s.outputs['xyz'.index(a)],c.inputs[i])
    p=N.new('ShaderNodeMapping');p.inputs['Scale'].default_value=(1/size,1/size,1);p.inputs['Rotation'].default_value=(0,0,turn);L.new(c.outputs[0],p.inputs[0])
    def img(f,colour):
        i=N.new('ShaderNodeTexImage');i.image=bpy.data.images.load(folder+f);i.image.colorspace_settings.name='sRGB' if colour else 'Non-Color';L.new(p.outputs[0],i.inputs[0]);return i
    d=img('d.jpg',1);h=N.new('ShaderNodeMix');h.data_type='RGBA';h.blend_type='MULTIPLY';h.inputs[0].default_value=1;h.inputs[7].default_value=(*tint,1);g=N.new('ShaderNodeGamma');g.inputs[1].default_value=gamma;L.new(d.outputs[0],g.inputs[0]);L.new(g.outputs[0],h.inputs[6]);L.new(h.outputs[2],b.inputs['Base Color'])
    if os.path.exists(folder+'r.jpg'):
        r=img('r.jpg',0);k=N.new('ShaderNodeMapRange');k.inputs[3].default_value,k.inputs[4].default_value=rough;L.new(r.outputs[0],k.inputs[0]);L.new(k.outputs[0],b.inputs['Roughness'])
    q=N.new('ShaderNodeBump');q.inputs['Strength'].default_value=.45*bump;q.inputs['Distance'].default_value=.02;L.new(d.outputs[0],q.inputs['Height']);L.new(q.outputs[0],b.inputs['Normal']);return m
def box(x0,x1,y0,y1,z0,z1,m=None,bev=.02,seg=4,name='box'):
    a,c=P(x0,y0,z0),P(x1,y1,z1);bpy.ops.mesh.primitive_cube_add(size=1,location=[(p+q)/2 for p,q in zip(a,c)]);o=bpy.context.object;o.name=name;o.scale=[abs(p-q) for p,q in zip(a,c)];bpy.ops.object.transform_apply(location=True,scale=True)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=seg;o.data.shade_smooth();o=mesh(o)
    if m:o.data.materials.append(m)
    return o
def rod(a,b,r,m=None,n=24,bev=.0):
    a,b=Vector(P(*a)),Vector(P(*b));bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=(b-a).length,vertices=n,location=(a+b)/2);o=bpy.context.object;o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();bpy.ops.object.transform_apply(rotation=True,location=True)
    if bev:d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=4;d.limit_method='ANGLE';o.data.shade_smooth();o=mesh(o)
    o.data.shade_smooth();active(o);bpy.ops.object.shade_auto_smooth(angle=.7);o=mesh(o)
    if m:o.data.materials.append(m)
    return o
def ball(x,y,z,r,m=None,sx=1,sy=1,sz=1,n=48):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=n,ring_count=n//2,location=P(x,y,z));o=bpy.context.object;o.scale=(sx,sz,sy);bpy.ops.object.transform_apply(location=True,scale=True);o.data.shade_smooth()
    if m:o.data.materials.append(m)
    return o
def ring(x,y,z,R,r,m=None,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=72,minor_segments=28,location=P(x,y,z),rotation=rot);o=bpy.context.object;bpy.ops.object.transform_apply(location=True,rotation=True);o.data.shade_smooth()
    if m:o.data.materials.append(m)
    return o
def group(objs,at=(0,0,0),turn=0,size=1,name='g'):
    "puts what was built round the origin on the floor at a place; turn is seen from above, anticlockwise"
    e=bpy.data.objects.new(name,None);bpy.context.scene.collection.objects.link(e)
    for o in objs:o.parent=e
    e.location=P(at[0],FL+at[1],at[2]);e.rotation_euler=(0,0,turn);e.scale=(size,)*3;return e
def scan(folder,name,at,turn=0,size=1,tip=(0,0)):
    before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f'{folder}{name}/{name}.gltf');got=[o for o in bpy.data.objects if o not in before];tops=[o for o in got if not o.parent]
    e=group([],at,turn,size,name);e.rotation_euler=(tip[0],tip[1],turn)
    for o in tops:o.parent=e
    return e
def area(loc,to,w,h,power,colour,seen=False,spread=None):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=w;l.size_y=h;l.energy=power;l.color=lin(colour)[:3]
    if spread:l.spread=spread
    a=bpy.data.objects.new('a',l);a.location=P(*loc);a.rotation_euler=(Vector(P(*loc))-Vector(P(*to))).to_track_quat('Z','Y').to_euler();bpy.context.scene.collection.objects.link(a);a.visible_camera=seen;return a
def sun(way,power,colour,soft):
    l=bpy.data.lights.new('s','SUN');l.energy=power;l.color=lin(colour)[:3];l.angle=soft;o=bpy.data.objects.new('s',l);bpy.context.scene.collection.objects.link(o);o.rotation_euler=Vector(P(*way)).to_track_quat('Z','Y').to_euler();return o
def world(c,power):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=lin(c);b.inputs[1].default_value=power
def ghost(k=.16):
    "the case throws its shadow without being seen. Not any more: seen through the glass it was a black slab; soft.py lays a soft shadow there instead"
    return
    for(n,q,b)in(('case',k,(-1.04,1.04,FL+.05,2.17,.02,-2.16)),('base',.85,(-1.02,1.02,FL+.02,FL+.12,0,-2.14))):
        m=bpy.data.materials.new(n);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');a=N.new('ShaderNodeBsdfTransparent');d=N.new('ShaderNodeBsdfDiffuse');x=N.new('ShaderNodeMixShader');x.inputs[0].default_value=q;L.new(a.outputs[0],x.inputs[1]);L.new(d.outputs[0],x.inputs[2]);L.new(x.outputs[0],O.inputs[0]);o=box(*b,m,0);o.visible_camera=False
def shoot(out,scale,spp,focus=3.1,stop=1.2,bounces=7,look='AgX',exposure=0,contrast='AgX - Medium High Contrast',lift=0):
    "WIDE 5.2 by HIGH 12.3 at z = -6, as src/render/window.ts hangs it"
    s=bpy.context.scene;c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;o.location=P(0,1.8,6.785);o.rotation_euler=(math.pi/2,0,0)
    D=12.785;x0,x1,y0,y1=-2.6,2.6,-7.5+lift,4.8+lift;W,H=x1-x0,y1-y0;c.sensor_fit='VERTICAL';c.sensor_height=36;c.lens=36*D/H;c.shift_y=((y0+y1)/2-1.8)/H;c.dof.use_dof=True;c.dof.focus_distance=6.785+focus;c.dof.aperture_fstop=stop;c.clip_end=2000
    s.render.engine='CYCLES';y=s.cycles;y.samples=spp;y.use_denoising=True;y.max_bounces=bounces;y.transparent_max_bounces=12;y.caustics_refractive=y.caustics_reflective=False
    s.view_settings.view_transform=look;s.view_settings.look=contrast;s.view_settings.exposure=exposure;s.render.resolution_x=int(1040*scale);s.render.resolution_y=int(1040*scale*H/W);s.render.filepath=out;s.render.image_settings.file_format='PNG';t=time.time()
    if 'FLOOR' in os.environ:a,b=map(float,os.environ['FLOOR'].split());s.render.use_border=True;s.render.use_crop_to_border=False;s.render.border_min_x,s.render.border_max_x,s.render.border_min_y,s.render.border_max_y=0,1,1-b/2460,1-a/2460
    bpy.ops.render.render(write_still=True);print('SEC',round(time.time()-t))
