import mongoose from 'mongoose';
const schema = new mongoose.Schema({ event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', unique: true, required: true }, totalSeats: { type: Number, required: true, min: 0 }, availableSeats: { type: Number, required: true, min: 0 } }, { timestamps: true });
export default mongoose.model('EventInventory', schema);
