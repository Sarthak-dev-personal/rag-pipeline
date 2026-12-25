# Contains the changes for implementing the indexing phase of the Basic Rag Pipeline

# Various steps include
1. Document Loading (Reading the .txt file from the kb folder)
2. Chunking the loaded document on paragraph basis.
3. Passing the chunks to embedding model (Using Open AI text-embedding-3-small model).
4. Creating points out of those embeddings and inserting in the Qdrant DB.