import assert from 'node:assert/strict'
import { test } from 'node:test'
import { TrayMemory, MIN_SPACING_CM } from '../Assets/TrayMemory.ts'
const at=(x,z=1)=>({x,y:2,z})
test('same or near marks consume neither a place nor an undo',()=>{
  const s=new TrayMemory()
  assert.equal(s.mark(at(3)),true)
  assert.equal(s.mark(at(3)),false)
  assert.equal(s.mark(at(3+MIN_SPACING_CM-.001)),false)
  assert.equal(s.remaining,1)
  assert.equal(s.mode,"mark")
  assert.equal(s.undo(),true)
  assert.equal(s.remaining,0)
  assert.equal(s.canUndo,false)
})
test('spacing boundary, retries, reverse retrieval, restart and undo',()=>{
  const s=new TrayMemory(), spots=[at(3),at(11),at(11,12)]
  for(const p of spots)assert.equal(s.mark(p),true)
  assert.equal(s.take(1),false)
  assert.equal(s.take(3),true)
  assert.equal(s.undo(),true)
  assert.deepEqual(s.spots,spots)
  for(const n of [3,2,1])assert.equal(s.take(n),true)
  assert.equal(s.mode,"complete")
  assert.equal(s.restart(),true)
  assert.equal(s.remaining,0)
  assert.equal(s.undo(),true)
  assert.equal(s.mode,"complete")
  assert.equal(s.undo(),true)
  assert.equal(s.remaining,1)
  assert.deepEqual(s.spots,spots)
})
