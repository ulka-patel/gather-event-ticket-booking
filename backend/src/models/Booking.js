import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, bookingCode: { type: String, unique: true, required: true }, status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' }, bookedAt: { type: Date, default: Date.now } }, { timestamps: true });
export default mongoose.model('Booking', bookingSchema);
