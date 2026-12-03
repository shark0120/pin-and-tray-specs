import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {TrayScenario} from "./TrayScenario"
@component
export class TrayLeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenariosIndex:ScenarioMetadata[]=[{id:"pin-tray-opening-and-memory",typename:TrayScenario.getTypeName()}]
}