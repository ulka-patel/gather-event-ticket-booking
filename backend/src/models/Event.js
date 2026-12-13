import mongoose from 'mongoose';
const schema = new mongoose.Schema({ code: { type: String, required: true, unique: true, uppercase: true, trim: true }, name: { type: String, required: true, trim: true }, description: { type: String, default: '' }, venue: { type: mongoose.Schema.Types.ObjectId, ref: 'Venue', required: true }, category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }, startsAt: { type: Date, required: true }, price: { type: Number, required: true, min: 0 }, imageUrl: { type: String, default: '' } }, { timestamps: true });
schema.index({ name: 'text', code: 'text' }); schema.index({ startsAt: 1 });
export default mongoose.model('Event', schema);
