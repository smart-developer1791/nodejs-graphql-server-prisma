import http from 'http';
import { graphql, buildSchema } from 'graphql';
import { prisma } from './prismaClient';

// ---------------------------
// GraphQL Schema Definition
// ---------------------------
// Defines GraphQL types, queries, and mutations.
// Note:
// - type User has many messages (1-to-many relation).
// - type Message references a User (foreign key).
// - Queries fetch users or a single user.
// - Mutations allow sending a message.
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    messages: [Message!]!
  }

  type Message {
    id: ID!
    message: String!
    timestamp: String!
    user: User!
  }

  type Query {
    hello: String!
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    sendMessage(message: String!, userId: ID!): Message!
  }
`);

// ---------------------------
// Resolvers using Prisma
// ---------------------------
// Root resolver map connecting GraphQL queries and mutations
// to database operations using Prisma Client.
const root = {
  // Simple hello query
  hello: () => 'Hello from GraphQL!',

  // Fetch all users with their messages
  users: async () => {
    return await prisma.user.findMany({ include: { messages: true } });
  },

  // Fetch a single user by ID with messages
  user: async ({ id }: { id: string }) => {
    return await prisma.user.findUnique({
      where: { id },
      include: { messages: true },
    });
  },

  // Create a new message linked to a user
  sendMessage: async ({ message, userId }: { message: string; userId: string }) => {
    return await prisma.message.create({
      data: { message, userId },
      include: { user: true },
    });
  },
};

// ---------------------------
// Embedded GraphiQL UI
// ---------------------------
// Minimal HTML page to test GraphQL API in the browser.
// Uses React and GraphiQL CDN bundles.
const graphiqlHTML = `
<!DOCTYPE html>
<html>
  <head>
    <title>Node.js GraphQL Server</title>
    <link href="https://unpkg.com/graphiql@2.2.0/graphiql.min.css" rel="stylesheet" />
  </head>
  <body style="margin:0; height:100vh;">
    <div id="graphiql" style="height:100vh;"></div>

    <script src="https://unpkg.com/react@18.2.0/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18.2.0/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/graphiql@2.2.0/graphiql.min.js"></script>

    <script>
      // GraphQL fetcher for GraphiQL
      const graphQLFetcher = graphQLParams =>
        fetch('/graphql', {
          method: 'post',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(graphQLParams),
        }).then(response => response.json());

      // Render GraphiQL UI
      ReactDOM.render(
        React.createElement(GraphiQL, { fetcher: graphQLFetcher }),
        document.getElementById('graphiql')
      );
    </script>
  </body>
</html>
`;

// ---------------------------
// Minimal HTTP server
// ---------------------------
// Handles GET for GraphiQL UI and POST for GraphQL API requests.
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    // Serve GraphiQL UI
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(graphiqlHTML);

  } else if (req.method === 'POST' && req.url === '/graphql') {
    // Handle GraphQL queries/mutations
    let body = '';
    req.on('data', chunk => (body += chunk.toString()));

    req.on('end', async () => {
      try {
        const { query, variables } = JSON.parse(body);
        const result = await graphql({
          schema,
          source: query,
          rootValue: root,
          variableValues: variables,
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
      } catch (err) {
        // Return error in JSON format
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: String(err) }));
      }
    });

  } else {
    // Handle 404
    res.writeHead(404);
    res.end();
  }
});

// ---------------------------
// Start server
// ---------------------------
// Runs on http://localhost:8080/
server.listen(8080, () => {
  console.log('🚀 Server running at http://localhost:8080/');
});
