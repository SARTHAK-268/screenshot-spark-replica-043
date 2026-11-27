import { describe, it, expect } from 'vitest';
import { netReturn, bookingTotal, bookingStatuses } from '@/lib/farm-rules';
describe('Farm business rules', () => {
  it('subtracts transport, packaging and commission from sale proceeds', () => {
    expect(netReturn(10, 2000, 500, 200, 300)).toBe(19000);
  });
  it('includes the complete quantity in a group booking total', () => { expect(bookingTotal(500, 5)).toBe(2500); });
  it('supports the seven specified machine booking statuses', () => {
    expect(bookingStatuses).toEqual(['Requested', 'Accepted', 'Rejected', 'Confirmed', 'In Progress', 'Completed', 'Cancelled']);
  });
});