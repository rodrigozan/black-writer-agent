import mongoose, { Schema, Document } from 'mongoose';

export interface IWriter extends Document {
    name: string;
    email: string;
    createdAt: Date;
}

const WriterSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
}, { timestamps: true });

export default mongoose.model<IWriter>('Writer', WriterSchema);
