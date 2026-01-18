import api from './api';

const getRecipients = () => {
    return api.get('user/recipients');
};

const addRecipient = (email) => {
    return api.post('user/recipients', { email });
};

const removeRecipient = (email) => {
    return api.delete('user/recipients', { data: { email } });
};

export default {
    getRecipients,
    addRecipient,
    removeRecipient
};
