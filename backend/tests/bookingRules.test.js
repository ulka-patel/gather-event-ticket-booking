import { validateTicketCount, canBookEvent, calculateBookingTotal } from '../src/services/bookingRules.js';
describe('booking business rules',()=>{
 test('accepts positive whole ticket counts',()=>{ expect(validateTicketCount(1)).toBe(true); expect(validateTicketCount(3)).toBe(true); });
 test.each([0,-1,1.5,'2',null])('rejects invalid ticket count: %p',value=>{ expect(validateTicketCount(value)).toBe(false); });
 test('does not allow booking an event that has started',()=>{ const now=new Date('2026-12-13T10:00:00Z'); expect(canBookEvent('2026-12-13T11:00:00Z',now)).toBe(true); expect(canBookEvent('2026-12-13T09:00:00Z',now)).toBe(false); });
 test('calculates total using the booking-time unit price',()=>{ expect(calculateBookingTotal(249.5,2)).toBe(499); });
 test('rejects invalid booking amounts',()=>{ expect(()=>calculateBookingTotal(-1,2)).toThrow(); });
});
