import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import AudioRecorder from '../components/AudioRecorder';
import TranscriptEditor from '../components/TranscriptEditor';
import MeetingMinutes from '../components/MeetingMinutes';
import TaskList from '../components/TaskList';
import CalendarEvents from '../components/CalendarEvents';
import RecipientList from '../components/RecipientList';
import ProfileDropdown from '../components/ProfileDropdown';
import N8nService from '../services/n8n.service';
import AnalyticsService from '../services/analytics.service';
import UserService from '../services/user.service';
import SuccessToast from '../components/SuccessToast';

const Dashboard = () => {
    const { currentUser, logout } = useContext(AuthContext);
    const [transcript, setTranscript] = useState('');
    const [rawTranscript, setRawTranscript] = useState(null);
    const [analysisResults, setAnalysisResults] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [analytics, setAnalytics] = useState(null);
    const [showSuccessToast, setShowSuccessToast] = useState(false);
    const [successData, setSuccessData] = useState(null);

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {
        try {
            const response = await AnalyticsService.getAnalytics();
            setAnalytics(response.data);
        } catch (error) {
            console.error("Failed to load analytics", error);
        }
    };

    const handleRecordingComplete = async (audioBlob) => {
        setIsProcessing(true);
        setStatusMessage('Transcribing audio...');
        try {
            const response = await N8nService.transcribeAudio(audioBlob);
            setTranscript(response.data.text);
            setRawTranscript(response.data.raw);
            setStatusMessage('');

            // Update analytics
            await AnalyticsService.updateAnalytics({
                sessionsProcessed: 1,
                transcriptsGenerated: 1,
                momsGenerated: 0,
                tasksCreated: 0,
                eventsCreated: 0
            });
            loadAnalytics();

        } catch (error) {
            console.error("Transcription failed:", error);
            setStatusMessage('Transcription failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleAnalyze = async () => {
        if (!rawTranscript) {
            alert("No transcript data available for analysis. Please record audio first.");
            return;
        }

        setIsProcessing(true);
        setStatusMessage('Analyzing transcript...');
        try {
            const response = await N8nService.analyzeTranscript(rawTranscript);
            setAnalysisResults(response.data);
            setStatusMessage('');

            // Update analytics
            await AnalyticsService.updateAnalytics({
                sessionsProcessed: 0,
                transcriptsGenerated: 0,
                momsGenerated: 1,
                tasksCreated: response.data.tasks.length,
                eventsCreated: response.data.calendarEvents.length
            });
            loadAnalytics();

        } catch (error) {
            console.error("Analysis failed:", error);
            setStatusMessage('Analysis failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleSendToGoogle = async () => {
        if (!analysisResults) return;

        setIsProcessing(true);
        setStatusMessage('Sending to Google Tools...');
        try {
            // Fetch recipients first
            // Note: In a real app we might want to pass this as a prop or context, 
            // but fetching fresh list ensures accuracy.
            // We can assume RecipientList component manages the backend state, so we fetch from backend.
            // However, we don't have a direct method here. Let's import UserService.
            const userResponse = await UserService.getRecipients();
            const recipients = userResponse.data;

            const payload = {
                recipients: recipients,
                calender: analysisResults.calendarEvents,
                Task: analysisResults.tasks,
                MOM: analysisResults.minutesOfMeeting
            };

            await N8nService.triggerGoogleTools(payload);

            // Show success toast
            setSuccessData({
                recipients: recipients,
                calendarEvents: analysisResults.calendarEvents,
                tasks: analysisResults.tasks
            });
            setShowSuccessToast(true);
            setStatusMessage('');

        } catch (error) {
            console.error("Failed to send to Google Tools:", error);
            setStatusMessage('Failed to send. Please try again.');
            alert("Failed to send to Google Tools.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-gray-800">AI Scrum Assistant</h1>
                        </div>
                        <div className="flex items-center">
                            <ProfileDropdown />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Analytics Summary */}
                {analytics && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                        <div className="bg-white p-4 rounded-lg shadow text-center">
                            <p className="text-gray-500 text-xs uppercase">Sessions</p>
                            <p className="text-2xl font-bold text-blue-600">{analytics.sessionsProcessed}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow text-center">
                            <p className="text-gray-500 text-xs uppercase">Transcripts</p>
                            <p className="text-2xl font-bold text-green-600">{analytics.transcriptsGenerated}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow text-center">
                            <p className="text-gray-500 text-xs uppercase">MoMs</p>
                            <p className="text-2xl font-bold text-purple-600">{analytics.momsGenerated}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow text-center">
                            <p className="text-gray-500 text-xs uppercase">Tasks</p>
                            <p className="text-2xl font-bold text-orange-600">{analytics.tasksCreated}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow text-center">
                            <p className="text-gray-500 text-xs uppercase">Events</p>
                            <p className="text-2xl font-bold text-red-600">{analytics.eventsCreated}</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6">
                    {/* Section 1: Recording */}
                    <div className="flex justify-center">
                        <AudioRecorder onRecordingComplete={handleRecordingComplete} />
                    </div>

                    {/* Status Message */}
                    {isProcessing && (
                        <div className="text-center p-4 bg-blue-50 text-blue-700 rounded-lg animate-pulse">
                            {statusMessage}
                        </div>
                    )}

                    {/* Section 2: Transcript */}
                    {(transcript || isProcessing) && (
                        <TranscriptEditor
                            transcript={transcript}
                            setTranscript={setTranscript}
                            onProcess={handleAnalyze}
                        />
                    )}

                    {/* Section 3: Analysis Results */}
                    {analysisResults && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-1 md:col-span-2">
                                <MeetingMinutes
                                    minutes={analysisResults.minutesOfMeeting}
                                    onUpdate={(newMinutes) => setAnalysisResults({ ...analysisResults, minutesOfMeeting: newMinutes })}
                                />
                            </div>
                            <TaskList
                                tasks={analysisResults.tasks}
                                onUpdate={(newTasks) => setAnalysisResults({ ...analysisResults, tasks: newTasks })}
                            />
                            <CalendarEvents
                                events={analysisResults.calendarEvents}
                                onUpdate={(newEvents) => setAnalysisResults({ ...analysisResults, calendarEvents: newEvents })}
                            />
                        </div>
                    )}

                    {/* Section 4: Actions & Settings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <RecipientList />

                        {analysisResults && (
                            <div className="bg-white p-6 rounded-lg shadow-md mt-6 flex flex-col justify-center items-center">
                                <h3 className="text-lg font-semibold mb-4 text-gray-800">Finalize & Send</h3>
                                <p className="text-sm text-gray-600 mb-4 text-center">
                                    Review the generated content above. When ready, click below to send emails and create calendar events.
                                </p>
                                <button
                                    onClick={handleSendToGoogle}
                                    disabled={isProcessing}
                                    className="px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 font-bold shadow-lg transform transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                                >
                                    {isProcessing ? 'Processing...' : 'Send Emails & Invites'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <SuccessToast
                isOpen={showSuccessToast}
                onClose={() => setShowSuccessToast(false)}
                data={successData}
            />
        </div>
    );
};

export default Dashboard;
