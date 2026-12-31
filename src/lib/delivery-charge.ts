import type { DeliveryZone } from '@/types'

/** All amounts are in paise. Pin codes outside every zone pay the standard charge. */
export const STANDARD_DELIVERY_CHARGE = 5000

export const calculateDeliveryCharge = (zones: DeliveryZone[], pincode: string, subtotal: number): number => {
  const zone = zones.find(z => z.pincodes.includes(pincode))
  if (!zone) return STANDARD_DELIVERY_CHARGE
  if (zone.freeDeliveryThreshold && subtotal >= zone.freeDeliveryThreshold) return 0
  return zone.deliveryCharge
}

/** The amount to pay. A discount can never push the goods below zero. */
export const orderTotal = (subtotal: number, discount: number, deliveryCharge: number): number => {
  const tax = Math.floor(subtotal * 0.05)
  return subtotal - Math.min(Math.max(discount, 0), subtotal) + deliveryCharge + tax
}

/** Quantities come from the browser. A negative or fractional one would lower the total. */
export const isValidQuantity = (quantity: unknown): quantity is number =>
  typeof quantity === 'number' && Number.isInteger(quantity) && quantity > 0
