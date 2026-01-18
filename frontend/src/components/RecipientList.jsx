import React, { useState, useEffect } from 'react';
import UserService from '../services/user.service';
import { Trash2, Plus } from 'lucide-react';

const RecipientList = () => {
    const [recipients, setRecipients] = useState([]);
    const [newEmail, setNewEmail] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRecipients();
    }, []);

    const loadRecipients = async () => {
        try {
            const response = await UserService.getRecipients();
            setRecipients(response.data);
        } catch (error) {
            console.error("Failed to load recipients", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newEmail) return;
        try {
            const response = await UserService.addRecipient(newEmail);
            setRecipients(response.data);
            setNewEmail('');
        } catch (error) {
            console.error("Failed to add recipient", error);
        }
    };

    const handleRemove = async (email) => {
        try {
            const response = await UserService.removeRecipient(email);
            setRecipients(response.data);
        } catch (error) {
            console.error("Failed to remove recipient", error);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Email Recipients</h3>

            <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-2 mb-4">
                <input
                    type="email"
                    placeholder="Enter email address"
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    required
                />
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center w-full sm:w-auto"
                >
                    <Plus className="w-4 h-4 mr-1" /> Add
                </button>
            </form>

            {loading ? (
                <p className="text-gray-500">Loading...</p>
            ) : (
                <ul className="divide-y divide-gray-200">
                    {recipients.map((email) => (
                        <li key={email} className="py-3 flex justify-between items-center">
                            <span className="text-gray-700">{email}</span>
                            <button
                                onClick={() => handleRemove(email)}
                                className="text-red-500 hover:text-red-700"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </li>
                    ))}
                    {recipients.length === 0 && (
                        <p className="text-gray-500 text-sm italic">No recipients added yet.</p>
                    )}
                </ul>
            )}
        </div>
    );
};

export default RecipientList;
