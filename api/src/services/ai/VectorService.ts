import { OllamaEmbeddings } from "@langchain/community/embeddings/ollama";

export const getEmbeddingsModel = () => {
    return new OllamaEmbeddings({
        model: "llama3", // or "nomic-embed-text"
        baseUrl: "http://localhost:11434",
    });
};

export const generateEmbedding = async (text: string): Promise<number[]> => {
    const embeddings = getEmbeddingsModel();
    const vector = await embeddings.embedQuery(text);
    return vector;
};

export const generateDocumentEmbeddings = async (documents: string[]): Promise<number[][]> => {
    const embeddings = getEmbeddingsModel();
    return await embeddings.embedDocuments(documents);
}
