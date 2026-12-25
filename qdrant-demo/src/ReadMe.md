Following are the steps performed so far in the project

1. NPM initialisation
2. Installation of @qdrant/js-client-rest package
3. Installation of @types/node package for TS compatibilty.
4. Add tsconfig.json file to provide types for node.
5. Install dotenv package to read secret values from the .env file.
6. Create a .env file to add secret keys that include API_KEY, and API_URL.
7. Run Git init
8. Add a git ignore file and add .env and node_modules folder to the git ignore.
9. Implement the indexing phase by going through the documentation available at qdrant.tech website.
10. Implement the searching by again going through the docs available at Qdrant's website.
11. We are using Qdrant cloud instead of going through the hassle of installing the DB in our machine.