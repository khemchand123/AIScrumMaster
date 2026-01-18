import axios from 'axios';

// Replace with actual n8n webhook URLs
const TRANSCRIPTION_WEBHOOK = 'https://imworkflow.intermesh.net/webhook/transcribe-audio';
const ANALYSIS_WEBHOOK = 'https://imworkflow.intermesh.net/webhook/AISummarization';

const transcribeAudio = async (audioBlob) => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.mp3');

    try {
        const response = await axios.post(TRANSCRIPTION_WEBHOOK, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        // Parse response which is in format: [{ "speakerA": "text", "speakerB": "text" }]
        let formattedTranscript = "";
        let rawData = {};

        if (Array.isArray(response.data) && response.data.length > 0) {
            rawData = response.data[0];
            Object.entries(rawData).forEach(([speaker, text]) => {
                formattedTranscript += `${speaker}: ${text}\n\n`;
            });
        } else if (typeof response.data === 'object') {
            rawData = response.data;
            Object.entries(rawData).forEach(([speaker, text]) => {
                formattedTranscript += `${speaker}: ${text}\n\n`;
            });
        } else {
            formattedTranscript = typeof response.data === 'string' ? response.data : JSON.stringify(response.data);
            rawData = { "unknown": formattedTranscript };
        }

        return { data: { text: formattedTranscript, raw: rawData } };
    } catch (error) {
        console.error("Error in transcription webhook:", error);
        throw error;
    }
};

const analyzeTranscript = async (transcriptData) => {
    try {
        // transcriptData should be the raw object { speakerA: "text", ... }
        const response = await axios.post(ANALYSIS_WEBHOOK, transcriptData);

        // The API returns an array [{ calender: [], Task: [], MOM: [] }]
        if (Array.isArray(response.data) && response.data.length > 0) {
            const result = response.data[0];
            return {
                data: {
                    minutesOfMeeting: result.MOM || [],
                    tasks: result.Task || [],
                    calendarEvents: result.calender || [] // Note: API uses 'calender'
                }
            };
        }
        return { data: { minutesOfMeeting: [], tasks: [], calendarEvents: [] } };
    } catch (error) {
        console.error("Error in analysis webhook:", error);
        throw error;
    }
};

const GOOGLE_TOOLS_WEBHOOK = 'https://imworkflow.intermesh.net/webhook/google_tool_event';

const triggerGoogleTools = async (data) => {
    try {
        // data should include { recipients: [], calender: [], Task: [], MOM: [] }
        return await axios.post(GOOGLE_TOOLS_WEBHOOK, data);
    } catch (error) {
        console.error("Error in google tools webhook:", error);
        throw error;
    }
};

export default {
    transcribeAudio,
    analyzeTranscript,
    triggerGoogleTools
};
