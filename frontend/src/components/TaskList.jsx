import React, { useState } from 'react';
import { CheckSquare, Calendar, User, Edit2, Save, X } from 'lucide-react';

const TaskList = ({ tasks, onUpdate }) => {
    const [editingIndex, setEditingIndex] = useState(-1);
    const [editForm, setEditForm] = useState({});

    if (!tasks || tasks.length === 0) return null;

    const getPriorityColor = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high': return 'bg-red-100 text-red-800 border-red-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const handleEdit = (index, task) => {
        setEditingIndex(index);
        setEditForm({ ...task });
    };

    const handleCancel = () => {
        setEditingIndex(-1);
        setEditForm({});
    };

    const handleSave = (index) => {
        const newTasks = [...tasks];
        newTasks[index] = editForm;
        onUpdate(newTasks);
        setEditingIndex(-1);
    };

    const handleChange = (e, field) => {
        setEditForm({ ...editForm, [field]: e.target.value });
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all hover:shadow-xl h-full">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
                <div className="flex items-center text-white">
                    <CheckSquare className="w-5 h-5 mr-2" />
                    <h3 className="text-lg font-bold">Action Items</h3>
                </div>
            </div>
            <div className="p-0">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Task</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Details</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tasks.map((task, index) => (
                                <tr key={index} className="hover:bg-gray-50 transition-colors">
                                    {editingIndex === index ? (
                                        <>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="text"
                                                    value={editForm.task_title}
                                                    onChange={(e) => handleChange(e, 'task_title')}
                                                    className="w-full p-1 border rounded text-sm mb-1"
                                                    placeholder="Title"
                                                />
                                                <input
                                                    type="text"
                                                    value={editForm.category}
                                                    onChange={(e) => handleChange(e, 'category')}
                                                    className="w-full p-1 border rounded text-xs"
                                                    placeholder="Category"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <textarea
                                                    value={editForm.description}
                                                    onChange={(e) => handleChange(e, 'description')}
                                                    className="w-full p-1 border rounded text-sm mb-1"
                                                    rows="2"
                                                    placeholder="Description"
                                                />
                                                <div className="flex gap-1">
                                                    <input
                                                        type="text"
                                                        value={editForm.owner}
                                                        onChange={(e) => handleChange(e, 'owner')}
                                                        className="w-1/2 p-1 border rounded text-xs"
                                                        placeholder="Owner"
                                                    />
                                                    <input
                                                        type="date"
                                                        value={editForm.edd}
                                                        onChange={(e) => handleChange(e, 'edd')}
                                                        className="w-1/2 p-1 border rounded text-xs"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <select
                                                    value={editForm.priority}
                                                    onChange={(e) => handleChange(e, 'priority')}
                                                    className="p-1 border rounded text-xs"
                                                >
                                                    <option value="High">High</option>
                                                    <option value="Medium">Medium</option>
                                                    <option value="Low">Low</option>
                                                </select>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end space-x-2">
                                                    <button onClick={handleCancel} className="text-gray-500 hover:text-gray-700"><X className="w-4 h-4" /></button>
                                                    <button onClick={() => handleSave(index)} className="text-green-600 hover:text-green-800"><Save className="w-4 h-4" /></button>
                                                </div>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-semibold text-gray-900">{task.task_title}</div>
                                                <div className="text-xs text-gray-500 mt-1">{task.category}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-600 mb-2 whitespace-normal break-words">{task.description}</p>
                                                <div className="flex items-center space-x-4 text-xs text-gray-500">
                                                    <div className="flex items-center">
                                                        <User className="w-3 h-3 mr-1" />
                                                        {task.owner || "Unassigned"}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Calendar className="w-3 h-3 mr-1" />
                                                        Due: {task.edd}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getPriorityColor(task.priority)}`}>
                                                    {task.priority}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button onClick={() => handleEdit(index, task)} className="text-gray-400 hover:text-blue-600">
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TaskList;
