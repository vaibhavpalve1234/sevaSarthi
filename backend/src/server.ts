import express from 'express';
import cors from 'cors';
import AppRoutes from './routes/AppRoutes';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', AppRoutes);

app.listen(PORT, () => {
    console.log(`Backend API running on http://localhost:${PORT}`);
});
