"""Bakes the parts of a toy into one paint (colour) and one skin (shade, roughness, metal), and writes them as the game reads them."""
from indoors import *
def part(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]
    if len(objs)>1:bpy.ops.object.join()
    o=bpy.context.object;o.name=name;return o
def bake(name,parts,pivots,R=1024,reach=.35,wear=('#b9bcc2',.014),out=S,samples=16,extra=None,spread=None):
    """parts: {name: object}. Every material is read for its colour, roughness and metal; its `wear` says how much its edges are rubbed bare.
    spread: where each part stands while the shade is worked out, if not where it is"""
    sc=bpy.context.scene;names=list(parts)
    for i,n in enumerate(names):
        o=parts[n];me=o.data;k=len(me.polygons);col=np.zeros((k,4),'f');rm=np.zeros((k,4),'f');mi=np.empty(k,'i');me.polygons.foreach_get('material_index',mi)
        tab=[]
        for m in me.materials:
            b=m.node_tree.nodes['Principled BSDF'];tab.append((tuple(b.inputs['Base Color'].default_value),(b.inputs['Roughness'].default_value,b.inputs['Metallic'].default_value,m.get('wear',0.),m.get('grain',0.))))
        col[:]=np.array([t[0] for t in tab],'f')[mi];rm[:]=np.array([t[1] for t in tab],'f')[mi]
        for nm,v in(('kc',col),('kr',rm)):a=me.attributes.new(nm,'FLOAT_COLOR','CORNER');L=np.empty(k,'i');me.polygons.foreach_get('loop_total',L);a.data.foreach_set('color',np.repeat(v,L,0).ravel())
        a=me.attributes.new('part','INT','FACE');a.data.foreach_set('value',[i]*k);me.materials.clear()
        if spread and n in spread:me.transform(__import__('mathutils').Matrix.Translation(spread[n]))
    whole=part(list(parts.values()),name);active(whole);bpy.ops.object.modifier_add(type='TRIANGULATE');whole=mesh(whole);active(whole)
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.003);bpy.ops.object.mode_set(mode='OBJECT')
    m=bpy.data.materials.new('b');m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();whole.data.materials.append(m);O=N.new('ShaderNodeOutputMaterial')
    at=lambda k:(lambda n:(setattr(n,'attribute_name',k),n)[1])(N.new('ShaderNodeAttribute'));kc,kr=at('kc'),at('kr');sp=N.new('ShaderNodeSeparateColor');L.new(kr.outputs['Color'],sp.inputs[0]);rough,metal,rub=sp.outputs;grain=kr.outputs['Alpha']
    geo=N.new('ShaderNodeNewGeometry')
    def M(op,a,b=0,clamp=True):
        n=N.new('ShaderNodeMath');n.operation=op;n.use_clamp=clamp
        for i,v in enumerate((a,b)):
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            else:L.new(v,n.inputs[i])
        return n.outputs[0]
    def step(v,a,b):n=N.new('ShaderNodeMapRange');n.interpolation_type='SMOOTHSTEP';n.inputs[1].default_value,n.inputs[2].default_value=min(a,b),max(a,b);n.inputs[3].default_value,n.inputs[4].default_value=(0,1) if a<b else (1,0);L.new(v,n.inputs[0]);return n.outputs[0]
    def noise(s,d=5,r=.62):n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=s;n.inputs['Detail'].default_value=d;n.inputs['Roughness'].default_value=r;L.new(geo.outputs['Position'],n.inputs['Vector']);return n.outputs[0]
    def mix(a,b,f):
        n=N.new('ShaderNodeMix');n.data_type='RGBA'
        for i,v in((6,a),(7,b)):
            if isinstance(v,str):n.inputs[i].default_value=lin(v)
            else:L.new(v,n.inputs[i])
        L.new(f,n.inputs[0]);return n.outputs[2]
    bw=N.new('ShaderNodeBevel');bw.samples=8;bw.inputs[0].default_value=wear[1];d=N.new('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';L.new(bw.outputs[0],d.inputs[0]);L.new(geo.outputs['True Normal'],d.inputs[1]);edge=step(d.outputs['Value'],.985,.88)
    bare=M('MULTIPLY',rub,M('MAXIMUM',M('MULTIPLY',edge,step(noise(8),.40,.55)),M('MULTIPLY',step(noise(26,3),.66,.70),step(noise(3),.5,.6))))
    c=mix(kc.outputs['Color'],wear[0],bare)
    spots=M('MULTIPLY',grain,step(noise(5,8,.7),.42,.66));k=N.new('ShaderNodeMix');k.data_type='RGBA';k.blend_type='MULTIPLY';L.new(M('MULTIPLY',spots,.8),k.inputs[0]);L.new(c,k.inputs[6]);k.inputs[7].default_value=lin(extra or '#7a5a44');c=k.outputs[2]
    ao=N.new('ShaderNodeAmbientOcclusion');ao.samples=24;ao.inputs['Distance'].default_value=reach;shade=M('POWER',ao.outputs['AO'],1.1)
    dk=N.new('ShaderNodeMix');dk.data_type='RGBA';dk.blend_type='MULTIPLY';dk.inputs[0].default_value=.8;L.new(c,dk.inputs[6]);cc=N.new('ShaderNodeCombineColor');[L.new(shade,cc.inputs[i]) for i in range(3)];L.new(cc.outputs[0],dk.inputs[7])
    ro=M('ADD',M('ADD',rough,M('MULTIPLY',M('SUBTRACT',noise(11),.5,False),.28,False)),M('MULTIPLY',spots,.25));me_=M('MAXIMUM',M('MULTIPLY',metal,M('SUBTRACT',1,M('MULTIPLY',spots,.55))),bare)
    orm=N.new('ShaderNodeCombineColor');L.new(shade,orm.inputs[0]);L.new(ro,orm.inputs[1]);L.new(me_,orm.inputs[2])
    sc.render.engine='CYCLES';sc.cycles.samples=samples
    for nm,sock,colour in((name,dk.outputs[2],1),(name+'-skin',orm.outputs[0],0)):
        im=bpy.data.images.new(nm,R,R);im.colorspace_settings.name='sRGB' if colour else 'Non-Color';t=N.new('ShaderNodeTexImage');t.image=im;N.active=t;t.select=True;E=N.new('ShaderNodeEmission');L.new(sock,E.inputs[0]);L.new(E.outputs[0],O.inputs[0]);active(whole);bpy.ops.object.bake(type='EMIT',margin=5);im.filepath_raw=out+nm+'.png';im.file_format='PNG';im.save()
    me=whole.data;me.calc_loop_triangles();uv=me.uv_layers.active.data;pa=me.attributes['part'].data;cn=me.corner_normals;blob=[];head=[]
    for i,n in enumerate(names):
        pv=Vector(P(*pivots.get(n,(0,0,0))))+(Vector(spread[n]) if spread and n in spread else Vector((0,0,0)));seen={};V=[];I=[]
        for t in me.loop_triangles:
            if pa[t.polygon_index].value!=i:continue
            for l,vi in zip(t.loops,t.vertices):
                p=me.vertices[vi].co-pv;q=cn[l].vector;u=uv[l].uv;k=(vi,round(q.x,2),round(q.y,2),round(q.z,2),round(u.x,4),round(u.y,4))
                if k not in seen:seen[k]=len(V);V.append((p.x,p.z,-p.y,q.x,q.z,-q.y,u.x,u.y))
                I.append(seen[k])
        g=pivots.get(n,(0,0,0));head+=[len(V),len(I),*g];V=np.array(V,'<f4');print(n,len(V),len(I)//3,'reach',abs(V[:,:3]).max().round(2));assert len(V)<65536 and abs(V[:,:3]).max()<=1.5;blob.append((V,np.array(I,'<u2')))
    with open(out+name+'.bin','wb') as f:
        f.write(np.array(head,'<f4').tobytes())
        for v,i in blob:f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())
        for v,i in blob:f.write(i.tobytes())
def kind(name,c,rough,metal=0,wear=0,grain=0):m=paint(name,c,rough,metal);m['wear']=wear;m['grain']=grain;return m
