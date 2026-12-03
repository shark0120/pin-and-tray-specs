type Ink = [number,number,number]
export const navy:Ink = [0.018,0.057,0.064]
export const teal:Ink = [0.065,0.39,0.38]
export const paper:Ink = [0.98,0.86,0.61]
export const copper:Ink = [0.93,0.31,0.12]
export const mint:Ink = [0.32,0.94,0.75]

// Each shape is a convex enamel face. Its local origin is the artwork's center.
export function face(parent:SceneObject, material:Material, name:string, points:number[][], color:Ink, z=0):SceneObject {
  const so=global.scene.createSceneObject(name)
  so.setParent(parent)
  so.getTransform().setLocalPosition(new vec3(0,0,z))
  const mesh=new MeshBuilder([{name:"position",components:3},{name:"normal",components:3,normalized:true},{name:"color",components:4}])
  mesh.topology=MeshTopology.Triangles
  mesh.indexType=MeshIndexType.UInt16
  const vertices:number[]=[], indices:number[]=[]
  points.forEach(([x,y],i)=>{
    vertices.push(x,y,0,0,0,1,color[0],color[1],color[2],1)
    if(i>=2) indices.push(0,i-1,i,0,i,i-1)
  })
  mesh.appendVerticesInterleaved(vertices)
  mesh.appendIndices(indices)
  const visual=so.createComponent("Component.RenderMeshVisual")
  visual.mainMaterial=material
  visual.mesh=mesh.getMesh()
  mesh.updateMesh()
  return so
}
export function plate(p:SceneObject,m:Material,n:string,w:number,h:number,c:Ink,z=0):SceneObject {
  const x=w/2,y=h/2,r=Math.min(x,y,1.15)
  return face(p,m,n,[[-x+r,-y],[x-r,-y],[x,-y+r],[x,y-r],[x-r,y],[-x+r,y],[-x,y-r],[-x,-y+r]],c,z)
}
export function seal(p:SceneObject,m:Material,n:string,r:number,sides:number,c:Ink,z=0):SceneObject {
  const points=Array.from({length:sides},(_,i)=>[Math.cos(i*2*Math.PI/sides+Math.PI/2)*r,Math.sin(i*2*Math.PI/sides+Math.PI/2)*r])
  return face(p,m,n,points,c,z)
}
