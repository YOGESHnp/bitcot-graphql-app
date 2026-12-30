interface Task {
  id: string;
  title: string;
  status: string;
}

export const handler = async (): Promise<Task[]> => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "Deploy AWS infrastructure",
      status: "COMPLETED",
    },
    {
      id: "2",
      title: "Configure CI/CD pipeline",
      status: "PENDING",
    },
  ];

  return tasks;
};
