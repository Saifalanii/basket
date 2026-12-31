"""A piece of open sea that repeats without a seam, from Blender's ocean: how steep it is (red, green), and where it breaks (blue)."""
import sys,os,numpy as np,bpy
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.mesh.primitive_plane_add();o=bpy.context.object;m=o.modifiers.new('o','OCEAN');m.geometry_mode='GENERATE';m.resolution=m.viewport_resolution=16;m.size=1;m.spatial_size=26;m.wind_velocity=9;m.wave_scale=1.0;m.choppiness=.8;m.wave_alignment=0;m.wave_scale_min=.01;m.random_seed=6;m.time=3
e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();n=int(round(len(e.vertices)**.5));P=np.empty(len(e.vertices)*3,'f');e.vertices.foreach_get('co',P);P=P.reshape(n,n,3)[:-1,:-1];n-=1;print(n,P.reshape(-1,3).min(0),P.reshape(-1,3).max(0),np.abs(P[0]-P[-1]).max())
L=P[...,0].max()-P[...,0].min();L*=n/(n-1)*1.0;d=26/n
dif=lambda a,x:(np.roll(a,-1,x)-np.roll(a,1,x))
wrap=lambda a:(a+13)%26-13
X=[P[...,0],P[...,1]];Z=P[...,2]
xu,yu,zu=wrap(dif(X[0],1)),wrap(dif(X[1],1)),dif(Z,1);xv,yv,zv=wrap(dif(X[0],0)),wrap(dif(X[1],0)),dif(Z,0)
J=xu*yv-xv*yu;sx=(zu*yv-zv*yu)/np.where(abs(J)<1e-6,1e-6,J);sy=(zv*xu-zu*xv)/np.where(abs(J)<1e-6,1e-6,J)
fold=1-J/np.median(J);print(np.percentile(sx,(2,50,98)),np.percentile(fold,(5,50,90,99)))
# python has no picture tools here, so Blender writes it
k=np.ones((n,n,4),'f');k[...,0]=.5+sx/2.4;k[...,1]=.5+sy/2.4;k[...,2]=np.clip((fold-.05)/.55,0,1)
i=bpy.data.images.new('o',n,n);i.colorspace_settings.name='Non-Color';i.pixels.foreach_set(k.clip(0,1).ravel());i.filepath_raw=os.path.join(sys.argv[1],'ocean.png');i.file_format='PNG';i.save()
