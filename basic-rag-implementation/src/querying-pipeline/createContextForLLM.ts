/**
 * This file is responsible for creating the context for the LLM model to return the response.
 * The context includes
 *  1. User Query
 *  2. The instructions (System Prompt)
 *  3. The relevant chunks along with the pay load in the text format as LLMs understand text easily.
 * The chunks format will look something like below.
 * "File 'File: File Path' - Paragraph: 'Paragraph Name' - text"
 */

export const createContextForLLMs = (chunks: any[]) => {
    return chunks.map(
        chunk => {
            const { text, filePath, paragraphIndex } = chunk.payload;

            return `File: ${filePath} - Paragraph: ${paragraphIndex} - ${text}`;
        }
    ).join("\n\n");
}
