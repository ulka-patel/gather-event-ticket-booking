import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: { type: String, required: true, trim: true }, address: { type: String, default: '' }, city: { type: String, required: true, trim: true }, capacity: { type: Number, min: 1 } }, { timestamps: true });
export default mongoose.model('Venue', schema);
