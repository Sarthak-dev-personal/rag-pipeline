import { randomUUID } from "crypto";

export const createPointsForDB = (
    embeddings: any,
    chunks: string[],
    filePath: string,
) => {
    return chunks.map(
        (chunk, index) => {
            return {
                id: randomUUID(),
                vector: embeddings[index].data[0].embedding,
                payload: {
                    text: chunk,
                    filePath,
                    paragraphIndex: index + 1,
                }
            };
        },
    );
}
