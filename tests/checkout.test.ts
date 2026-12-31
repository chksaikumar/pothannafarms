import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateDeliveryCharge, isValidQuantity, orderTotal } from '../src/lib/delivery-charge'
import type { DeliveryZone } from '../src/types'

const zones = [{ pincodes: ['500001'], deliveryCharge: 3000, freeDeliveryThreshold: 50000 }] as DeliveryZone[]

test('delivery depends on the zone and the subtotal', () => {
  assert.equal(calculateDeliveryCharge(zones, '500001', 10000), 3000)
  assert.equal(calculateDeliveryCharge(zones, '500001', 50000), 0)
  assert.equal(calculateDeliveryCharge(zones, '999999', 50000), 5000)
})
test('the total adds tax and delivery, and a discount never goes below zero', () => {
  assert.equal(orderTotal(10000, 1000, 3000), 12500)
  assert.equal(orderTotal(10000, 99999, 3000), 3500)
  assert.equal(orderTotal(10000, -500, 3000), 13500)
})
test('quantities must be whole and positive', () => {
  assert.ok(isValidQuantity(2))
  for (const bad of [0, -1, 1.5, '2', NaN, undefined]) assert.ok(!isValidQuantity(bad))
})
