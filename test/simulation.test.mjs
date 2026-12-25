import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shannonEntropy } from '../lib/entropy.js'
import { physicsStep } from '../lib/physics.js'
import { createRng } from '../lib/rng.js'
import { WORLD } from '../lib/world.js'

const fixed = {id:0, x:600, y:360, vx:0, vy:0, mass:100, fixed:true}
const body = {id:1, x:660, y:360, vx:0, vy:0, mass:2}
const config = {gravity:20, entropy:0, mode:'gravity'}

test('empty and uniform populations have zero entropy', () => {
  assert.equal(shannonEntropy([]), 0)
  assert.equal(shannonEntropy([7, 7, 7]), 0)
})
test('equal mass in each of four bins reaches normalized entropy 1', () => {
  assert.equal(shannonEntropy([0,1,2,3],4),1)
})
test('deterministic replay for a named seed', () => {
  const a=createRng('field'), b=createRng('field')
  for(let i=0; i<100; i++) assert.equal(a(), b())
})
test('fixed body attracts without mutation', () => {
  const input=[fixed,body], snapshot=structuredClone(input)
  const next=physicsStep(input,config)
  assert.deepEqual(input,snapshot)
  assert.deepEqual(next[0],fixed)
  assert.ok(next[1].vx<0)
  assert.equal(next[1].vy,0)
})
test('wall reflection keeps the body inside the simulation', () => {
  const [next]=physicsStep([{...body,x:WORLD.W-20,vx:50}],config)
  assert.ok(next.vx<0)
  assert.ok(next.x<=WORLD.W-20)
})
test('coincident bodies stay finite for 100 steps', () => {
  let bodies=[fixed,{...body,x:fixed.x}]
  for(let i=0;i<100;i++) bodies=physicsStep(bodies,config)
  for(const b of bodies) assert.ok([b.x,b.y,b.vx,b.vy].every(Number.isFinite))
})
