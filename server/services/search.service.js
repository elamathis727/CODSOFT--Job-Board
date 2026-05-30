const prisma = require('../config/db');
const { getPagination } = require('../utils/helpers');

/**
 * Search jobs based on filters
 */
exports.searchJobs = async (filters, pagination) => {
  const { keyword, type, location, category, salaryMin, salaryMax } = filters;
  const { skip, take } = getPagination(pagination.page, pagination.limit);

  const where = { status: 'ACTIVE' };

  if (keyword) {
    where.title = { search: keyword.split(' ').join(' & ') };
  }
  if (type) {
    where.type = type;
  }
  if (location) {
    where.location = { contains: location, mode: 'insensitive' };
  }
  if (category) {
    where.category = { contains: category, mode: 'insensitive' };
  }
  if (salaryMin) {
    where.salaryMin = { gte: parseInt(salaryMin, 10) };
  }
  if (salaryMax) {
    where.salaryMax = { lte: parseInt(salaryMax, 10) };
  }

  const jobs = await prisma.job.findMany({
    where,
    skip,
    take,
    orderBy: { createdAt: 'desc' },
    include: { employer: true }
  });

  const total = await prisma.job.count({ where });

  return { jobs, total, pages: Math.ceil(total / take) };
};
