import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API Documentation: http://localhost:${PORT}/api/docs (if enabled)`);
    console.log(`Test Consultant: POST http://localhost:${PORT}/api/consultant/chat`);
});
