import API from "./axios";

export const createTask = async (payload) => {
  const { data } = await API.post("/tasks", payload);
  return data;
};

export const getManagerTasks = async () => {
  const { data } = await API.get("/tasks/manager");
  return data;
};

export const getEmployeeTasks = async () => {
  const { data } = await API.get("/tasks/employee");
  return data;
};

export const getMyTasks = async () => {
  const { data } = await API.get("/tasks/my-tasks");
  return data;
};

export const updateTaskStatus = async (taskId, payload) => {
  const { data } = await API.patch(`/tasks/${taskId}/status`, payload);
  return data;
};

export const useAllTasks = () =>
  useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const { data } = await API.get("/tasks");
      return data;
    },
  });

export const useMyTasks = () =>
  useQuery({
    queryKey: ["myTasks"],
    queryFn: async () => {
      const { data } = await API.get("/tasks/my-tasks");
      return data;
    },
  });

export const useUpdateTaskStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status, note }) => {
      const { data } = await API.patch(`/tasks/status/${id}`, {
        status,
        note,
      });
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      qc.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};