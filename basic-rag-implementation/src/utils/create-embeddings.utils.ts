import "dotenv/config";

import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPEN_AI_API_KEY,
});

export const createEmbeddingsUtils = async (chunks: string[]) => {
    return await Promise.all(
        chunks.map(
        async chunk => {
            return await openai.embeddings.create({
                model: "text-embedding-3-small",
                input: chunk,
                encoding_format: "float",
                dimensions: 1536 // This is the default and recommended dimmension by for the model used. For the large model of open AI the default value is 3072.
            });
        }
    ));
}
