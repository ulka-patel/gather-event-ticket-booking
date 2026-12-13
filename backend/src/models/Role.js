import mongoose from 'mongoose';
export default mongoose.model('Role', new mongoose.Schema({ name: { type: String, enum: ['customer','admin'], unique: true, required: true }, permissions: [{ type: String }] }, { timestamps: true }));
