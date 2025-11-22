const mongoose = require('mongoose');
const College = require('./models/College');
require('dotenv').config();

// Sample colleges data across India
const colleges = [
  // Science/Engineering Colleges
  {
    name: 'Government Engineering College, Bangalore',
    type: 'Government',
    stream: 'science',
    location: {
      address: 'K R Circle, Bangalore',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      coordinates: { latitude: 12.9716, longitude: 77.5946 },
    },
    courses: ['B.Tech', 'M.Tech', 'Diploma'],
    contact: { phone: '+91 80 2222 3333', email: 'info@gecbangalore.edu' },
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
    rating: 4.5,
  },
  {
    name: 'Government Medical College, Bangalore',
    type: 'Government',
    stream: 'science',
    location: {
      address: 'Victoria Hospital Campus',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560002',
      coordinates: { latitude: 12.9698, longitude: 77.5802 },
    },
    courses: ['MBBS', 'MD', 'MS', 'Nursing'],
    contact: { phone: '+91 80 2670 1150', email: 'gmc@bangalore.gov.in' },
    image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=400',
    rating: 4.8,
  },
  {
    name: 'Government Polytechnic, Bangalore',
    type: 'Government',
    stream: 'science',
    location: {
      address: 'Rajajinagar, Bangalore',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560010',
      coordinates: { latitude: 12.9897, longitude: 77.5560 },
    },
    courses: ['Diploma in Civil', 'Mechanical', 'ECE', 'CSE'],
    contact: { phone: '+91 80 2334 4556', email: 'gpblr@edu.in' },
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400',
    rating: 4.2,
  },
  // Commerce Colleges
  {
    name: 'Government Commerce College, Bangalore',
    type: 'Government',
    stream: 'commerce',
    location: {
      address: 'MG Road, Bangalore',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      coordinates: { latitude: 12.9750, longitude: 77.6060 },
    },
    courses: ['B.Com', 'M.Com', 'BBA', 'MBA'],
    contact: { phone: '+91 80 2558 8990', email: 'gcc@bangalore.edu' },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    rating: 4.3,
  },
  // Arts Colleges
  {
    name: 'Government College of Fine Arts, Bangalore',
    type: 'Government',
    stream: 'arts',
    location: {
      address: 'Kumara Krupa Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      coordinates: { latitude: 12.9897, longitude: 77.5847 },
    },
    courses: ['B.F.A', 'M.F.A', 'Diploma in Fine Arts'],
    contact: { phone: '+91 80 2226 5432', email: 'gcfa@kar.nic.in' },
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400',
    rating: 4.4,
  },
  // Humanities Colleges
  {
    name: 'Government Arts College, Bangalore',
    type: 'Government',
    stream: 'humanities',
    location: {
      address: 'Seshadri Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560009',
      coordinates: { latitude: 12.9634, longitude: 77.5855 },
    },
    courses: ['B.A', 'M.A in Psychology', 'Sociology', 'History'],
    contact: { phone: '+91 80 2226 1234', email: 'gac@bangalore.edu' },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    rating: 4.1,
  },
  // Vocational Colleges
  {
    name: 'Government ITI, Bangalore',
    type: 'Government',
    stream: 'vocational',
    location: {
      address: 'Yeshwanthpur',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560022',
      coordinates: { latitude: 13.0280, longitude: 77.5385 },
    },
    courses: ['Electrician', 'Fitter', 'Welder', 'Mechanic'],
    contact: { phone: '+91 80 2334 5678', email: 'iti@bangalore.gov.in' },
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400',
    rating: 4.0,
  },
  // Delhi Colleges
  {
    name: 'Delhi Technological University',
    type: 'Government',
    stream: 'science',
    location: {
      address: 'Shahbad Daulatpur, Delhi',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110042',
      coordinates: { latitude: 28.7501, longitude: 77.1177 },
    },
    courses: ['B.Tech', 'M.Tech', 'MBA'],
    contact: { phone: '+91 11 2787 1023', email: 'info@dtu.ac.in' },
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
    rating: 4.7,
  },
  {
    name: 'Lady Shri Ram College for Women',
    type: 'Government',
    stream: 'all',
    location: {
      address: 'Lajpat Nagar, Delhi',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110024',
      coordinates: { latitude: 28.5677, longitude: 77.2431 },
    },
    courses: ['B.A', 'B.Com', 'B.Sc'],
    contact: { phone: '+91 11 2464 3379', email: 'principal@lsr.edu.in' },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    rating: 4.8,
  },
  // Mumbai Colleges
  {
    name: 'Government Polytechnic Mumbai',
    type: 'Government',
    stream: 'science',
    location: {
      address: 'Bandra, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      coordinates: { latitude: 19.0596, longitude: 72.8295 },
    },
    courses: ['Diploma in Engineering'],
    contact: { phone: '+91 22 2640 3456', email: 'gpm@mumbai.edu' },
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400',
    rating: 4.3,
  },
  {
    name: 'Government Law College Mumbai',
    type: 'Government',
    stream: 'humanities',
    location: {
      address: 'Churchgate, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400020',
      coordinates: { latitude: 18.9322, longitude: 72.8264 },
    },
    courses: ['LLB', 'LLM'],
    contact: { phone: '+91 22 2204 5678', email: 'glc@mumbai.gov.in' },
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400',
    rating: 4.6,
  },
  // Hyderabad Colleges
  {
    name: 'Osmania University',
    type: 'Government',
    stream: 'all',
    location: {
      address: 'Amberpet, Hyderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500007',
      coordinates: { latitude: 17.4126, longitude: 78.5291 },
    },
    courses: ['B.A', 'B.Sc', 'B.Com', 'B.Tech'],
    contact: { phone: '+91 40 2709 8000', email: 'info@osmania.ac.in' },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    rating: 4.5,
  },
  // Chennai Colleges
  {
    name: 'Government College of Engineering, Chennai',
    type: 'Government',
    stream: 'science',
    location: {
      address: 'Guindy, Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600025',
      coordinates: { latitude: 13.0067, longitude: 80.2206 },
    },
    courses: ['B.E', 'M.E', 'M.Tech'],
    contact: { phone: '+91 44 2235 0952', email: 'principal@annauniv.edu' },
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
    rating: 4.6,
  },
  // Pune Colleges
  {
    name: 'Government College of Commerce, Pune',
    type: 'Government',
    stream: 'commerce',
    location: {
      address: 'Shivajinagar, Pune',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411005',
      coordinates: { latitude: 18.5314, longitude: 73.8446 },
    },
    courses: ['B.Com', 'M.Com', 'BBA'],
    contact: { phone: '+91 20 2553 4567', email: 'gcc@pune.edu' },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    rating: 4.4,
  },
];

async function seedColleges() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing colleges
    await College.deleteMany({});
    console.log('Cleared existing colleges');

    // Insert new colleges
    await College.insertMany(colleges);
    console.log(`✅ Successfully added ${colleges.length} colleges`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding colleges:', error);
    process.exit(1);
  }
}

seedColleges();
