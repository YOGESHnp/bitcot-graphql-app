export const typeDefs = `#graphql
  type Task {
    id: ID!
    title: String!
    status: String!
  }

  type Query {
    hello: String!
    getTasks: [Task!]!
  }

  type Mutation {
    createTask(title: String!): Task!
  }
`;
