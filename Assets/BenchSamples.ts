import {face,seal,plate,copper,paper,teal,navy} from "./Enamel"

// Three illustrated practice pieces occupy the virtual bench in desktop Preview.
export function benchSamples(parent:SceneObject,ink:Material):SceneObject[] {
  function piece(name:string,x:number,z:number):SceneObject {
    const obj=global.scene.createSceneObject(name);obj.setParent(parent)
    obj.getTransform().setLocalPosition(new vec3(x,0.9,z))
    obj.getTransform().setLocalRotation(quat.angleAxis(-0.53,vec3.right()))
    return obj
  }
  const wing=piece("Practice piece - wooden wing",-14,0)
  face(wing,ink,"Wing silhouette",[[-3.7,-0.5],[-2.6,-1.4],[0.6,-1.2],[3.4,1.8],[0.7,1.4],[-2.7,0.7]],copper)
  face(wing,ink,"Feather", [[-2.2,-0.5],[0.9,0.05],[2.45,1.25]],paper,0.15)
  const key=piece("Practice piece - winding key",1,8)
  plate(key,ink,"Key shank",4.8,0.75,paper)
  const loop=seal(key,ink,"Key bow",1.65,18,paper,0.12)
  loop.getTransform().setLocalPosition(new vec3(-2.3,0,0.12))
  seal(loop,ink,"Hole",0.77,18,navy,0.12)
  const tooth=plate(key,ink,"Key tooth",0.85,1.4,copper);tooth.getTransform().setLocalPosition(new vec3(1.8,-0.55,0))
  const gear=piece("Practice piece - gear",15,-6)
  for(let i=0;i<4;i++)plate(gear,ink,"Gear teeth",5.4,1.20,paper).getTransform().setLocalRotation(quat.angleAxis(i*Math.PI/4,vec3.forward()))
  seal(gear,ink,"Gear hub",2.1,18,copper,0.06)
  seal(gear,ink,"Bore",0.7,16,teal,0.13)
  return [wing,key,gear]
}