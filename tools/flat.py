"""A ball that loses its air, worked out as rubber cloth in Blender. Writes, for a grid of directions, where the skin of a ball of size 1 has gone. python tools/flat.py"""
import bpy,os,math,sys,numpy as np
from mathutils.bvhtree import BVHTree
from mathutils import Vector
S=os.path.dirname(os.path.abspath(__file__))+'/';KEYS=[1,8,14,20,27,35,46,64];W,H=64,33
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.frame_end=70;sc.render.fps=30
bpy.ops.mesh.primitive_plane_add(size=12,location=(0,0,-1.015));bpy.ops.object.modifier_add(type='COLLISION');g=bpy.context.object;g.collision.thickness_outer=.012;g.collision.cloth_friction=30
sc.gravity=(.8,-4.5,-9)   # its dent ends up towards the player
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=1);o=bpy.context.object;me=o.data;rest=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',rest);rest=rest.reshape(-1,3)
n=np.random.default_rng(4)
from mathutils import noise as mn
c=o.modifiers.new('c','CLOTH');s=c.settings;s.quality=14;s.mass=.5;s.air_damping=2
s.tension_stiffness=s.compression_stiffness=60;s.shear_stiffness=30;s.bending_stiffness=3.0;s.tension_damping=s.compression_damping=s.shear_damping=10;s.bending_damping=3
s.use_pressure=True;s.uniform_pressure_force=6;s.keyframe_insert('uniform_pressure_force',frame=1);s.uniform_pressure_force=-.9;s.keyframe_insert('uniform_pressure_force',frame=16);s.uniform_pressure_force=-2.3;s.keyframe_insert('uniform_pressure_force',frame=40)
k=c.collision_settings;k.distance_min=.012;k.use_self_collision=True;k.self_distance_min=.02;k.collision_quality=4
c.point_cache.frame_end=70
# rubber is never quite even: a soft push that differs from place to place
bpy.ops.object.effector_add(type='TURBULENCE',location=(.4,-.5,1.5));t=bpy.context.object.field;t.strength=6;t.size=.9;t.seed=5
t.keyframe_insert('strength',frame=18);t.strength=0;t.keyframe_insert('strength',frame=36)
faces=[tuple(p.vertices) for p in me.polygons];tree=BVHTree.FromPolygons([Vector(v) for v in rest],faces);from mathutils.geometry import barycentric_transform as bt
spots=[]
for i in range(H):
    a=i/(H-1)*math.pi
    for j in range(W):
        f=j/W*2*math.pi;d=Vector((-math.cos(f)*math.sin(a),-math.sin(f)*math.sin(a),math.cos(a)))   # as three.js lays out a ball, turned to z up
        _,_,ix,_=tree.ray_cast(Vector(),d);A,B,C=[Vector(rest[q]) for q in faces[ix]];nn=(B-A).cross(C-A);p=d*(A.dot(nn)/d.dot(nn));m=np.array([A,B,C]).T;spots.append((faces[ix],np.linalg.solve(m,np.array(p)),d))
dg=bpy.context.evaluated_depsgraph_get();out=[]
for f in range(1,KEYS[-1]+1):
    sc.frame_set(f)
    if f in KEYS:
        e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m=e.to_mesh();v=np.empty(len(m.vertices)*3);m.vertices.foreach_get('co',v);v=v.reshape(-1,3);N=np.empty(len(v)*3);m.vertices.foreach_get('normal',N);N=N.reshape(-1,3)
        P=np.array([w@v[list(t)] for t,w,_ in spots]);Q=np.array([w@N[list(t)] for t,w,_ in spots]);Q/=np.linalg.norm(Q,axis=1)[:,None]
        P[:,:2]-=(P[:,:2].max(0)+P[:,:2].min(0))/2   # it slides; here it stays where it is
        if f==1:P=np.array([d for *_,d in spots]);Q=P
        out.append((P,Q));print(f,'top %.2f low %.2f wide %.2f'%(v[:,2].max(),v[:,2].min(),np.abs(v[:,:2]).max()));e.to_mesh_clear()
        if len(sys.argv)>1 and f in(14,27,64):
            bpy.data.meshes.new_from_object(e).name=f'k{f}'
a=np.array([np.concatenate([P[:,[0,2,1]]*[1,1,-1],Q[:,[0,2,1]]*[1,1,-1]],1) for P,Q in out])   # key, spot, x y z + facing, y up
(np.clip(a/2,-1,1)*32767).round().astype('<i2').tofile(S+'flat.bin');print(a.shape,os.path.getsize(S+'flat.bin'))
