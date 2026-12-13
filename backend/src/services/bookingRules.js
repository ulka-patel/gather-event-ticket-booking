export function validateTicketCount(value) { return Number.isInteger(value) && value >= 1; }
export function canBookEvent(startsAt, now = new Date()) { return new Date(startsAt) > now; }
export function calculateBookingTotal(unitPrice, tickets) { if (!validateTicketCount(tickets) || !Number.isFinite(unitPrice) || unitPrice < 0) throw new Error('Invalid booking amount.'); return Number((unitPrice * tickets).toFixed(2)); }
