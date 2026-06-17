const fetchNotifications = require('./services/notificationService');
const logger = require('./middleware/logger');
const calculatePriority = require('./utils/priorityCalculator');

async function run() {
    try {
        logger("Application started");

        const data = await fetchNotifications();

        const processed = data.notifications.map(calculatePriority);

        // Sort by score (highest priority first)
        processed.sort((a, b) => b.score - a.score);

        console.log("\nProcessed Notifications:\n");

        processed.forEach(notification => {
            console.log(notification);
        });

    } catch (error) {
        console.error("Failed to fetch notifications:", error.message);
    }
}

run();