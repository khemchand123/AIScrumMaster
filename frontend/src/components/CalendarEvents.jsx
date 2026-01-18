import React, { useState } from 'react';
import { Calendar as CalendarIcon, Tag, Users, Edit2, Save, X } from 'lucide-react';

const CalendarEvents = ({ events, onUpdate }) => {
    const [editingIndex, setEditingIndex] = useState(-1);
    const [editForm, setEditForm] = useState({});

    if (!events || events.length === 0) return null;

    const handleEdit = (index, event) => {
        setEditingIndex(index);
        setEditForm({ ...event, participantsStr: event.participants.join(', ') });
    };

    const handleCancel = () => {
        setEditingIndex(-1);
        setEditForm({});
    };

    const handleSave = (index) => {
        const newEvents = [...events];
        const updatedEvent = { ...editForm, participants: editForm.participantsStr.split(',').map(s => s.trim()) };
        delete updatedEvent.participantsStr;
        newEvents[index] = updatedEvent;
        onUpdate(newEvents);
        setEditingIndex(-1);
    };

    const handleChange = (e, field) => {
        setEditForm({ ...editForm, [field]: e.target.value });
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all hover:shadow-xl h-full">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-4">
                <div className="flex items-center text-white">
                    <CalendarIcon className="w-5 h-5 mr-2" />
                    <h3 className="text-lg font-bold">Calendar Events</h3>
                </div>
            </div>
            <div className="p-6 space-y-4">
                {events.map((event, index) => (
                    <div key={index} className="flex flex-col sm:flex-row bg-blue-50 rounded-lg p-4 border border-blue-100 hover:shadow-md transition-shadow relative group">
                        {editingIndex === index ? (
                            <div className="w-full space-y-3">
                                <div className="flex gap-2">
                                    <input
                                        type="date"
                                        value={editForm.event_date}
                                        onChange={(e) => handleChange(e, 'event_date')}
                                        className="p-2 border rounded text-sm"
                                    />
                                    <input
                                        type="text"
                                        value={editForm.event_type}
                                        onChange={(e) => handleChange(e, 'event_type')}
                                        className="flex-1 p-2 border rounded text-sm"
                                        placeholder="Type"
                                    />
                                </div>
                                <input
                                    type="text"
                                    value={editForm.event_title}
                                    onChange={(e) => handleChange(e, 'event_title')}
                                    className="w-full p-2 border rounded font-bold text-gray-900"
                                    placeholder="Title"
                                />
                                <textarea
                                    value={editForm.notes}
                                    onChange={(e) => handleChange(e, 'notes')}
                                    className="w-full p-2 border rounded text-sm text-gray-600"
                                    rows="2"
                                    placeholder="Notes"
                                />
                                <input
                                    type="text"
                                    value={editForm.participantsStr}
                                    onChange={(e) => handleChange(e, 'participantsStr')}
                                    className="w-full p-2 border rounded text-xs"
                                    placeholder="Participants (comma separated)"
                                />
                                <div className="flex justify-end space-x-2">
                                    <button onClick={handleCancel} className="p-1 text-gray-500 hover:text-gray-700 bg-white rounded shadow-sm"><X className="w-4 h-4" /></button>
                                    <button onClick={() => handleSave(index)} className="p-1 text-green-600 hover:text-green-800 bg-white rounded shadow-sm"><Save className="w-4 h-4" /></button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleEdit(index, event)} className="text-gray-400 hover:text-blue-600">
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex-shrink-0 flex flex-col items-center justify-center bg-white rounded-lg p-3 border border-blue-100 shadow-sm w-full sm:w-20 mb-4 sm:mb-0 sm:mr-4">
                                    <span className="text-xs font-bold text-blue-500 uppercase">{new Date(event.event_date).toLocaleString('default', { month: 'short' })}</span>
                                    <span className="text-2xl font-bold text-gray-800">{new Date(event.event_date).getDate()}</span>
                                </div>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start pr-6">
                                        <h4 className="text-md font-bold text-gray-900">{event.event_title}</h4>
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                            <Tag className="w-3 h-3 mr-1" />
                                            {event.event_type}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1 mb-3">{event.notes}</p>
                                    <div className="flex items-center text-xs text-gray-500 space-x-4">
                                        <div className="flex items-center">
                                            <Users className="w-3 h-3 mr-1" />
                                            {event.participants.join(", ")}
                                        </div>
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

export default CalendarEvents;
