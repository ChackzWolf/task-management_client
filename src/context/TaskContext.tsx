// src/context/TaskContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, TaskStats } from '../models/Task';
import { getTasks, createTask, updateTask, deleteTask } from '../services/task.service';
import { useAuth } from './AuthContext';

interface TaskContextType {
    tasks: Task[];
    stats: TaskStats | null;
    isLoading: boolean;
    error: string | null;
    addTask: (task: Omit<Task, '_id' | 'createdAt' | 'userId'>) => Promise<void>;
    updateTask: (id: string, task: Partial<Task>) => Promise<void>;
    removeTask: (id: string) => Promise<void>;
    refreshTasks: () => Promise<void>;
    refreshStats: () => Promise<void>;
    clearError: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTask = () => {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error('useTask must be used within a TaskProvider');
    }
    return context;
};

interface TaskProviderProps {
    children: ReactNode;
}


export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [stats, setStats] = useState<TaskStats | null>(null);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const { user, isAuthenticated } = useAuth();



    // Load initial tasks when authenticated
    useEffect(() => {

        console.log('trig2')

        if (isAuthenticated) {
            refreshTasks();
            console.log('not')

        } else {
            console.log('else')
            setTasks([]);
            setStats(null);
        }
    }, [isAuthenticated]);

    const refreshTasks = async () => {
        if (!isAuthenticated) return;

        // setIsLoading(true);
        setError(null);
        try {
            const fetchedTasks = await getTasks();
            setTasks(fetchedTasks);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch tasks');
        } finally {
            setIsLoading(false);
        }
    };


    const refreshStats = async () => {
        if (!isAuthenticated) return;

        try {
            // const fetchedStats = await getTaskStats();
            // setStats(fetchedStats);
        } catch (err) {
            console.error('Failed to fetch task stats', err);
        }
    };

    
    const addTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'userId'>) => {
        setIsLoading(true);
        setError(null);
        try {
            console.log(user, 'user ')
            if (!user?.id) throw new Error('User not authenticated');

            const newTask: Omit<Task, 'id'> = {
                ...taskData,
                createdAt: new Date(),
                userId: user.id
            };

            const response = await createTask(newTask);

            console.log('response,', response)
            setTasks(prevTasks => [...prevTasks, newTask]);

            console.log(response, 'seeeeee response')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add task');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const editTask = async (id: string, taskData: Partial<Task>) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await updateTask(id, taskData);
            console.log(response, 'edit task response')
            const updatedTask = response
            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task._id === updatedTask._id ? updatedTask : task
                )
            );
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update task');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const removeTask = async (id: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await deleteTask(id);
            console.log(response, 'remove rtaks response')
            const deletedTaskId = id
            setTasks((prevTasks) => {
                if (!prevTasks.find((task) => task._id === deletedTaskId)) {
                    return prevTasks;
                }
                return prevTasks.filter((task) => task._id !== deletedTaskId);
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete task');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    };

    const value = {
        tasks,
        stats,
        isLoading,
        error,
        addTask,
        updateTask: editTask,
        removeTask,
        refreshTasks,
        refreshStats,
        clearError
    };

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};