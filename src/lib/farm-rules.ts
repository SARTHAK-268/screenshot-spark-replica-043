export function netReturn(quantity: number, price: number, transport: number, packaging: number, commission: number) {
  return quantity * price - transport - packaging - commission;
}
export function bookingTotal(price: number, quantity: number) { return price * quantity; }
export const bookingStatuses = ['Requested', 'Accepted', 'Rejected', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'] as const;