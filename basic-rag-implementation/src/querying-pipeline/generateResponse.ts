import OpenAI from "openai";
import "dotenv/config";

export const generateLLMResponse = async(query: string, context:any) => {
    const openAi = new OpenAI({
        apiKey: process.env.OPEN_AI_API_KEY,
    });

    try {
        const response = await openAi.responses.create({
            model: 'gpt-6-luna',
            reasoning: { effort: 'medium' },   // less "thinking" = cheaper, faster
            instructions:
                `
                    Answer using only the provided context.
                    Do not try and search anything beyond the context provided to you.
                    If there is something that is not covered in the context provided,
                    ploitely mention "The query is outside the scope of the provided knowledge base."
                    Always mention the source document and the paragraph where the information is being retrieved from.
                    If the information is being sourced from multiple paragraphs, mention those multiple paragraphs.
                    Quote the source document and paragraphs only if you find the relevant information else,
                    do not mention the document and paragraph related detail.
                `,
            input: `Question: ${query}, Context: ${context}`,
        });

        console.log(query);

        return response;
    } catch (error) {
        console.error('Error while generating a response from the LLM', error);
    }
}
