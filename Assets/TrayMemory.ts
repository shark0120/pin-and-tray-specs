export type Spot = {x:number, y:number, z:number}
export type TrayMode = "mark" | "retrieve" | "complete"
type Entry = {spots:Spot[], remaining:number, mode:TrayMode}

export const MIN_SPACING_CM=8

export class TrayMemory {
  private entry:Entry = {spots:[], remaining:0, mode:"mark"}
  private history:Entry[] = []
  get spots():ReadonlyArray<Spot> {return this.entry.spots}
  get remaining():number {return this.entry.remaining}
  get mode():TrayMode {return this.entry.mode}
  get canUndo():boolean {return this.history.length > 0}
  mark(spot:Spot):boolean {
    if (this.mode !== "mark" || ![spot.x,spot.y,spot.z].every(Number.isFinite)) return false
    if(this.spots.some(p=>Math.hypot(spot.x-p.x,spot.y-p.y,spot.z-p.z)<MIN_SPACING_CM)) return false
    const spots = this.entry.spots.concat([{...spot}])
    this.push({spots, remaining:spots.length, mode:spots.length===3 ? "retrieve" : "mark"})
    return true
  }
  take(number:number):boolean {
    if (this.mode !== "retrieve" || number !== this.remaining) return false
    this.push({spots:this.entry.spots, remaining:number-1, mode:number===1 ? "complete" : "retrieve"})
    return true
  }
  restart():boolean {
    if(this.mode!=="complete")return false
    this.push({spots:[],remaining:0,mode:"mark"})
    return true
  }
  undo():boolean {
    const previous = this.history.pop()
    if (!previous) return false
    this.entry=previous
    return true
  }
  private push(next:Entry):void {this.history.push(this.entry); this.entry=next}
}
