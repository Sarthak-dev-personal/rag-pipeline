export const createChunks = (loadedDocument: string) => {
    return loadedDocument
        .trim()
        .split("\n\n").map(
            splittedChunks => splittedChunks.trim(),
        ).filter(
            splittedChunk => splittedChunk.length > 0,
        );
}
