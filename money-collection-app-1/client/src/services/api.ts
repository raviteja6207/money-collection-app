import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const fetchCollections = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/collections`);
        return response.data;
    } catch (error) {
        console.error('Error fetching collections:', error);
        throw error;
    }
};

export const createCollection = async (collectionData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/collections`, collectionData);
        return response.data;
    } catch (error) {
        console.error('Error creating collection:', error);
        throw error;
    }
};

export const fetchReports = async (filters) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/reports`, { params: filters });
        return response.data;
    } catch (error) {
        console.error('Error fetching reports:', error);
        throw error;
    }
};