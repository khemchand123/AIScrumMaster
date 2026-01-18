import React, { useEffect } from 'react';
import { CheckCircle, X, Mail, Calendar, FileText, CheckSquare } from 'lucide-react';

const SuccessModal = ({ isOpen, onClose, data }) => {
    if (!isOpen) return null;

    // Prevent scrolling when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 backdrop-blur-sm transition-opacity" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
                <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-md animate-in fade-in zoom-in duration-300">
                    <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <div className="mx-auto flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-green-100 mb-6">
                                <CheckCircle className="h-10 w-10 text-green-600" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-2" id="modal-title">Success!</h3>
                            <p className="text-gray-600 mb-8">
                                Your meeting analysis has been processed and actions have been executed successfully.
                            </p>

                            <div className="w-full space-y-4 text-left mb-8">
                                <div className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-100">
                                    <div className="flex-shrink-0 bg-blue-100 p-2 rounded-full mr-4">
                                        <Mail className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Emails Sent</p>
                                        <p className="text-xs text-gray-500">To {data?.recipients?.length || 0} recipients</p>
                                    </div>
                                </div>

                                <div className="flex items-center p-3 bg-purple-50 rounded-lg border border-purple-100">
                                    <div className="flex-shrink-0 bg-purple-100 p-2 rounded-full mr-4">
                                        <Calendar className="w-5 h-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Calendar Events</p>
                                        <p className="text-xs text-gray-500">{data?.calendarEvents?.length || 0} events created</p>
                                    </div>
                                </div>

                                <div className="flex items-center p-3 bg-orange-50 rounded-lg border border-orange-100">
                                    <div className="flex-shrink-0 bg-orange-100 p-2 rounded-full mr-4">
                                        <CheckSquare className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Action Items</p>
                                        <p className="text-xs text-gray-500">{data?.tasks?.length || 0} tasks assigned</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="inline-flex w-full justify-center rounded-xl bg-indigo-600 px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 sm:ml-3 sm:w-auto transition-transform hover:scale-105"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuccessModal;
