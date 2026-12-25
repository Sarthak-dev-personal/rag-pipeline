import { createEmbeddingsUtils } from "../utils/create-embeddings.utils.ts";

export const createEmbeddings = async(chunks: string[]) => {
    return await createEmbeddingsUtils(chunks);
}
