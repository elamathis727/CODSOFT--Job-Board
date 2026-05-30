const prisma = require('../config/db');

exports.getDashboard = async (req, res, next) => {
  try {
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });
    
    const jobs = await prisma.job.findMany({
      where: { employerId: employer.id },
      include: { _count: { select: { applications: true } } }
    });

    const activeListings = jobs.filter(j => j.status === 'ACTIVE').length;
    const totalApplicants = jobs.reduce((sum, job) => sum + job._count.applications, 0);
    const totalViews = jobs.reduce((sum, job) => sum + job.views, 0);

    res.json({ activeListings, totalApplicants, totalViews, jobs });
  } catch (error) {
    next(error);
  }
};

exports.getJobs = async (req, res, next) => {
  try {
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });
    const jobs = await prisma.job.findMany({
      where: { employerId: employer.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const updated = await prisma.employer.update({
      where: { userId: req.user.id },
      data: req.body
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};
