const mongoose = require('mongoose');
const Scholarship = require('./models/Scholarship');
require('dotenv').config();

const scholarships = [
  {
    title: 'National Means-cum-Merit Scholarship',
    eligibility: 'For Class 10-12 students with family income below ₹1,50,000 per annum and minimum 55% marks',
    benefits: '₹12,000 per annum for Class 10-12',
    deadline: new Date('2025-12-31'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['10', '12'],
    stream: ['All'],
    type: 'Government',
    amount: '₹12,000/year',
    description: 'The National Means-cum-Merit Scholarship Scheme is a centrally sponsored scheme to award scholarships to meritorious students of economically weaker sections.',
    provider: 'Ministry of Education, Govt. of India',
    isActive: true,
  },
  {
    title: 'Post-Matric Scholarship for SC/ST Students',
    eligibility: 'For SC/ST students pursuing post-matriculation studies with family income below ₹2,50,000',
    benefits: 'Covers tuition fees + maintenance allowance',
    deadline: new Date('2025-11-30'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['12', 'Pass-Out'],
    stream: ['All'],
    type: 'Government',
    amount: '₹10,000-₹20,000/year',
    description: 'Financial assistance to SC/ST students for pursuing higher education to increase their enrollment in higher education.',
    provider: 'Ministry of Social Justice, Govt. of India',
    isActive: true,
  },
  {
    title: 'Central Sector Scholarship Scheme',
    eligibility: 'For students who have passed Class 12 with 80%+ marks and family income below ₹4,50,000',
    benefits: '₹10,000-₹20,000 per annum',
    deadline: new Date('2025-12-15'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['Pass-Out'],
    stream: ['All'],
    type: 'Merit-Based',
    amount: '₹10,000-₹20,000/year',
    description: 'Merit-based scholarship for students pursuing regular degree courses from recognized institutions.',
    provider: 'Ministry of Education, Govt. of India',
    isActive: true,
  },
  {
    title: 'INSPIRE Scholarship for Science Students',
    eligibility: 'For Class 12 Science students with 60%+ marks pursuing BSc/MSc',
    benefits: '₹80,000 per annum',
    deadline: new Date('2025-12-20'),
    applyLink: 'https://online-inspire.gov.in/',
    class: ['12', 'Pass-Out'],
    stream: ['Science'],
    type: 'Merit-Based',
    amount: '₹80,000/year',
    description: 'Innovation in Science Pursuit for Inspired Research (INSPIRE) scholarship for attracting talent to science.',
    provider: 'Department of Science & Technology',
    isActive: true,
  },
  {
    title: 'Begum Hazrat Mahal National Scholarship',
    eligibility: 'For girl students from minority communities in Class 9-12 with 50%+ marks',
    benefits: '₹5,000-₹6,000 per annum',
    deadline: new Date('2025-11-25'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['10', '12'],
    stream: ['All'],
    type: 'Need-Based',
    amount: '₹5,000-₹6,000/year',
    description: 'Scholarship for girl students from minority communities to encourage higher education.',
    provider: 'Maulana Azad Education Foundation',
    isActive: true,
  },
  {
    title: 'State Talent Search Examination (STSE)',
    eligibility: 'For Class 10 students with exceptional academic performance',
    benefits: '₹1,250 per month for Class 11-12',
    deadline: new Date('2025-12-10'),
    applyLink: 'https://ncert.nic.in/',
    class: ['10'],
    stream: ['All'],
    type: 'Merit-Based',
    amount: '₹15,000/year',
    description: 'Scholarship for talented students identified through competitive examination.',
    provider: 'NCERT',
    isActive: true,
  },
  {
    title: 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
    eligibility: 'For Class 11-12 Science students with aptitude in research',
    benefits: '₹5,000-₹7,000 per month',
    deadline: new Date('2025-12-05'),
    applyLink: 'http://kvpy.iisc.ernet.in/',
    class: ['12'],
    stream: ['Science'],
    type: 'Merit-Based',
    amount: '₹60,000-₹84,000/year',
    description: 'Fellowship program for students with research aptitude in basic sciences.',
    provider: 'Indian Institute of Science',
    isActive: true,
  },
  {
    title: 'Pre-Matric Scholarship for Minorities',
    eligibility: 'For Class 10 students from minority communities with family income below ₹1,00,000',
    benefits: '₹1,000-₹5,700 per annum',
    deadline: new Date('2025-11-28'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['10'],
    stream: ['All'],
    type: 'Need-Based',
    amount: '₹1,000-₹5,700/year',
    description: 'Financial assistance to students from minority communities for pre-matric education.',
    provider: 'Ministry of Minority Affairs',
    isActive: true,
  },
  {
    title: 'Merit-cum-Means Scholarship for Professional Courses',
    eligibility: 'For students pursuing professional courses with family income below ₹6,00,000',
    benefits: '₹20,000 per annum',
    deadline: new Date('2025-12-18'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['Pass-Out'],
    stream: ['Science', 'Commerce'],
    type: 'Merit-Based',
    amount: '₹20,000/year',
    description: 'Scholarship for meritorious students from economically weaker sections pursuing professional courses.',
    provider: 'Ministry of Education',
    isActive: true,
  },
  {
    title: 'Girl Child Scholarship Scheme',
    eligibility: 'For girl students in Class 10-12 with 60%+ marks',
    benefits: '₹10,000 per annum',
    deadline: new Date('2025-12-12'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['10', '12'],
    stream: ['All'],
    type: 'Need-Based',
    amount: '₹10,000/year',
    description: 'Scholarship to promote education among girl children and reduce dropout rates.',
    provider: 'State Government',
    isActive: true,
  },
  {
    title: 'Commerce Students Scholarship',
    eligibility: 'For Class 12 Commerce students with 70%+ marks pursuing BCom/BBA',
    benefits: '₹15,000 per annum',
    deadline: new Date('2025-12-08'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['12', 'Pass-Out'],
    stream: ['Commerce'],
    type: 'Merit-Based',
    amount: '₹15,000/year',
    description: 'Scholarship for commerce students to encourage higher education in business and finance.',
    provider: 'Private Foundation',
    isActive: true,
  },
  {
    title: 'Arts & Humanities Excellence Scholarship',
    eligibility: 'For Class 12 Arts students with 65%+ marks pursuing BA/BFA',
    benefits: '₹12,000 per annum',
    deadline: new Date('2025-12-14'),
    applyLink: 'https://scholarships.gov.in/',
    class: ['12', 'Pass-Out'],
    stream: ['Arts'],
    type: 'Merit-Based',
    amount: '₹12,000/year',
    description: 'Scholarship to promote arts and humanities education among talented students.',
    provider: 'Cultural Ministry',
    isActive: true,
  },
];

async function seedScholarships() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing scholarships
    await Scholarship.deleteMany({});
    console.log('Cleared existing scholarships');

    // Insert new scholarships
    await Scholarship.insertMany(scholarships);
    console.log(`Seeded ${scholarships.length} scholarships successfully`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding scholarships:', error);
    process.exit(1);
  }
}

seedScholarships();
