import test, { after, before, beforeEach } from 'node:test'
import { readFileSync } from 'node:fs'
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing'
import { doc, setDoc, updateDoc } from 'firebase/firestore'

let env: RulesTestEnvironment
before(async () => {
  env = await initializeTestEnvironment({ projectId: 'demo-pothana', firestore: { rules: readFileSync('firestore.rules', 'utf8') } })
})
beforeEach(async () => {
  await env.clearFirestore()
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), 'users/ann'), { role: 'customer', displayName: 'Ann' })
    await setDoc(doc(c.firestore(), 'users/boss'), { role: 'admin' })
    await setDoc(doc(c.firestore(), 'users/old'), { displayName: 'No role yet' })
  })
})
after(() => env.cleanup())
const as = (uid: string) => env.authenticatedContext(uid).firestore()

test('a new user can only sign up as a customer', async () => {
  await assertSucceeds(setDoc(doc(as('new'), 'users/new'), { role: 'customer' }))
  await assertFails(setDoc(doc(as('new2'), 'users/new2'), { role: 'admin' }))
  await assertFails(setDoc(doc(as('new2'), 'users/new2'), { displayName: 'no role' }))
})
test('a customer can edit their profile but not their role', async () => {
  await assertSucceeds(updateDoc(doc(as('ann'), 'users/ann'), { displayName: 'Ann B' }))
  await assertFails(updateDoc(doc(as('ann'), 'users/ann'), { role: 'admin' }))
  await assertFails(updateDoc(doc(as('old'), 'users/old'), { role: 'admin' }))
  await assertSucceeds(updateDoc(doc(as('old'), 'users/old'), { displayName: 'Old' }))
})
test('a customer cannot edit someone else, and an admin can change a role', async () => {
  await assertFails(updateDoc(doc(as('ann'), 'users/boss'), { displayName: 'x' }))
  await assertSucceeds(updateDoc(doc(as('boss'), 'users/ann'), { role: 'admin' }))
})
