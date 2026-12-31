"""What stands on the ground behind the case, photographed in Blender from where the game's camera is.
The ground itself only takes the shadows, so that it stays the ground of the game."""
import bpy,json,math,os,numpy as np
from mathutils import Vector,Matrix,noise as mn
S=os.path.dirname(os.path.abspath(__file__))+'/'
EYE=(0,3.98,6.78)          # above the ground; x right, y up, z to the viewer, as in the game
lin=lambda h:tuple((lambda c:c/12.92 if c<.04045 else((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
V=lambda x,y,z:Vector((x,-z,y))
def new():
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.cycles.use_denoising=True;return sc
class Ground:
    def __init__(s,name):s.H=np.array(json.load(open(S+name)))
    def __call__(s,x,z):
        i=min(max((z+4.8)/.02,0),len(s.H)-1.001);j=min(max((x+2.4)/.02,0),s.H.shape[1]-1.001);a,b=int(i),int(j);u,v=i-a,j-b;H=s.H
        return float((H[a,b]*(1-u)+H[a+1,b]*u)*(1-v)+(H[a,b+1]*(1-u)+H[a+1,b+1]*u)*v)
    def mesh(s,mat=None,catch=True,extra=None):
        n,m=s.H.shape;P=[V(-2.4+.02*j,s.H[i,j]+(extra(-2.4+.02*j,-4.8+.02*i) if extra else 0),-4.8+.02*i) for i in range(n) for j in range(m)]
        me=bpy.data.meshes.new('ground');me.from_pydata(P,[],[(i*m+j,(i+1)*m+j,(i+1)*m+j+1,i*m+j+1) for i in range(n-1) for j in range(m-1)]);me.shade_smooth();o=bpy.data.objects.new('ground',me);bpy.context.scene.collection.objects.link(o);o.is_shadow_catcher=catch
        if mat:me.materials.append(mat)
        return o
def shoot(sc,file,x0,x1,y0,y1,z,wide,samples=48):
    "a picture of what is seen through the upright rectangle x0..x1, y0..y1 at z"
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;o.location=V(*EYE);o.rotation_euler=(math.pi/2,0,0);w,d=x1-x0,EYE[2]-z
    c.sensor_fit='HORIZONTAL';c.sensor_width=36;c.lens=36*d/w;c.shift_x=((x0+x1)/2-EYE[0])/w;c.shift_y=((y0+y1)/2-EYE[1])/w;c.clip_end=60
    sc.render.resolution_x=wide;sc.render.resolution_y=round(wide*(y1-y0)/w);sc.cycles.samples=samples;sc.render.filepath=file;sc.render.image_settings.color_mode='RGBA';bpy.ops.render.render(write_still=True)
def sun(sc,way,power,colour,soft):
    l=bpy.data.lights.new('s','SUN');l.energy=power;l.color=lin(colour)[:3];l.angle=soft;o=bpy.data.objects.new('s',l);sc.collection.objects.link(o);o.rotation_euler=V(*way).to_track_quat('Z','Y').to_euler()
def sky(sc,low,high,power=1):
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N,L=w.node_tree.nodes,w.node_tree.links;T=N.new('ShaderNodeTexCoord');X=N.new('ShaderNodeSeparateXYZ');R=N.new('ShaderNodeValToRGB');L.new(T.outputs['Generated'],X.inputs[0]);L.new(X.outputs[2],R.inputs[0]);R.color_ramp.elements[0].color=lin(low);R.color_ramp.elements[1].color=lin(high);B=N['Background'];L.new(R.outputs[0],B.inputs[0]);B.inputs[1].default_value=power
