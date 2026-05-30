// Generic helpers

/**
 * Paginates an array or prisma query result implicitly by supplying skip and take
 * @param {number} page 
 * @param {number} limit 
 * @returns {Object}
 */
exports.getPagination = (page = 1, limit = 10) => {
  const take = parseInt(limit, 10);
  const skip = (parseInt(page, 10) - 1) * take;
  return { skip, take };
};
