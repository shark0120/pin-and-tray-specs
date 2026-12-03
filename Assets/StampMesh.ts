import {width,height,palette,strokes} from "./StampPrint"
export function buildStamp(parent:SceneObject, material:Material):void {
  const mesh=new MeshBuilder([{name:"position",components:3},{name:"normal",components:3,normalized:true},{name:"color",components:4}])
  mesh.topology=MeshTopology.Triangles
  mesh.indexType=MeshIndexType.UInt16
  const vertices:number[]=[], indices:number[]=[]
  const cm=8/width
  for(const [x,y,w,ink] of strokes){
    const start=vertices.length/10
    const col=palette[ink].map(v=>v/255)
    for(const [u,v] of [[x,y+1],[x+w,y+1],[x+w,y],[x,y]]){
      vertices.push((u-width/2)*cm,(height/2-v)*cm,0,0,0,1,col[0],col[1],col[2],1)
    }
    indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  mesh.appendVerticesInterleaved(vertices);mesh.appendIndices(indices)
  const view=parent.createComponent("Component.RenderMeshVisual")
  view.mainMaterial=material;view.mesh=mesh.getMesh();mesh.updateMesh()
}