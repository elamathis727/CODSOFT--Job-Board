const prisma = require('../config/db');
const { searchJobs } = require('../services/search.service');

exports.getJobs = async (req, res, next) => {
  try {
    const { search, type, location, category, salaryMin, salaryMax, page } = req.query;
    const filters = { keyword: search, type, location, category, salaryMin, salaryMax };
    const pagination = { page: parseInt(page) || 1, limit: 10 };

    const result = await searchJobs(filters, pagination);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

exports.getFeaturedJobs = async (req, res, next) => {
  try {
    const jobs = await prisma.job.findMany({
      where: { status: 'ACTIVE' },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: { employer: { select: { companyName: true, logo: true } } }
    });
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

exports.getJobById = async (req, res, next) => {
  try {
    const job = await prisma.job.findUnique({
      where: { id: req.params.id },
      include: { employer: true }
    });

    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Increment views asynchronously
    prisma.job.update({
      where: { id: req.params.id },
      data: { views: { increment: 1 } }
    }).catch(console.error);

    res.json(job);
  } catch (error) {
    next(error);
  }
};

exports.createJob = async (req, res, next) => {
  try {
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });
    if (!employer) return res.status(404).json({ message: 'Employer profile not found' });

    const job = await prisma.job.create({
      data: {
        ...req.body,
        employerId: employer.id
      }
    });

    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

exports.updateJob = async (req, res, next) => {
  try {
    const job = await prisma.job.findUnique({ where: { id: req.params.id } });
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });

    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.employerId !== employer.id) return res.status(403).json({ message: 'Not authorized' });

    const updatedJob = await prisma.job.update({
      where: { id: req.params.id },
      data: req.body
    });

    res.json(updatedJob);
  } catch (error) {
    next(error);
  }
};

exports.deleteJob = async (req, res, next) => {
  try {
    const job = await prisma.job.findUnique({ where: { id: req.params.id } });
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });

    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.employerId !== employer.id) return res.status(403).json({ message: 'Not authorized' });

    await prisma.job.delete({ where: { id: req.params.id } });
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    next(error);
  }
};
