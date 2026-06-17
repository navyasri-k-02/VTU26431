const weights = {
    Placement: 3,
    Result: 2,
    Event: 1
};

function calculatePriority(notification) {
    const typeWeight = weights[notification.Type] || 0;

    // Convert Timestamp to milliseconds
    const timestamp = new Date(
        notification.Timestamp.replace(' ', 'T')
    ).getTime();

    return {
        ...notification,
        score: typeWeight * 1000000000 - timestamp
    };
}

module.exports = calculatePriority;