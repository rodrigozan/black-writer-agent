import { getLLM } from "./LLMService";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";

// Basic Chain for Q&A
export const askConsultant = async (question: string, context?: string) => {
    const llm = getLLM();

    const systemTemplate = `You are an expert fiction writing consultant. Your goal is to help writers plan their books, develop characters, and plot outlines.
  Base your specific advice on the context provided if any.
  
  Context: {context}
  `;

    const prompt = ChatPromptTemplate.fromMessages([
        ["system", systemTemplate],
        ["user", "{question}"],
    ]);

    const chain = RunnableSequence.from([
        prompt,
        llm,
        new StringOutputParser(),
    ]);

    const response = await chain.invoke({
        question: question,
        context: context || "No specific project context provided.",
    });

    return response;
};
