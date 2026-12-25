import { readFile } from "fs/promises";

export const loadDocument = async(filePath: string) => {
    return await readFile(filePath, 'utf8');
}
