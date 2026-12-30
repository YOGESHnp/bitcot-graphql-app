import { getTasks, createTask } from "../services/lambdaClient.js";

export const resolvers = {
  Query: {
    hello: () => "Hello World from AWS GraphQL!",

    getTasks: async () => {
      return await getTasks();
    },
  },

  Mutation: {
    createTask: async (_: unknown, args: { title: string }) => {
      return await createTask(args.title);
    },
  },
};
