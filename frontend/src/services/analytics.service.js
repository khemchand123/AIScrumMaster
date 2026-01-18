import api from './api';

const getAnalytics = () => {
    return api.get('analytics');
};

const updateAnalytics = (data) => {
    return api.post('analytics/update', data);
};

export default {
    getAnalytics,
    updateAnalytics
};
