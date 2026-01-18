import React from 'react';

const TranscriptEditor = ({ transcript, setTranscript, onProcess }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md mt-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Transcript</h3>
                <button
                    onClick={onProcess}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                    disabled={!transcript}
                >
                    Analyze Meeting
                </button>
            </div>
            <textarea
                className="w-full h-64 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Transcript will appear here after processing audio..."
            />
        </div>
    );
};

export default TranscriptEditor;
