import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
    title: string;
    synopsis: string;
    genre: string;
    writerId: mongoose.Types.ObjectId;
    content: string; // Could be large text
}

const ProjectSchema: Schema = new Schema({
    title: { type: String, required: true },
    synopsis: { type: String },
    genre: { type: String },
    writerId: { type: Schema.Types.ObjectId, ref: 'Writer', required: true },
    content: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model<IProject>('Project', ProjectSchema);
