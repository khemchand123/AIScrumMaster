import React, { useState } from 'react';
import { FileText, User, CheckCircle, Edit2, Save, X } from 'lucide-react';

const MeetingMinutes = ({ minutes, onUpdate }) => {
    const [editingIndex, setEditingIndex] = useState(-1);
    const [editForm, setEditForm] = useState({});

    if (!minutes || minutes.length === 0) return null;

    const handleEdit = (index, item) => {
        setEditingIndex(index);
        setEditForm({ ...item });
    };

    const handleCancel = () => {
        setEditingIndex(-1);
        setEditForm({});
    };

    const handleSave = (index) => {
        const newMinutes = [...minutes];
        newMinutes[index] = editForm;
        onUpdate(newMinutes);
        setEditingIndex(-1);
    };

    const handleChange = (e, field) => {
        setEditForm({ ...editForm, [field]: e.target.value });
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all hover:shadow-xl">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4">
                <div className="flex items-center text-white">
                    <FileText className="w-5 h-5 mr-2" />
                    <h3 className="text-lg font-bold">Meeting Minutes</h3>
                </div>
            </div>
            <div className="p-6 space-y-6">
                {minutes.map((item, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-5 border border-gray-200 hover:border-purple-200 transition-colors relative group">
                        {editingIndex === index ? (
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    value={editForm.topic}
                                    onChange={(e) => handleChange(e, 'topic')}
                                    className="w-full p-2 border rounded font-bold text-gray-800"
                                    placeholder="Topic"
                                />
                                <textarea
                                    value={editForm.discussion_summary}
                                    onChange={(e) => handleChange(e, 'discussion_summary')}
                                    className="w-full p-2 border rounded text-sm text-gray-600"
                                    rows="3"
                                    placeholder="Summary"
                                />
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={editForm.decisions}
                                        onChange={(e) => handleChange(e, 'decisions')}
                                        className="flex-1 p-2 border rounded text-sm"
                                        placeholder="Decision"
                                    />
                                    <input
                                        type="text"
                                        value={editForm.owner}
                                        onChange={(e) => handleChange(e, 'owner')}
                                        className="w-1/3 p-2 border rounded text-sm"
                                        placeholder="Owner"
                                    />
                                </div>
                                <div className="flex justify-end space-x-2 mt-2">
                                    <button onClick={handleCancel} className="p-1 text-gray-500 hover:text-gray-700 bg-white rounded shadow-sm"><X className="w-4 h-4" /></button>
                                    <button onClick={() => handleSave(index)} className="p-1 text-green-600 hover:text-green-800 bg-white rounded shadow-sm"><Save className="w-4 h-4" /></button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleEdit(index, item)} className="text-gray-400 hover:text-blue-600">
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex justify-between items-start mb-3 pr-8">
                                    <h4 className="text-md font-bold text-gray-800">{item.topic}</h4>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                        <User className="w-3 h-3 mr-1" />
                                        {item.owner}
                                    </span>
                                </div>
                                <div className="mb-3">
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.discussion_summary}</p>
                                </div>
                                <div className="flex items-start bg-green-50 p-3 rounded-md">
                                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">Decision</span>
                                        <p className="text-sm text-gray-800 mt-1">{item.decisions}</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MeetingMinutes;
