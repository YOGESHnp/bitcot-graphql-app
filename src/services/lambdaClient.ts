import { LambdaClient, InvokeCommand } from "@aws-sdk/client-lambda";

const lambdaClient = new LambdaClient({
  region: "ap-south-1",

  endpoint: "http://127.0.0.1:3001",

  // Dummy credentials for local SAM invocation.
  // These are not real AWS credentials.
  credentials: {
    accessKeyId: "local",
    secretAccessKey: "local",
  },
});

export interface Task {
  id: string;
  title: string;
  status: string;
}

export const getTasks = async (): Promise<Task[]> => {
  const command = new InvokeCommand({
    FunctionName: "GetTasksFunction",
    InvocationType: "RequestResponse",
  });

  const response = await lambdaClient.send(command);

  if (!response.Payload) {
    throw new Error("Lambda returned an empty response");
  }

  const payload = new TextDecoder().decode(response.Payload);

  return JSON.parse(payload) as Task[];
};

export const createTask = async (title: string): Promise<Task> => {
  const command = new InvokeCommand({
    FunctionName: "CreateTaskFunction",
    InvocationType: "RequestResponse",
    Payload: Buffer.from(JSON.stringify({ title })),
  });

  const response = await lambdaClient.send(command);

  if (!response.Payload) {
    throw new Error("Lambda returned an empty response");
  }

  const payload = new TextDecoder().decode(response.Payload);

  return JSON.parse(payload) as Task;
};
