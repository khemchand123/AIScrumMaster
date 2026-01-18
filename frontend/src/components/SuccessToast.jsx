import React, { useEffect } from 'react';
import { CheckCircle, X, Mail, Calendar, CheckSquare } from 'lucide-react';

const SuccessToast = ({ isOpen, onClose, data }) => {
    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000); // Auto-close after 5 seconds
            return () => clearTimeout(timer);
        }
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 w-full max-w-sm bg-white rounded-lg shadow-2xl border border-green-100 transform transition-all animate-in slide-in-from-bottom-5 duration-300">
            <div className="p-4">
                <div className="flex items-start">
                    <div className="flex-shrink-0 pt-0.5">
                        <CheckCircle className="h-10 w-10 text-green-500" />
                    </div>
                    <div className="ml-3 w-0 flex-1 pt-0.5">
                        <p className="text-sm font-bold text-gray-900">Success!</p>
                        <p className="mt-1 text-sm text-gray-500">
                            Actions executed successfully.
                        </p>
                        <div className="mt-3 flex space-x-4">
                            <div className="flex items-center text-xs text-gray-500">
                                <Mail className="w-3 h-3 mr-1 text-blue-500" />
                                {data?.recipients?.length || 0} Sent
                            </div>
                            <div className="flex items-center text-xs text-gray-500">
                                <Calendar className="w-3 h-3 mr-1 text-purple-500" />
                                {data?.calendarEvents?.length || 0} Events
                            </div>
                            <div className="flex items-center text-xs text-gray-500">
                                <CheckSquare className="w-3 h-3 mr-1 text-orange-500" />
                                {data?.tasks?.length || 0} Tasks
                            </div>
                        </div>
                    </div>
                    <div className="ml-4 flex-shrink-0 flex">
                        <button
                            className="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            onClick={onClose}
                        >
                            <span className="sr-only">Close</span>
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="bg-green-50 px-4 py-2 rounded-b-lg border-t border-green-100">
                <p className="text-xs text-green-700 font-medium text-center">
                    All systems go! 🚀
                </p>
            </div>
        </div>
    );
};

export default SuccessToast;
