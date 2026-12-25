import { loadDocument } from './indexing-pipeline/documentLoader.ts';
import { createChunks } from './indexing-pipeline/createChunks.ts';
import { createEmbeddings } from './indexing-pipeline/createEmbeddings.ts';
import { createPointsForDB } from './indexing-pipeline/createPoints.ts';
import { insertPointsInDB } from './indexing-pipeline/uploadInDb.ts';

const loadPointsInQdrantDb = async(filePath: string) => {
    let loadedDocument = '';
    let chunks: string[] = [];
    let embeddings = [];
    let points: any;

    try {
        loadedDocument = await loadDocument(filePath);
    } catch (error) {
        console.error('Error loading the document', error);
    }

    if (loadedDocument) {
        try {
            chunks = createChunks(loadedDocument);
        } catch (error) {
            console.error('Error creeating chunks after parsing the document', error);
        }
    }

    if (chunks.length) {
        try {
            embeddings = await createEmbeddings(chunks);
            /**
             * The actual vector embedding will be stored in embedding.data.
             * embedding.data's structure will look like [{object: 'embedding', embedding: [-0.045, ...]}, {object: 'embedding', embedding: [num1, num2.. 1536 dimmensions]}...]
             */
            embeddings.forEach(
                (embedding, index) => {
                    if (index === 0) {
                        console.log(embedding.data);
                    }
                }
            )
        } catch (error) {
            console.error('Error creating embeddings out of the provided chunks', error);
        }
    }

    if (embeddings?.length) {
        try {
            points = createPointsForDB(embeddings, chunks, filePath);
        } catch (error) {
            console.error('Error generating the vector points', error);
        }
    }

    if (points) {
        await insertPointsInDB(points);
    }
}

await loadPointsInQdrantDb('./src/indexing-pipeline/kb/altman.txt');
await loadPointsInQdrantDb('./src/indexing-pipeline/kb/musk.txt');
await loadPointsInQdrantDb('./src/indexing-pipeline/kb/dario.txt');
