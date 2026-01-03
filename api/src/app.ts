import express from 'express';
import cors from 'cors';
import { connectDB } from './config/database';
import consultantRoutes from './routes/consultant.routes';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.get('/', (req, res) => {
    res.send('Writer Agent API is running');
});

app.use('/api/consultant', consultantRoutes);

export default app;
