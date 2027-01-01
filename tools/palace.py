"""The wall of the white hall, photographed in Blender from where the game's camera is: python palace.py <samples>"""
import sys,os,math,bpy;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vista import *
sc=new();sc.render.film_transparent=False;Z=-5.0;link=sc.collection.objects.link
def paint(n,c,rough=.7):m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(c);b.inputs['Roughness'].default_value=rough;return m
WALL,TRIM,FLOOR=paint('wall','#efeeec'),paint('trim','#f7f6f4',.45),paint('floor','#e6e3df',.15)
def box(x0,x1,y0,y1,z0,z1,m,bevel=.012):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=((x1-x0),(z1-z0),(y1-y0));o.location=V((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);bpy.ops.object.transform_apply(scale=True);o.data.materials.append(m);b=o.modifiers.new('b','BEVEL');b.width=bevel;b.segments=4;o.data.shade_smooth();return o
box(-9,9,-.5,14,Z-.4,Z,WALL);box(-9,9,-.3,0,Z-.1,9,FLOOR)
# skirting, and frames of plaster on the wall
box(-9,9,0,.30,Z,Z+.05,TRIM);box(-9,9,.30,.345,Z,Z+.075,TRIM,.02)
def frame(x0,x1,y0,y1,w=.055,d=.035):
    for a in((x0,x1,y0,y0+w),(x0,x1,y1-w,y1),(x0,x0+w,y0,y1),(x1-w,x1,y0,y1)):box(*a,Z,Z+d,TRIM,.016)
for c in(-5.2,-2.6,0,2.6,5.2):frame(c-1.08,c+1.08,.72,7.6)
# daylight through a tall window on the left, in panes
SUN=(-.62,.46,.63)
k=paint('k','#ffffff')
def pane(x0,x1,y0,y1):
    "a piece of wall, far off towards the sun, that keeps the light away from x0..x1, y0..y1 of the wall"
    t=3.0;me=bpy.data.meshes.new('p');me.from_pydata([V(x+SUN[0]/SUN[2]*t,y+SUN[1]/SUN[2]*t,Z+t) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',me);link(o);o.visible_camera=False;o.visible_diffuse=False;o.visible_glossy=False;me.materials.append(k)
L,R_,B,T=-1.55,.75,1.9,6.6
pane(-12,L,-8,20);pane(R_,14,-8,20);pane(L,R_,-8,B);pane(L,R_,T,20);pane((L+R_)/2-.05,(L+R_)/2+.05,B,T)
for y in(3.05,4.25,5.45):pane(L,R_,y-.04,y+.04)
sun(sc,SUN,.55,'#fff6e8',.035);sky(sc,'#eeeeee','#ffffff',1.0)
a=bpy.data.lights.new('a','AREA');a.energy=330;a.size=6;a.color=lin('#f4f6ff')[:3];o=bpy.data.objects.new('a',a);link(o);o.location=V(-5,6,1.5);o.rotation_euler=V(-5,3,5.5).to_track_quat('Z','Y').to_euler();o.visible_camera=False
sc.cycles.max_bounces=4
shoot(sc,S+'palace.png',-4.5,4.5,-5.28,8.72,-6,1080,int(sys.argv[1]))
