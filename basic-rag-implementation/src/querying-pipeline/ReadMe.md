# Contains the changes for implementing the Querying phase of the Basic Rag Pipeline

# Various steps include
1. Creating a Query
2. Creating Vector Embeddings of that Query.
3. Retrieving relevant chunks from the Vector DB by passing those embeddings to the DB
4. Creating a full Context from the retrieved chunks.
5. Passing the entire Context to the LLM model.
6. Fetching the result.