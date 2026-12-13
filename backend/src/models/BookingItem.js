import mongoose from 'mongoose';
const schema = new mongoose.Schema({ booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true, index: true }, event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true }, tickets: { type: Number, required: true, min: 1 }, unitPrice: { type: Number, required: true, min: 0 }, totalPrice: { type: Number, required: true, min: 0 } }, { timestamps: true });
export default mongoose.model('BookingItem', schema);
