const prisma = require('../config/db');
const { uploadFile } = require('../services/storage.service');

exports.getDashboard = async (req, res, next) => {
  try {
    const candidate = await prisma.candidate.findUnique({ 
      where: { userId: req.user.id },
      include: { 
        applications: { include: { job: { include: { employer: true } } } },
        savedJobs: { include: { job: { include: { employer: true } } } }
      }
    });

    res.json(candidate);
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const updated = await prisma.candidate.update({
      where: { userId: req.user.id },
      data: req.body
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const resumeUrl = await uploadFile(req.file.buffer, 'resumes');
    
    const candidate = await prisma.candidate.update({
      where: { userId: req.user.id },
      data: { resumeUrl }
    });

    res.json({ message: 'Resume uploaded successfully', resumeUrl });
  } catch (error) {
    next(error);
  }
};

exports.getSavedJobs = async (req, res, next) => {
  try {
    const candidate = await prisma.candidate.findUnique({ where: { userId: req.user.id } });
    const savedJobs = await prisma.savedJob.findMany({
      where: { candidateId: candidate.id },
      include: { job: { include: { employer: true } } }
    });
    res.json(savedJobs);
  } catch (error) {
    next(error);
  }
};

exports.saveJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const candidate = await prisma.candidate.findUnique({ where: { userId: req.user.id } });

    const savedJob = await prisma.savedJob.create({
      data: { jobId, candidateId: candidate.id }
    });

    res.json(savedJob);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'Job already saved' });
    }
    next(error);
  }
};

exports.unsaveJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const candidate = await prisma.candidate.findUnique({ where: { userId: req.user.id } });

    await prisma.savedJob.delete({
      where: {
        jobId_candidateId: { jobId, candidateId: candidate.id }
      }
    });

    res.json({ message: 'Job unsaved' });
  } catch (error) {
    next(error);
  }
};
