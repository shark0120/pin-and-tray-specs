import {benchSamples} from "./BenchSamples"
import {buildStamp} from "./StampMesh"
import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import {TrayMemory} from "./TrayMemory"
import {plate,seal,navy,teal,paper,copper,mint} from "./Enamel"

@component
export class PinTray extends BaseScriptComponent {
  @input enamel:Material
  private tray=new TrayMemory()
  private bench:SceneObject
  private mat:SceneObject
  private camera:Camera
  private title:Text
  private hint:Text
  private pins:SceneObject[]=[]
  private restartKey:SceneObject
  private stamp:SceneObject
  private samples:SceneObject[]=[]
  private undoKey:SceneObject
  private surfaces:{so:SceneObject,w:number,h:number,act:(p:vec3)=>void}[]=[]
  private lastRelease=-10
  private sensor:HitTestSession|null=null
  private querySerial=0
  private rayStart:vec3|null=null
  onAwake():void {
    this.createEvent("OnStartEvent").bind(()=>{
      for(let i=0;i<global.scene.getRootObjectsCount();i++){
        const c=this.findCamera(global.scene.getRootObject(i))
        if(c){this.camera=c;break}
      }
      if(!global.deviceInfoSystem.isEditor()){
        try{
          const world=require("LensStudio:WorldQueryModule") as WorldQueryModule
          this.sensor=world.createHitTestSession()
          this.sensor.start()
          this.createEvent("OnDestroyEvent").bind(()=>this.sensor?.stop())
        }catch(error){print("[PinTray] Surface sensing unavailable")}
      }
      if(!this.camera){print("[PinTray] Missing camera"); return}
      let frames=0
      const start=this.createEvent("UpdateEvent")
      start.bind(()=>{if(++frames===3){start.enabled=false;this.build()}})
    })
  }
  private findCamera(obj:SceneObject):Camera|null {
    const c=obj.getComponent("Component.Camera")
    if(c) return c
    for(let i=0;i<obj.getChildrenCount();i++){const found=this.findCamera(obj.getChild(i));if(found)return found}
    return null
  }
  private child(parent:SceneObject,name:string,x=0,y=0,z=0):SceneObject {
    const so=global.scene.createSceneObject(name);so.setParent(parent)
    so.getTransform().setLocalPosition(new vec3(x,y,z));return so
  }
  private label(parent:SceneObject,name:string,value:string,size:number,x:number,y:number,z:number):Text {
    const text=this.child(parent,name,x,y,z).createComponent("Component.Text")
    text.getTransform().setLocalScale(new vec3(3.6,3.6,3.6))
    text.text=value;text.size=size;text.preferredStyle="Bold"
    text.outlineSettings.enabled=true;text.outlineSettings.size=0.17
    text.outlineSettings.fill.color=new vec4(0.035,0.045,0.04,1)
    text.horizontalAlignment=HorizontalAlignment.Center
    text.verticalAlignment=VerticalAlignment.Center;text.depthTest=false
    return text
  }
  private target(so:SceneObject,w:number,h:number,release:(point:vec3|null)=>void):void {
    const collider=so.createComponent("Physics.ColliderComponent")
    collider.shape=Shape.createBoxShape();(collider.shape as BoxShape).size=new vec3(w,h,1)
    const inter=so.createComponent(Interactable.getTypeName()) as Interactable
    inter.colliders=[collider]
    this.surfaces.push({so,w,h,act:release})
    let hit:vec3|null=null
    inter.onTriggerStart.add(e=>{hit=e.interactor.targetHitPosition;this.rayStart=e.interactor.startPoint})
    inter.onTriggerEnd.add(e=>{
      const point=hit || e.interactor.targetHitPosition
      hit=null
      if(!point || getTime()-this.lastRelease<0.12)return
      this.lastRelease=getTime()
      release(point)
    })
  }
  // The Preview's desktop pointer supplies a normalized touch. Resolve it against the
  // very same physical-sized targets used by InteractionKit, from the current camera.
  private desktopRelease(uv:vec2):void {
    if(getTime()-this.lastRelease<0.12)return
    const near=this.camera.getTransform().getWorldPosition()
    const far=this.camera.screenSpaceToWorldSpace(uv,250)
    let best=Number.POSITIVE_INFINITY
    let selected:(()=>void)|null=null
    for(const hit of this.surfaces){
      if(isNull(hit.so)||!hit.so.enabled || !hit.so.getParent().enabled)continue
      const t=hit.so.getTransform(), inverse=t.getInvertedWorldTransform()
      const a=inverse.multiplyPoint(near),b=inverse.multiplyPoint(far)
      if(Math.abs(b.z-a.z)<0.0001)continue
      const amount=(0.5-a.z)/(b.z-a.z)
      if(amount<=0 || amount>=best)continue
      const local=a.add(b.sub(a).uniformScale(amount))
      if(Math.abs(local.x)>hit.w/2 || Math.abs(local.y)>hit.h/2)continue
      const world=t.getWorldTransform().multiplyPoint(local)
      best=amount; selected=()=>hit.act(world)
    }
    if(selected){this.lastRelease=getTime();selected()}
  }
  private build():void {
    this.bench=this.child(this.sceneObject,"Workshop bench")
    const camera=this.camera.getTransform()
    const look=camera.getWorldRotation().multiplyVec3(new vec3(0,0,-1))
    const yaw=Math.atan2(-look.x,-look.z)
    const rotation=quat.angleAxis(yaw,vec3.up())
    this.bench.getTransform().setWorldRotation(rotation)
    this.bench.getTransform().setWorldPosition(camera.getWorldPosition().add(rotation.multiplyVec3(new vec3(0,-25,-91))))
    this.mat=this.child(this.bench,"Placement mat")
    this.mat.getTransform().setLocalRotation(quat.angleAxis(-Math.PI/2,vec3.right()))
    plate(this.mat,this.enamel,"Mat edge",52,30,teal)
    plate(this.mat,this.enamel,"Work surface",51,29,navy,0.08)
    for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++){
      const dot=this.child(this.mat,"Registration dot",i*10,j*10,0.15)
      seal(dot,this.enamel,"Ink",0.32,8,paper)
    }
    this.target(this.mat,52,30,p=>{
      if(!p || this.tray.mode!=="mark")return
      if(global.deviceInfoSystem.isEditor()){
        const local=this.mat.getTransform().getInvertedWorldTransform().multiplyPoint(p)
        this.acceptSpot(this.mat.getTransform().getWorldTransform().multiplyPoint(new vec3(local.x,local.y,0.2)))
        return
      }
      if(!this.sensor){this.hint.text="Table sensing unavailable";return}
      const origin=this.rayStart || this.camera.getTransform().getWorldPosition()
      const end=origin.add(p.sub(origin).normalize().uniformScale(220))
      const serial=++this.querySerial
      this.sensor.hitTest(origin,end,result=>{
        if(serial!==this.querySerial || this.tray.mode!=="mark")return
        if(!result || result.normal.y<0.65){this.hint.text="Aim at a flat tabletop";return}
        this.acceptSpot(result.position)
      })
    })
    const header=this.child(this.bench,"Bench card",0,12,-13)
    plate(header,this.enamel,"Card edge",51,13,paper)
    plate(header,this.enamel,"Card",50.4,12.4,teal,0.17)
    this.title=this.label(header,"Work order","",38,0,2.5,0.8)
    this.hint=this.label(header,"Instructions","",25,0,-2.8,0.8)
    this.undoKey=this.child(this.bench,"Undo",-8,1.5,20)
    plate(this.undoKey,this.enamel,"Undo plate",14,5,teal)
    this.label(this.undoKey,"Undo label","Undo",26,0,0,0.8)
    this.target(this.undoKey,14,5,()=>{if(this.tray.undo())this.refresh()})
    this.restartKey=this.child(this.bench,"New tray",8,1.5,20)
    plate(this.restartKey,this.enamel,"New tray plate",14,5,teal)
    this.label(this.restartKey,"Start label","New tray",24,0,0,0.8)
    this.target(this.restartKey,14,5,()=>{if(this.tray.restart())this.refresh()})
    this.stamp=this.child(header,"Assembled bird seal",-18,0,0.82)
    buildStamp(this.stamp,this.enamel)
    if(global.deviceInfoSystem.isEditor()){
      this.samples=benchSamples(this.bench,this.enamel)
      this.createEvent("TouchEndEvent").bind(e=>this.desktopRelease(e.getTouchPosition()))
    }
    this.refresh()
  }
  private acceptSpot(placed:vec3):void {
    if(this.tray.mark({x:placed.x,y:placed.y,z:placed.z}))this.refresh()
    else {
      this.hint.text="Already pinned. Try another spot."
      print("[PinTray] Too close; history unchanged")
    }
  }
  private refresh():void {
    ++this.querySerial
    this.surfaces=this.surfaces.filter(h=>h.so===this.mat || h.so===this.undoKey || h.so===this.restartKey)
    this.pins.forEach(p=>p.destroy());this.pins=[]
    const s=this.tray
    for(let i=0;i<s.remaining;i++){
      const pt=s.spots[i],n=i+1
      const pin=this.child(this.bench,"Pin "+n);this.pins.push(pin)
      pin.getTransform().setWorldPosition(new vec3(pt.x,pt.y,pt.z))
      const tag=this.child(pin,"Number flag",0,3.8,0)
      plate(pin,this.enamel,"Stem",0.55,3.4,paper,0.05)
      const active=s.mode==="retrieve" && n===s.remaining
      seal(tag,this.enamel,"Rim",3.0,[4,6,32][i],active?mint:paper)
      seal(tag,this.enamel,"Inlay",2.5,[4,6,32][i],active?teal:navy,0.13)
      if(active){
        plate(tag,this.enamel,"Pickup tab",2.7,0.6,mint,0.25).getTransform().setLocalPosition(new vec3(0,3.7,0.25))
      }
      this.label(tag,"Part number",String(n),30,0,0,0.43)
      if(s.mode==="retrieve")this.target(tag,6,6,()=>{
        if(this.tray.take(n))this.refresh()
        else this.hint.text="Pick up part "+this.tray.remaining+" first"
      })
    }
    this.title.text=s.mode==="mark"?"Mark part "+(s.remaining+1):s.mode==="retrieve"?"Retrieve part "+s.remaining:"Tray complete"
    this.hint.text=s.mode==="mark"?"Pinch where the part rests":s.mode==="retrieve"?"Pinch its numbered flag":"All three parts retrieved"
    this.samples.forEach(sample=>{
      const point=sample.getTransform().getWorldPosition()
      sample.enabled=!s.spots.slice(s.remaining).some(p=>Math.hypot(p.x-point.x,p.z-point.z)<4)
    })
    this.stamp.enabled=s.mode==="complete"
    this.restartKey.enabled=s.mode==="complete"
    this.undoKey.enabled=s.canUndo
    print("[PinTray] "+this.title.text+" "+JSON.stringify(s.spots))
  }
}
