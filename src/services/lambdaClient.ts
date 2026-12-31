import { LambdaClient, InvokeCommand } from "@aws-sdk/client-lambda";

// AWS region
const region = process.env.AWS_REGION || "ap-south-1";

// Local SAM endpoint
const lambdaEndpoint = process.env.LAMBDA_ENDPOINT;

// Create Lambda client
const lambdaClient = new LambdaClient({
  region,

  ...(lambdaEndpoint
    ? {
        endpoint: lambdaEndpoint,
        credentials: {
          accessKeyId: "local",
          secretAccessKey: "local",
        },
      }
    : {}),
});

export interface Task {
  id: string;
  title: string;
  status: string;
}

// Read function name from environment
const getFunctionName = (variable: string): string => {
  const functionName = process.env[variable];

  if (!functionName) {
    throw new Error(`Missing environment variable: ${variable}`);
  }

  return functionName;
};

// Common Lambda invocation handler
const invokeLambda = async <T>(
  functionName: string,
  payload?: Record<string, unknown>,
): Promise<T> => {
  const command = new InvokeCommand({
    FunctionName: functionName,
    InvocationType: "RequestResponse",
    ...(payload && {
      Payload: Buffer.from(JSON.stringify(payload)),
    }),
  });

  const response = await lambdaClient.send(command);

  if (!response.Payload) {
    throw new Error(`Lambda ${functionName} returned an empty response`);
  }

  const responsePayload = new TextDecoder().decode(response.Payload);

  if (response.FunctionError) {
    throw new Error(
      `Lambda ${functionName} execution failed: ${responsePayload}`,
    );
  }

  try {
    return JSON.parse(responsePayload) as T;
  } catch {
    throw new Error(
      `Lambda ${functionName} returned invalid JSON: ${responsePayload}`,
    );
  }
};

// Get all tasks
export const getTasks = async (): Promise<Task[]> => {
  return invokeLambda<Task[]>(getFunctionName("GET_TASKS_FUNCTION_NAME"));
};

// Create a task
export const createTask = async (title: string): Promise<Task> => {
  return invokeLambda<Task>(getFunctionName("CREATE_TASK_FUNCTION_NAME"), {
    title,
  });
};
