import { createInterface } from "readline/promises";

import {
    stdin,
    stdout,
} from "process";

import { createEmbeddings } from "./createQueryEmbeddings.ts";
import { retrieveChunks } from "./retrieveChunks.ts";
import { createContextForLLMs } from "./createContextForLLM.ts";
import { generateLLMResponse } from "./generateResponse.ts";

const generateRagResponse = async (query: string) => {
    let relevantChunks: any[] = [];
    let createdContext: any;

    const [embedding] = await createEmbeddings([query]);

    if (embedding) {
        relevantChunks = await retrieveChunks(embedding);
    }

    if (relevantChunks.length) {
        createdContext = createContextForLLMs(relevantChunks);
    }

    if (createdContext) {
        const response = await generateLLMResponse(query, createdContext);

        console.log(response?.output_text);
    }
}

const getUserQuery = async () => {
    const readLine = createInterface(
        { input: stdin, output: stdout },
    );

    const query = await readLine.question("Please enter your query here? \n");

    if (query?.length) {
        generateRagResponse(query);

        readLine.close();
    }
}

getUserQuery();
