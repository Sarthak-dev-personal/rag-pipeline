import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

export const insertPointsInDB = async (points) => {
    const client = new QdrantClient({
        url: process.env.QDRANT_CLUSTER_END_POINT,
        apiKey: process.env.QDRANT_API_Key,
    })

    const { exists } = await client.collectionExists('wiki_collection');

    if (!exists) {
        try {
            await client.createCollection('wiki_collection', {
                vectors: {
                    size: 1536,
                    distance: 'Cosine'
                },
            });
        } catch (error) {
            console.error('Error while generating collection or while updating DB', error);
        }
    }

    await client.upsert('wiki_collection', {
        points,
    });
}
