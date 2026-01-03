import { Request, Response } from 'express';
import { askConsultant } from '../services/ai/AgentService';

export const chat = async (req: Request, res: Response) => {
    try {
        const { question, context } = req.body;

        if (!question) {
            return res.status(400).json({ error: 'Question is required' });
        }

        const answer = await askConsultant(question, context);

        res.json({ answer });
    } catch (error) {
        console.error('Error in consultant chat:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
