import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {findSceneObjectByName,sleep} from "Leaf.lspkg/Utils/common/Utils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {TrayMemory} from "./TrayMemory"
@component
export class TrayScenario extends Scenario {
  async run():Promise<void>{
    await sleep(1000)
    const title=findSceneObjectByName("Work order")
    expect(title.getComponent("Component.Text").text).toBe("Mark part 1")
    const s=new TrayMemory()
    for(const x of [-12,0,12])expect(s.mark({x,y:0,z:0})).toBe(true)
    expect(s.take(1)).toBe(false)
    expect(s.take(3)).toBe(true)
    expect(s.undo()).toBe(true)
    expect(s.remaining).toBe(3)
    expect(s.spots[2].x).toBe(12)
  }
}