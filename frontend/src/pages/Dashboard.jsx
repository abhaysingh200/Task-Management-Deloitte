import { useState, useEffect } from 'react';
import api from '../api';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [assignedFilter, setAssignedFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  
  const role = localStorage.getItem('role');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      let url = '/tasks';
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (assignedFilter) params.append('assignedTo', assignedFilter);
      
      if (params.toString()) {
        url += '?' + params.toString();
      }
      
      const response = await api.get(url);
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    if (role === 'ADMIN') {
      try {
        const response = await api.get('/users');
        setUsers(response.data);
      } catch (err) {
        console.error('Failed to load users');
      }
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, [statusFilter, assignedFilter]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleUpdateStatus = async (task, newStatus) => {
    try {
      await api.put(`/tasks/${task.id}`, {
        title: task.title,
        status: newStatus
      });
      fetchTasks();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const openCreateModal = () => {
    setCurrentTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const renderStatus = (status) => {
    const colors = {
      TODO: 'bg-gray-200 text-gray-800',
      IN_PROGRESS: 'bg-blue-200 text-blue-800',
      DONE: 'bg-green-200 text-green-800'
    };
    return <span className={`px-2 py-1 rounded text-xs font-bold ${colors[status] || colors.TODO}`}>{status.replace('_', ' ')}</span>;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button 
          onClick={openCreateModal}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Create Task
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow mb-6 flex space-x-4">
        <div>
          <label className="text-sm font-bold mr-2">Status:</label>
          <select 
            value={statusFilter} 
            onChange={e => setStatusFilter(e.target.value)}
            className="border rounded px-2 py-1"
          >
            <option value="">All</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>
        {role === 'ADMIN' && (
          <div>
            <label className="text-sm font-bold mr-2">Assignee:</label>
            <select 
              value={assignedFilter} 
              onChange={e => setAssignedFilter(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="">All</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <p>Loading tasks...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : tasks.length === 0 ? (
        <div className="bg-white p-8 rounded shadow text-center text-gray-500">
          No tasks found matching your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <div key={task.id} className="bg-white p-4 rounded-lg shadow relative flex flex-col">
              <div className="mb-2 flex justify-between items-start">
                <h3 className="text-xl font-bold truncate pr-4">{task.title}</h3>
                {renderStatus(task.status)}
              </div>
              <p className="text-gray-600 text-sm mb-4 flex-grow">{task.description || 'No description'}</p>
              
              <div className="text-xs text-gray-500 mb-4">
                <p>Assigned to: <span className="font-semibold">{task.assignedTo ? task.assignedTo.name : 'Unassigned'}</span></p>
                <p>Created by: {task.createdBy?.name}</p>
              </div>

              <div className="mt-auto flex justify-between items-center border-t pt-3">
                <select 
                  className="text-xs border rounded px-1 py-1"
                  value={task.status}
                  onChange={(e) => handleUpdateStatus(task, e.target.value)}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
                
                <div className="space-x-2">
                  <button onClick={() => openEditModal(task)} className="text-blue-600 hover:underline text-sm font-semibold">Edit</button>
                  {role === 'ADMIN' && (
                    <button onClick={() => handleDelete(task.id)} className="text-red-600 hover:underline text-sm font-semibold">Delete</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <TaskModal 
          task={currentTask} 
          users={users} 
          onClose={() => setIsModalOpen(false)} 
          onSaved={() => { setIsModalOpen(false); fetchTasks(); }}
        />
      )}
    </div>
  );
};

export default Dashboard;
