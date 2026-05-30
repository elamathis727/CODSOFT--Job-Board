const prisma = require('../config/db');
const { uploadFile } = require('../services/storage.service');
const { sendApplicationConfirmation, sendNewApplicantNotification, sendApplicationStatusChange } = require('../services/email.service');
const { createNotification } = require('../services/notification.service');

exports.apply = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { coverLetter } = req.body;
    
    const candidate = await prisma.candidate.findUnique({ where: { userId: req.user.id }, include: { user: true } });
    const job = await prisma.job.findUnique({ where: { id: jobId }, include: { employer: { include: { user: true } } } });

    if (!job) return res.status(404).json({ message: 'Job not found' });

    let resumeUrl = candidate.resumeUrl || '';
if (req.file) {
  resumeUrl = await uploadFile(req.file.buffer, 'resumes');
}

    const application = await prisma.application.create({
      data: {
        jobId,
        candidateId: candidate.id,
        coverLetter,
        resumeUrl
      }
    });

    // Notifications
    sendApplicationConfirmation(candidate.user.email, job.title).catch(console.error);
    sendNewApplicantNotification(job.employer.user.email, job.title, `${candidate.firstName} ${candidate.lastName}`).catch(console.error);
    createNotification(job.employer.user.id, 'NEW_APPLICATION', `New applicant for ${job.title}`).catch(console.error);

    res.status(201).json(application);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'You have already applied for this job' });
    }
    next(error);
  }
};

exports.getMyApplications = async (req, res, next) => {
  try {
    const candidate = await prisma.candidate.findUnique({ where: { userId: req.user.id } });
    
    const applications = await prisma.application.findMany({
      where: { candidateId: candidate.id },
      include: { job: { include: { employer: true } } },
      orderBy: { appliedAt: 'desc' }
    });

    res.json(applications);
  } catch (error) {
    next(error);
  }
};

exports.getJobApplicants = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });
    const job = await prisma.job.findUnique({ where: { id: jobId } });

    if (!job || job.employerId !== employer.id) return res.status(403).json({ message: 'Not authorized' });

    const applications = await prisma.application.findMany({
      where: { jobId },
      include: { candidate: true },
      orderBy: { appliedAt: 'desc' }
    });

    res.json(applications);
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });
    
    const application = await prisma.application.findUnique({
      where: { id },
      include: { job: true, candidate: { include: { user: true } } }
    });

    if (!application || application.job.employerId !== employer.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updated = await prisma.application.update({
      where: { id },
      data: { status }
    });

    sendApplicationStatusChange(application.candidate.user.email, application.job.title, status).catch(console.error);
    createNotification(application.candidate.user.id, 'STATUS_UPDATE', `Your application status for ${application.job.title} is now ${status}`).catch(console.error);

    res.json(updated);
  } catch (error) {
    next(error);
  }
};
