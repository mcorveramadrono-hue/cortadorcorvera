/** Gastos de envío estándar en euros. */
export const SHIPPING_COST = 5;

/**
 * Envío base del carrito (sin cupones): gratis solo con 20 kg o más,
 * o si algún producto tiene promoción de envío gratis. Los sobres pagan envío.
 */
export function baseShippingCost(totalWeightKg: number, hasFreeShippingPromo: boolean): number {
  return totalWeightKg >= 20 || hasFreeShippingPromo ? 0 : SHIPPING_COST;
}
