import { QdrantClient } from "@qdrant/js-client-rest"
import "dotenv/config";

export const retrieveChunks = async (embedding: any): Promise<any[]> => {
    const client = new QdrantClient({
        url: process.env.QDRANT_CLUSTER_END_POINT,
        apiKey: process.env.QDRANT_API_Key,
    })

    try {
        const relevantChunks = await client.query('wiki_collection', {
            query: embedding.data[0].embedding,
            with_payload: true,
            limit: 3,
            score_threshold: 0.5,
        });

        if (!relevantChunks || !relevantChunks.points || !relevantChunks.points.length) {
            console.log("No relevant information for your query found in our Knowledge Base! Please try something else.");

            return [];
        }

        return relevantChunks.points;
    } catch (error) {
        console.error('Error fetching relevant chunks from the DB', error);
    }

    return [];
}
