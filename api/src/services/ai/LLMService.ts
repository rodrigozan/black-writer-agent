import { ChatOllama } from "@langchain/community/chat_models/ollama";

export const llm = new ChatOllama({
    baseUrl: "http://localhost:11434", // Default Ollama local URL
    model: "llama3", // Can be configured via env
    temperature: 0.7,
});

export const getLLM = (modelName: string = "llama3", temperature: number = 0.7) => {
    return new ChatOllama({
        baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
        model: modelName,
        temperature: temperature,
    });
};
