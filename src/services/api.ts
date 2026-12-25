
const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function checkBackendHealth() {

    if (!API_URL) {
        throw new Error('Backend API URL is not configured.');
    }

    const response = await fetch(`${API_URL}/health`);

    if (!response.ok) {
        throw new Error(`Backend error: ${response.status}`);
    }

    return response.json();
}


export async function testBackendConnection() {
    try {
        const data = await checkBackendHealth();
        console.log('LifeOS Backend Connected:', data);
        return true;
    } catch (error) {
        console.error('LifeOS Backend Connection Failed:', error);
        return false;
    }
}