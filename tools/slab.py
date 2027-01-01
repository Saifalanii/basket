"""A picture of the marble of the summit, for the stone under the cup: python slab.py <folder of Poly Haven files> <out>"""
import sys,os,re;D=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,D)
from indoors import *
sc=new();s=open(D+'summit.py').read();exec(s[s.index('def marble('):s.index('slab=marble(')])
m=marble('m',2.2,.5);b=m.node_tree.nodes['Principled BSDF'];l=b.inputs['Base Color'].links[0].from_socket;e=m.node_tree.nodes.new('ShaderNodeEmission');m.node_tree.links.new(l,e.inputs[0]);o=next(n for n in m.node_tree.nodes if n.type=='OUTPUT_MATERIAL');m.node_tree.links.new(e.outputs[0],o.inputs[0])
bpy.ops.mesh.primitive_plane_add(size=2,location=(3.4,1.2,0));bpy.context.object.data.materials.append(m);c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=2;k=bpy.data.objects.new('c',c);sc.collection.objects.link(k);k.location=(3.4,1.2,3);sc.camera=k
sc.render.engine='CYCLES';sc.cycles.samples=8;sc.view_settings.view_transform='Standard';sc.render.resolution_x=sc.render.resolution_y=768;sc.render.filepath=sys.argv[2];bpy.ops.render.render(write_still=True)
