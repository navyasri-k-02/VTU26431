const axios = require('axios');
const logger = require('../middleware/logger');

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2dHUyNjQzMUB2ZWx0ZWNoLmVkdS5pbiIsImV4cCI6MTc4MTY4MjIxMywiaWF0IjoxNzgxNjgxMzEzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMTRkNTYzODItOGM0YS00MzA1LWE3ZGUtOWY2M2JiYWIwYmM2IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibmF2eWEgc3JpIiwic3ViIjoiZDllMjNlY2QtZmQyOS00ZjIxLTg5MjItMWQwMTUzYmM3YzU5In0sImVtYWlsIjoidnR1MjY0MzFAdmVsdGVjaC5lZHUuaW4iLCJuYW1lIjoibmF2eWEgc3JpIiwicm9sbE5vIjoidnR1MjY0MzEiLCJhY2Nlc3NDb2RlIjoianVGcGh2IiwiY2xpZW50SUQiOiJkOWUyM2VjZC1mZDI5LTRmMjEtODkyMi0xZDAxNTNiYzdjNTkiLCJjbGllbnRTZWNyZXQiOiJQVmJNeUpYYk55RXZmVW5QIn0.P5LczsVnGnpVR72qAqBqjNOLIaIz-s4zmBW2R9SRCqM";

async function fetchNotifications() {
    try {
        logger("Calling Notification API");

        const response = await axios.get(
            "http://4.224.186.213/evaluation-service/notifications",
            {
                headers: {
                    Authorization: `Bearer ${ACCESS_TOKEN}`
                }
            }
        );

        logger("Notification received");
        console.log(response.data);

        return response.data;

    } catch (error) {
        console.error(
            "API Error:",
            error.response?.status,
            error.response?.data || error.message
        );
        throw error;
    }
}

module.exports = fetchNotifications;