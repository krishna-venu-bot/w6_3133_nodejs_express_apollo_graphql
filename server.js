const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const cors = require("cors");

const typeDefs = require("./schema");
const resolvers = require("./resolvers");

async function startServer() {

  // Create Express app
  const app = express();

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Start Apollo Server
  await server.start();

  // Apply middleware
  app.use("/graphql", cors(), express.json(), expressMiddleware(server));

  // Default route
  app.get("/", (req, res) => {
    res.send("GraphQL Movie API is running 🚀");
  });

  // Start server
  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
  });
}

startServer();