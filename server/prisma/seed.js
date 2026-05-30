const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clear existing data
  await prisma.notification.deleteMany();
  await prisma.application.deleteMany();
  await prisma.savedJob.deleteMany();
  await prisma.job.deleteMany();
  await prisma.employer.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 12);

  // Create Employers
  const emp1 = await prisma.user.create({
    data: {
      email: 'techcorp@example.com',
      passwordHash,
      role: 'EMPLOYER',
      employer: {
        create: {
          companyName: 'TechCorp Solutions',
          companySize: '50-200',
          industry: 'Software',
          description: 'A leading software company building innovative products.',
        }
      }
    },
    include: { employer: true }
  });

  const emp2 = await prisma.user.create({
    data: {
      email: 'designstudio@example.com',
      passwordHash,
      role: 'EMPLOYER',
      employer: {
        create: {
          companyName: 'Creative Design Studio',
          companySize: '10-50',
          industry: 'Design',
          description: 'Award-winning design studio focusing on UI/UX.',
        }
      }
    },
    include: { employer: true }
  });

  // Create Candidates
  const cand1 = await prisma.user.create({
    data: {
      email: 'alice@example.com',
      passwordHash,
      role: 'CANDIDATE',
      candidate: {
        create: {
          firstName: 'Alice',
          lastName: 'Smith',
          skills: ['React', 'Node.js', 'PostgreSQL'],
          experienceLevel: 'MID',
        }
      }
    },
    include: { candidate: true }
  });

  const cand2 = await prisma.user.create({
    data: {
      email: 'bob@example.com',
      passwordHash,
      role: 'CANDIDATE',
      candidate: {
        create: {
          firstName: 'Bob',
          lastName: 'Jones',
          skills: ['Figma', 'Adobe XD', 'CSS'],
          experienceLevel: 'SENIOR',
        }
      }
    },
    include: { candidate: true }
  });

  const cand3 = await prisma.user.create({
    data: {
      email: 'charlie@example.com',
      passwordHash,
      role: 'CANDIDATE',
      candidate: {
        create: {
          firstName: 'Charlie',
          lastName: 'Brown',
          skills: ['Python', 'Django', 'AWS'],
          experienceLevel: 'ENTRY',
        }
      }
    },
    include: { candidate: true }
  });

  // Create Jobs
  const jobsData = [
    {
      title: 'Senior Frontend Developer',
      description: 'We are looking for an experienced Frontend Developer to join our team.',
      requirements: ['5+ years React experience', 'TypeScript', 'Tailwind CSS'],
      responsibilities: ['Architect frontend solutions', 'Mentor junior developers'],
      salaryMin: 120000,
      salaryMax: 150000,
      location: 'Remote',
      type: 'FULL_TIME',
      category: 'Engineering',
      employerId: emp1.employer.id,
    },
    {
      title: 'Backend Engineer (Node.js)',
      description: 'Join our backend team to build scalable APIs.',
      requirements: ['Node.js', 'Express', 'PostgreSQL'],
      responsibilities: ['Design and implement APIs', 'Optimize database queries'],
      salaryMin: 100000,
      salaryMax: 130000,
      location: 'New York, NY',
      type: 'FULL_TIME',
      category: 'Engineering',
      employerId: emp1.employer.id,
    },
    {
      title: 'UI/UX Designer',
      description: 'Looking for a creative UI/UX designer.',
      requirements: ['Figma', 'Prototyping', 'User Research'],
      responsibilities: ['Create wireframes', 'Conduct user testing'],
      salaryMin: 80000,
      salaryMax: 110000,
      location: 'San Francisco, CA',
      type: 'FULL_TIME',
      category: 'Design',
      employerId: emp2.employer.id,
    },
    {
      title: 'Product Manager',
      description: 'Experienced PM to lead cross-functional teams.',
      requirements: ['Agile', 'Scrum', 'Product Strategy'],
      responsibilities: ['Define roadmap', 'Prioritize backlog'],
      salaryMin: 130000,
      salaryMax: 160000,
      location: 'Remote',
      type: 'FULL_TIME',
      category: 'Product',
      employerId: emp1.employer.id,
    },
    {
      title: 'Junior Web Developer',
      description: 'Great opportunity for a recent grad to learn and grow.',
      requirements: ['HTML', 'CSS', 'JavaScript'],
      responsibilities: ['Build landing pages', 'Fix bugs'],
      salaryMin: 60000,
      salaryMax: 80000,
      location: 'Austin, TX',
      type: 'FULL_TIME',
      category: 'Engineering',
      employerId: emp1.employer.id,
    },
    {
      title: 'Marketing Specialist',
      description: 'Help us grow our brand presence.',
      requirements: ['SEO', 'Content Creation', 'Social Media'],
      responsibilities: ['Manage campaigns', 'Analyze metrics'],
      salaryMin: 70000,
      salaryMax: 90000,
      location: 'Remote',
      type: 'FULL_TIME',
      category: 'Marketing',
      employerId: emp2.employer.id,
    },
    {
      title: 'Graphic Designer (Part-Time)',
      description: 'Part-time role for creating marketing materials.',
      requirements: ['Illustrator', 'Photoshop'],
      responsibilities: ['Design banners', 'Create social media assets'],
      salaryMin: 40000,
      salaryMax: 50000,
      location: 'Remote',
      type: 'PART_TIME',
      category: 'Design',
      employerId: emp2.employer.id,
    },
    {
      title: 'DevOps Engineer',
      description: 'Manage our infrastructure and deployment pipelines.',
      requirements: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      responsibilities: ['Maintain uptime', 'Automate deployments'],
      salaryMin: 130000,
      salaryMax: 160000,
      location: 'Seattle, WA',
      type: 'FULL_TIME',
      category: 'Engineering',
      employerId: emp1.employer.id,
    },
    {
      title: 'Sales Representative',
      description: 'Drive B2B sales for our SaaS product.',
      requirements: ['B2B Sales', 'CRM', 'Communication skills'],
      responsibilities: ['Prospecting', 'Closing deals'],
      salaryMin: 60000,
      salaryMax: 120000,
      location: 'Chicago, IL',
      type: 'FULL_TIME',
      category: 'Sales',
      employerId: emp1.employer.id,
    },
    {
      title: 'Freelance Copywriter',
      description: 'Write compelling copy for our website and blogs.',
      requirements: ['Copywriting', 'SEO'],
      responsibilities: ['Write blog posts', 'Update website copy'],
      salaryMin: 50,
      salaryMax: 100, // Hourly rate equivalent
      location: 'Remote',
      type: 'CONTRACT',
      category: 'Content',
      employerId: emp2.employer.id,
    }
  ];

  await prisma.job.createMany({
    data: jobsData
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
