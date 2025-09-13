import React, { useState, useEffect } from 'react';
import { TaskStatus } from "../../models/Task"
import { useTask } from '../../context/TaskContext';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';

const TaskList: React.FC = () => {
  const { tasks, isLoading, error, refreshTasks } = useTask();

  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<{
    status: TaskStatus | 'ALL';
    search: string;
  }>({
    status: 'ALL',
    search: '',
  });




  useEffect(() => {
    refreshTasks();
  }, []);



  const handleAddClick = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilter((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const filteredTasks = tasks.filter((task) => {
    // Filter by status
    if (filter.status !== 'ALL' && task.status !== filter.status) {
      return false;
    }



    // Filter by search term
    if (
      filter.search &&
      !task.title.toLowerCase().includes(filter.search.toLowerCase()) &&
      !task.description.toLowerCase().includes(filter.search.toLowerCase())
    ) {
      return false;
    }

    return true;
  });
    console.log(filteredTasks.length, 'fitlerd task length', isLoading, 'isLoadin')
  return (
    <div className="bg-violet-200 rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#2e4c1b]">My Tasks</h2>
        <button
          onClick={handleAddClick}
          className="bg-violet-500 text-white px-4 py-2 rounded hover:bg-violet-600 cursor-pointer transition"
        >
          Add New Task
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-4">
        <div className="flex-1 min-w-[150px]">
          <label className="block text-sm font-medium text-[#35591b]  mb-1">Status</label>
          <select
            name="status"
            value={filter.status}
            onChange={handleFilterChange}
            className="w-full p-2 border border-violet-400 rounded "
          >
            <option value="ALL">All Statuses</option>
            <option value={TaskStatus.TODO}>To Do</option>
            <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
            <option value={TaskStatus.COMPLETED}>Completed</option>
          </select>
        </div>



        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium border-violet-400 mb-1">Search</label>
          <input
            type="text"
            name="search"
            value={filter.search}
            onChange={handleFilterChange}
            placeholder="Search tasks..."
            className="w-full p-2 border border-violet-400 text-[#35591b] rounded"
          />
        </div>
      </div>

      {isLoading && filteredTasks.length === 0 ? (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-950"></div>
        </div>
      ) : error ? (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4">
          {error}
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="text-center py-8 text-violet-500">
          {tasks.length === 0
            ? "You don't have any tasks yet. Click 'Add New Task' to get started."
            : "No tasks match your filters."}
        </div>
      ) : ( 
        <div className="space-y-4 ">
          {filteredTasks.map((task) => (
            <TaskItem key={task._id} task={task} />
          ))}
          {isLoading && (
                    <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-950"></div>
                  </div>
          )}
        </div>
      )}

      {showForm && <TaskForm onClose={handleCloseForm} />}
    </div>
  );
};

export default TaskList;