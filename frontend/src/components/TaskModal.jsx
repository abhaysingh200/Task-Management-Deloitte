import { useState, useEffect } from 'react';
import api from '../api';

const TaskModal = ({ task, users, onClose, onSaved }) => {
  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description : '');
  const [status, setStatus] = useState(task ? task.status : 'TODO');
  const [assignedToId, setAssignedToId] = useState(task && task.assignedTo ? task.assignedTo.id : '');
  const [error, setError] = useState('');
  
  const role = localStorage.getItem('role');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title,
        description,
        status,
        assignedToId: assignedToId ? parseInt(assignedToId) : null
      };

      if (task) {
        await api.put(`/tasks/${task.id}`, payload);
      } else {
        await api.post('/tasks', payload);
      }
      onSaved();
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Failed to save task');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">{task ? 'Edit Task' : 'Create Task'}</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Title</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border rounded"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required 
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Description</label>
            <textarea 
              className="w-full px-3 py-2 border rounded"
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows="3"
            ></textarea>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Status</label>
            <select 
              className="w-full px-3 py-2 border rounded"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>
          </div>
          {role === 'ADMIN' && (
            <div className="mb-6">
              <label className="block text-sm font-bold mb-2">Assign To</label>
              <select 
                className="w-full px-3 py-2 border rounded"
                value={assignedToId}
                onChange={e => setAssignedToId(e.target.value)}
              >
                <option value="">Unassigned</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                ))}
              </select>
            </div>
          )}
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
