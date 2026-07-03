import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createTask,
  getManagerTasks,
  getEmployeeTasks,
  updateTaskStatus as updateTaskStatusApi,
} from "../api/taskApi";
import API from "../api/axios";

const useTasks = (type = "manager") => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data =
        type === "manager" ? await getManagerTasks() : await getEmployeeTasks();
      setTasks(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (payload) => {
    await createTask(payload);
    await fetchTasks();
  };

  const updateTaskStatus = async (taskId, payload) => {
    await updateTaskStatusApi(taskId, payload);
    await fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, [type]);

  return {
    tasks,
    loading,
    fetchTasks,
    addTask,
    updateTaskStatus,
  };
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
      const { data } = await API.patch(`/tasks/${id}/status`, {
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

export default useTasks;