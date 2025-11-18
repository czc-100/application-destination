import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Adjust the URL as needed

export interface UserStatus {
    id: number;
    status: string;
}

export const fetchUserStatus = async (userId: number): Promise<UserStatus | null> => {
    try {
        const response = await axios.get(`${API_URL}/user-status/${userId}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error fetching user status:', error.response?.data || error.message);
        } else {
            console.error('Unexpected error:', error);
        }
        return null;
    }
};

export const updateUserStatus = async (userId: number, status: string): Promise<boolean> => {
    try {
        await axios.post(`${API_URL}/user-status`, { userId, status });
        return true;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error updating user status:', error.response?.data || error.message);
        } else {
            console.error('Unexpected error:', error);
        }
        return false;
    }
};