"""The ball goes into the sea of High Tide and is thrown out again: real water, worked out in Blender.
python splash.py bake <cells> | python splash.py draw <cells> <samples> <frames…>"""
import sys,os,math,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy,fluidfix
from vista import *
K=4.0            # everything is this much larger than in the game
FPS,LAST=60,72;OUT=S+'splash%s/'%sys.argv[2];os.makedirs(OUT,exist_ok=True)
# how high the middle of the ball is over the water, every 1/20 s after it has touched it (measured in the game)
WAY=[.22,-.18,-.24,-.01,.34,.64,.88,1.06,1.18,1.24,1.24,1.18,1.06,.88,.66,.62,.60]
def way(t):i=min(t*20,len(WAY)-1.001);a=int(i);return WAY[a]+(WAY[a+1]-WAY[a])*(i-a)
def cube(name,lo,hi):
    lo,hi=[Vector(v)*K for v in(lo,hi)];bpy.ops.mesh.primitive_cube_add(size=1,location=(lo+hi)/2);o=bpy.context.object;o.name=name;o.scale=hi-lo;bpy.ops.object.transform_apply(location=False,scale=True);return o
def bake(cells):
    sc=new();sc.frame_start,sc.frame_end,sc.render.fps=1,LAST,FPS;sc.gravity=(0,0,-13*K)
    d=cube('domain',(-1.1,-1.1,-.50),(1.1,1.1,.95));m=d.modifiers.new('f','FLUID');m.fluid_type='DOMAIN';f=m.domain_settings;f.domain_type='LIQUID';f.resolution_max=cells;f.cache_directory=OUT+'cache';f.cache_type='ALL';f.cache_frame_start,f.cache_frame_end=1,LAST
    f.use_mesh=True;f.mesh_scale=2;f.mesh_particle_radius=1.6;f.use_adaptive_timesteps=True;f.timesteps_max=8;f.cfl_condition=3;f.flip_ratio=.96;f.particle_number=2;f.use_fractions=True
    w=cube('water',(-1.1,-1.1,-.50),(1.1,1.1,0));m=w.modifiers.new('f','FLUID');m.fluid_type='FLOW';m.flow_settings.flow_type='LIQUID';m.flow_settings.flow_behavior='GEOMETRY'
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.22*K,segments=40,ring_count=20);b=bpy.context.object;m=b.modifiers.new('f','FLUID');m.fluid_type='EFFECTOR';m.effector_settings.effector_type='COLLISION'
    for i in range(1,LAST+1):t=(i-4)/FPS;b.location=(0,0,(way(t) if t>=0 else .22-t*8)*K);b.keyframe_insert('location',frame=i)
    bpy.context.view_layer.objects.active=d;d.select_set(True);bpy.ops.wm.save_as_mainfile(filepath=OUT+'s.blend')
    r=bpy.ops.fluid.bake_all();print('baked',r,flush=True);bpy.ops.wm.save_as_mainfile(filepath=OUT+'s.blend')
