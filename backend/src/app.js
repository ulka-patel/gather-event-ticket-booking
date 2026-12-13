import express from 'express'; import cors from 'cors'; import authRoutes from './routes/auth.js'; import eventRoutes from './routes/events.js'; import bookingRoutes from './routes/bookings.js';
const app = express(); app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' })); app.use(express.json());
app.get('/api/health', (_req,res)=>res.json({ status:'ok', service:'gather-api' })); app.use('/api/auth',authRoutes); app.use('/api/events',eventRoutes); app.use('/api',bookingRoutes);
app.use((err,_req,res,_next)=>{ console.error(err); res.status(err.status || (err.code===11000?409:500)).json({ message:err.code===11000?'A record with this value already exists.':err.message || 'Something went wrong.' }); }); export default app;
