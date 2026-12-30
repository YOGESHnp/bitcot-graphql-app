import { getTasks } from "../services/lambdaClient.js";

export const resolvers = {
  Query: {
    hello: () => "Hello World from AWS GraphQL!",

    getTasks: async () => {
      return await getTasks();
    },
  },
};
