const prisma = require('../config/db');

/**
 * Create a new notification
 * @param {string} userId 
 * @param {string} type 
 * @param {string} message 
 */
exports.createNotification = async (userId, type, message) => {
  return await prisma.notification.create({
    data: {
      userId,
      type,
      message,
    }
  });
};

/**
 * Get all notifications for a user
 * @param {string} userId 
 */
exports.getUserNotifications = async (userId) => {
  return await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  });
};