def draw(samples,frames):
    bpy.ops.wm.open_mainfile(filepath=OUT+'s.blend');sc=bpy.context.scene;sc.render.engine='CYCLES';sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.cycles.use_denoising=True;sc.cycles.samples=samples;sc.cycles.max_bounces=10;sc.cycles.transparent_max_bounces=16
    for o in sc.objects:
        if o.name!='domain':o.hide_render=True
    d=sc.objects['domain'];m=bpy.data.materials.new('sea');m.use_nodes=True;T,L,P=m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
    # clear water: you look through it where it faces you, and its edges and the light on it are bright. What lies level with the sea is left to the sea of the game
    N=lambda k,**v:(lambda n:([setattr(n,a,b) for a,b in v.items()],n)[1])(T.new('ShaderNode'+k))
    body=N('Emission');body.inputs[0].default_value=lin('#0f9fd2');see=N('BsdfTransparent');w=N('LayerWeight');w.inputs[0].default_value=.42
    r0=N('ValToRGB');q=r0.color_ramp;q.elements[0].position=.05;q.elements[0].color=(.26,)*3+(1,);q.elements[1].position=.75;q.elements[1].color=(.85,)*3+(1,);L.new(w.outputs['Facing'],r0.inputs[0])
    tint=N('ValToRGB');q=tint.color_ramp;q.elements[0].position=.15;q.elements[0].color=lin('#0a86c4');q.elements[1].position=.9;q.elements[1].color=lin('#d8f7ff');e1=q.elements.new(.55);e1.color=lin('#3cc0e6');L.new(w.outputs['Facing'],tint.inputs[0]);L.new(tint.outputs[0],body.inputs[0])
    thick=N('MixShader');L.new(r0.outputs[0],thick.inputs[0]);L.new(see.outputs[0],thick.inputs[1]);L.new(body.outputs[0],thick.inputs[2])
    shine=N('BsdfGlossy');shine.inputs['Roughness'].default_value=.06;fr=N('Fresnel');fr.inputs[0].default_value=1.45;P=N('MixShader');L.new(fr.outputs[0],P.inputs[0]);L.new(thick.outputs[0],P.inputs[1]);L.new(shine.outputs[0],P.inputs[2])
    G=T.new('ShaderNodeNewGeometry');X=T.new('ShaderNodeSeparateXYZ');L.new(G.outputs['Position'],X.inputs[0]);h=T.new('ShaderNodeMapRange');h.interpolation_type='SMOOTHSTEP';h.inputs[1].default_value=.02*K;h.inputs[2].default_value=.10*K;L.new(X.outputs[2],h.inputs[0])
    M=T.new('ShaderNodeMixShader');Z=T.new('ShaderNodeBsdfTransparent');O=T['Material Output'];r=T.new('ShaderNodeVectorMath');r.operation='LENGTH';y=T.new('ShaderNodeVectorMath');y.operation='MULTIPLY';y.inputs[1].default_value=(1,1,0);L.new(G.outputs['Position'],y.inputs[0]);L.new(y.outputs[0],r.inputs[0]);e=T.new('ShaderNodeMapRange');e.interpolation_type='SMOOTHSTEP';e.inputs[1].default_value=1.02*K;e.inputs[2].default_value=.82*K;L.new(r.outputs['Value'],e.inputs[0]);u=T.new('ShaderNodeMath');u.operation='MULTIPLY';L.new(h.outputs[0],u.inputs[0]);L.new(e.outputs[0],u.inputs[1]);L.new(u.outputs[0],M.inputs[0]);L.new(Z.outputs[0],M.inputs[1]);L.new(P.outputs[0],M.inputs[2]);L.new(M.outputs[0],O.inputs[0]);d.data.materials.clear();d.data.materials.append(m)
    b=d.modifiers.new('s','SMOOTH');b.factor=.5;b.iterations=2
    sky(sc,'#0a86c0','#f4fcff',1.15);sun(sc,(-.35,.8,.45),3.5,'#ffffff',.25);sun(sc,(.5,.45,-.7),2.0,'#dff6ff',.3)
    # seen from a little above, as on the screen
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;c.type='ORTHO';c.ortho_scale=1.9*K;a=math.radians(17);o.location=Vector((0,-6*math.cos(a),6*math.sin(a)+.40))*K;o.rotation_euler=(math.pi/2-a,0,0);c.clip_end=100
    sc.render.resolution_x,sc.render.resolution_y=480,328;sc.render.image_settings.color_mode='RGBA'
    for f in frames:sc.frame_set(f);sc.render.filepath=OUT+'f%02d.png'%f;bpy.ops.render.render(write_still=True)
if sys.argv[1]=='bake':bake(int(sys.argv[2]))
else:draw(int(sys.argv[3]),[int(v) for v in sys.argv[4:]])
os._exit(0)      # the solver falls over when it is tidied up
