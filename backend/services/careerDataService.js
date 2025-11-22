// Real-time career data service
class CareerDataService {
  constructor() {
    this.careers = this.getAllCareers();
  }

  // Get all career data
  getAllCareers() {
    return [
      // SCIENCE STREAM CAREERS
      {
        id: 'software-engineer',
        title: 'Software Engineer',
        stream: ['Science'],
        sector: 'IT & Technology',
        salaryRange: '₹3-15 LPA',
        salaryMin: 300000,
        salaryMax: 1500000,
        education: 'BTech/BE in Computer Science',
        duration: '4 years',
        entranceExams: ['JEE Main', 'JEE Advanced', 'BITSAT'],
        skills: ['Programming', 'Problem Solving', 'Data Structures', 'Algorithms'],
        demand: 'High',
        icon: 'code-slash',
        color: '#1392ec',
        description: 'Design, develop, and maintain software applications and systems. Work on web, mobile, or desktop applications.',
        dayInLife: 'Write code, attend team meetings, review code, debug issues, collaborate with designers and product managers.',
        careerPath: 'Junior Developer → Senior Developer → Tech Lead → Engineering Manager',
        topColleges: ['IIT', 'NIT', 'IIIT', 'BITS Pilani'],
        topCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'TCS', 'Infosys'],
        workEnvironment: 'Office/Remote',
        isPopular: true,
      },
      {
        id: 'doctor-mbbs',
        title: 'Doctor (MBBS)',
        stream: ['Science'],
        sector: 'Healthcare & Medicine',
        salaryRange: '₹6-20 LPA',
        salaryMin: 600000,
        salaryMax: 2000000,
        education: 'MBBS + MD/MS (Optional)',
        duration: '5.5 years + 3 years',
        entranceExams: ['NEET UG', 'NEET PG'],
        skills: ['Medical Knowledge', 'Patient Care', 'Communication', 'Decision Making'],
        demand: 'High',
        icon: 'medical',
        color: '#ef4444',
        description: 'Diagnose and treat patients, prescribe medications, perform surgeries, and provide healthcare services.',
        dayInLife: 'Examine patients, diagnose illnesses, prescribe treatments, perform procedures, maintain medical records.',
        careerPath: 'Junior Doctor → Senior Doctor → Specialist → Consultant → Hospital Director',
        topColleges: ['AIIMS', 'CMC Vellore', 'JIPMER', 'KGMU'],
        topCompanies: ['Apollo Hospitals', 'Fortis', 'Max Healthcare', 'Government Hospitals'],
        workEnvironment: 'Hospital/Clinic',
        isPopular: true,
      },
      {
        id: 'data-scientist',
        title: 'Data Scientist',
        stream: ['Science'],
        sector: 'IT & Analytics',
        salaryRange: '₹4-18 LPA',
        salaryMin: 400000,
        salaryMax: 1800000,
        education: 'BTech/BSc + Data Science Certification',
        duration: '4 years',
        entranceExams: ['JEE Main', 'CUET'],
        skills: ['Python', 'Machine Learning', 'Statistics', 'Data Analysis'],
        demand: 'High',
        icon: 'analytics',
        color: '#8b5cf6',
        description: 'Analyze complex data, build predictive models, and help organizations make data-driven decisions.',
        dayInLife: 'Clean data, build models, create visualizations, present insights to stakeholders.',
        careerPath: 'Junior Data Analyst → Data Scientist → Senior Data Scientist → ML Engineer',
        topColleges: ['IIT', 'ISI Kolkata', 'IIM', 'IIIT'],
        topCompanies: ['Google', 'Amazon', 'Flipkart', 'Walmart', 'Accenture'],
        workEnvironment: 'Office/Remote',
        isPopular: true,
      },
      {
        id: 'mechanical-engineer',
        title: 'Mechanical Engineer',
        stream: ['Science'],
        sector: 'Engineering & Manufacturing',
        salaryRange: '₹3-12 LPA',
        salaryMin: 300000,
        salaryMax: 1200000,
        education: 'BTech/BE in Mechanical Engineering',
        duration: '4 years',
        entranceExams: ['JEE Main', 'JEE Advanced'],
        skills: ['CAD Design', 'Thermodynamics', 'Manufacturing', 'Problem Solving'],
        demand: 'Medium',
        icon: 'construct',
        color: '#f59e0b',
        description: 'Design, develop, and test mechanical devices, engines, machines, and manufacturing systems.',
        dayInLife: 'Create designs, run simulations, test prototypes, work with manufacturing teams.',
        careerPath: 'Junior Engineer → Senior Engineer → Project Manager → Engineering Manager',
        topColleges: ['IIT', 'NIT', 'BITS Pilani', 'VIT'],
        topCompanies: ['Tata Motors', 'Mahindra', 'L&T', 'Bosch', 'Siemens'],
        workEnvironment: 'Office/Factory',
        isPopular: false,
      },
      {
        id: 'civil-engineer',
        title: 'Civil Engineer',
        stream: ['Science'],
        sector: 'Construction & Infrastructure',
        salaryRange: '₹3-12 LPA',
        salaryMin: 300000,
        salaryMax: 1200000,
        education: 'BTech/BE in Civil Engineering',
        duration: '4 years',
        entranceExams: ['JEE Main', 'JEE Advanced'],
        skills: ['Structural Design', 'AutoCAD', 'Project Management', 'Site Supervision'],
        demand: 'Medium',
        icon: 'business',
        color: '#64748b',
        description: 'Design and supervise construction of buildings, roads, bridges, and infrastructure projects.',
        dayInLife: 'Create blueprints, visit construction sites, coordinate with contractors, ensure safety standards.',
        careerPath: 'Junior Engineer → Site Engineer → Project Manager → Chief Engineer',
        topColleges: ['IIT', 'NIT', 'BITS Pilani', 'Anna University'],
        topCompanies: ['L&T', 'Shapoorji Pallonji', 'DLF', 'Tata Projects'],
        workEnvironment: 'Office/Site',
        isPopular: false,
      },

      // COMMERCE STREAM CAREERS
      {
        id: 'chartered-accountant',
        title: 'Chartered Accountant (CA)',
        stream: ['Commerce'],
        sector: 'Finance & Accounting',
        salaryRange: '₹6-25 LPA',
        salaryMin: 600000,
        salaryMax: 2500000,
        education: 'CA Foundation + Intermediate + Final',
        duration: '4-5 years',
        entranceExams: ['CA Foundation', 'CA Intermediate', 'CA Final'],
        skills: ['Accounting', 'Taxation', 'Auditing', 'Financial Analysis'],
        demand: 'High',
        icon: 'calculator',
        color: '#10b981',
        description: 'Manage financial records, conduct audits, provide tax advice, and ensure regulatory compliance.',
        dayInLife: 'Review financial statements, prepare tax returns, conduct audits, advise clients on financial matters.',
        careerPath: 'Articleship → CA → Senior CA → Partner in Firm',
        topColleges: ['ICAI Centers', 'Commerce Colleges'],
        topCompanies: ['Big 4 (Deloitte, PwC, EY, KPMG)', 'Banks', 'Corporate Finance'],
        workEnvironment: 'Office',
        isPopular: true,
      },
      {
        id: 'investment-banker',
        title: 'Investment Banker',
        stream: ['Commerce'],
        sector: 'Banking & Finance',
        salaryRange: '₹8-30 LPA',
        salaryMin: 800000,
        salaryMax: 3000000,
        education: 'BCom/BBA + MBA (Finance)',
        duration: '5-6 years',
        entranceExams: ['CAT', 'XAT', 'GMAT'],
        skills: ['Financial Modeling', 'Valuation', 'Market Analysis', 'Communication'],
        demand: 'High',
        icon: 'trending-up',
        color: '#1392ec',
        description: 'Help companies raise capital, manage mergers and acquisitions, and provide financial advisory services.',
        dayInLife: 'Analyze markets, create financial models, pitch to clients, work on deals.',
        careerPath: 'Analyst → Associate → VP → Director → Managing Director',
        topColleges: ['IIM', 'ISB', 'FMS Delhi', 'XLRI'],
        topCompanies: ['Goldman Sachs', 'Morgan Stanley', 'JP Morgan', 'Citi', 'ICICI'],
        workEnvironment: 'Office',
        isPopular: true,
      },
      {
        id: 'company-secretary',
        title: 'Company Secretary (CS)',
        stream: ['Commerce'],
        sector: 'Corporate Governance',
        salaryRange: '₹5-20 LPA',
        salaryMin: 500000,
        salaryMax: 2000000,
        education: 'CS Foundation + Executive + Professional',
        duration: '3-4 years',
        entranceExams: ['CS Foundation', 'CS Executive', 'CS Professional'],
        skills: ['Corporate Law', 'Compliance', 'Governance', 'Documentation'],
        demand: 'Medium',
        icon: 'document-text',
        color: '#8b5cf6',
        description: 'Ensure company compliance with legal and regulatory requirements, manage board meetings.',
        dayInLife: 'Handle legal documentation, ensure compliance, coordinate board meetings, advise management.',
        careerPath: 'CS Trainee → CS → Senior CS → Head of Compliance',
        topColleges: ['ICSI Centers'],
        topCompanies: ['Corporate Houses', 'MNCs', 'Law Firms'],
        workEnvironment: 'Office',
        isPopular: false,
      },
      {
        id: 'business-analyst',
        title: 'Business Analyst',
        stream: ['Commerce', 'Science'],
        sector: 'Business & Consulting',
        salaryRange: '₹4-15 LPA',
        salaryMin: 400000,
        salaryMax: 1500000,
        education: 'BCom/BBA/BTech + MBA (Optional)',
        duration: '3-5 years',
        entranceExams: ['CAT', 'XAT', 'CUET'],
        skills: ['Data Analysis', 'Business Strategy', 'Communication', 'Problem Solving'],
        demand: 'High',
        icon: 'bar-chart',
        color: '#f59e0b',
        description: 'Analyze business processes, identify improvements, and help organizations make better decisions.',
        dayInLife: 'Gather requirements, analyze data, create reports, present recommendations.',
        careerPath: 'Junior BA → Senior BA → Lead BA → Product Manager',
        topColleges: ['IIM', 'Commerce Colleges', 'IIT'],
        topCompanies: ['Accenture', 'Deloitte', 'McKinsey', 'BCG', 'TCS'],
        workEnvironment: 'Office/Remote',
        isPopular: true,
      },
      {
        id: 'digital-marketing',
        title: 'Digital Marketing Specialist',
        stream: ['Commerce', 'Arts'],
        sector: 'Marketing & Advertising',
        salaryRange: '₹3-12 LPA',
        salaryMin: 300000,
        salaryMax: 1200000,
        education: 'Any Degree + Digital Marketing Certification',
        duration: '3 years',
        entranceExams: ['None (Certification based)'],
        skills: ['SEO', 'Social Media', 'Content Marketing', 'Analytics'],
        demand: 'High',
        icon: 'megaphone',
        color: '#ef4444',
        description: 'Plan and execute digital marketing campaigns, manage social media, analyze marketing data.',
        dayInLife: 'Create campaigns, manage social media, analyze metrics, optimize ads.',
        careerPath: 'Executive → Manager → Senior Manager → Head of Marketing',
        topColleges: ['Any College + Google/HubSpot Certification'],
        topCompanies: ['Google', 'Facebook', 'Amazon', 'Startups', 'Agencies'],
        workEnvironment: 'Office/Remote',
        isPopular: true,
      },

      // ARTS & HUMANITIES CAREERS
      {
        id: 'ias-ips-officer',
        title: 'IAS/IPS Officer',
        stream: ['Arts', 'Commerce', 'Science'],
        sector: 'Civil Services',
        salaryRange: '₹7-20 LPA',
        salaryMin: 700000,
        salaryMax: 2000000,
        education: 'Any Graduate Degree',
        duration: '3 years',
        entranceExams: ['UPSC CSE (Prelims + Mains + Interview)'],
        skills: ['Leadership', 'Decision Making', 'Public Administration', 'Communication'],
        demand: 'High',
        icon: 'shield-checkmark',
        color: '#dc2626',
        description: 'Serve as administrative officers, implement government policies, maintain law and order.',
        dayInLife: 'Manage district administration, implement policies, solve public issues, coordinate departments.',
        careerPath: 'IAS/IPS → District Collector/SP → Commissioner → Secretary',
        topColleges: ['Any Recognized University'],
        topCompanies: ['Government of India', 'State Governments'],
        workEnvironment: 'Government Office/Field',
        isPopular: true,
      },
      {
        id: 'lawyer',
        title: 'Lawyer',
        stream: ['Arts'],
        sector: 'Law & Legal Services',
        salaryRange: '₹3-25 LPA',
        salaryMin: 300000,
        salaryMax: 2500000,
        education: 'LLB (3 years) or BA LLB (5 years)',
        duration: '3-5 years',
        entranceExams: ['CLAT', 'AILET', 'LSAT'],
        skills: ['Legal Research', 'Argumentation', 'Communication', 'Critical Thinking'],
        demand: 'High',
        icon: 'hammer',
        color: '#0f172a',
        description: 'Represent clients in court, provide legal advice, draft legal documents, handle cases.',
        dayInLife: 'Meet clients, research cases, draft documents, appear in court, negotiate settlements.',
        careerPath: 'Junior Lawyer → Senior Lawyer → Partner → Judge (Optional)',
        topColleges: ['NLU', 'NLSIU Bangalore', 'NALSAR', 'ILS Pune'],
        topCompanies: ['Law Firms', 'Corporate Legal', 'Courts', 'Government'],
        workEnvironment: 'Office/Court',
        isPopular: true,
      },
      {
        id: 'graphic-designer',
        title: 'Graphic Designer',
        stream: ['Arts'],
        sector: 'Design & Creative',
        salaryRange: '₹2-10 LPA',
        salaryMin: 200000,
        salaryMax: 1000000,
        education: 'BFA/BDes in Graphic Design',
        duration: '3-4 years',
        entranceExams: ['NID', 'NIFT', 'UCEED'],
        skills: ['Adobe Creative Suite', 'Typography', 'Branding', 'Creativity'],
        demand: 'Medium',
        icon: 'color-palette',
        color: '#ec4899',
        description: 'Create visual content for brands, design logos, posters, websites, and marketing materials.',
        dayInLife: 'Brainstorm ideas, create designs, present to clients, revise based on feedback.',
        careerPath: 'Junior Designer → Senior Designer → Art Director → Creative Director',
        topColleges: ['NID', 'NIFT', 'Srishti', 'Pearl Academy'],
        topCompanies: ['Design Agencies', 'Startups', 'Media Houses', 'Freelance'],
        workEnvironment: 'Office/Remote',
        isPopular: true,
      },
      {
        id: 'ux-ui-designer',
        title: 'UX/UI Designer',
        stream: ['Arts', 'Science'],
        sector: 'Design & Technology',
        salaryRange: '₹4-15 LPA',
        salaryMin: 400000,
        salaryMax: 1500000,
        education: 'BDes/BTech + UX Certification',
        duration: '4 years',
        entranceExams: ['NID', 'UCEED', 'JEE (for BTech)'],
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Thinking'],
        demand: 'High',
        icon: 'phone-portrait',
        color: '#1392ec',
        description: 'Design user interfaces for apps and websites, conduct user research, create prototypes.',
        dayInLife: 'Research users, create wireframes, design interfaces, test with users, collaborate with developers.',
        careerPath: 'Junior Designer → Senior Designer → Lead Designer → Design Manager',
        topColleges: ['NID', 'IIT (Design)', 'NIFT', 'Srishti'],
        topCompanies: ['Google', 'Amazon', 'Flipkart', 'Swiggy', 'Startups'],
        workEnvironment: 'Office/Remote',
        isPopular: true,
      },
      {
        id: 'content-writer',
        title: 'Content Writer',
        stream: ['Arts'],
        sector: 'Media & Content',
        salaryRange: '₹2-8 LPA',
        salaryMin: 200000,
        salaryMax: 800000,
        education: 'BA in English/Journalism/Mass Communication',
        duration: '3 years',
        entranceExams: ['CUET', 'University Entrance'],
        skills: ['Writing', 'Research', 'SEO', 'Creativity'],
        demand: 'Medium',
        icon: 'create',
        color: '#8b5cf6',
        description: 'Write articles, blogs, website content, marketing copy, and social media posts.',
        dayInLife: 'Research topics, write content, edit drafts, optimize for SEO, meet deadlines.',
        careerPath: 'Junior Writer → Senior Writer → Content Lead → Content Manager',
        topColleges: ['Delhi University', 'JNU', 'Symbiosis', 'Christ University'],
        topCompanies: ['Media Houses', 'Agencies', 'Startups', 'Freelance'],
        workEnvironment: 'Office/Remote',
        isPopular: false,
      },
      {
        id: 'psychologist',
        title: 'Psychologist',
        stream: ['Arts'],
        sector: 'Healthcare & Counseling',
        salaryRange: '₹3-12 LPA',
        salaryMin: 300000,
        salaryMax: 1200000,
        education: 'BA + MA in Psychology',
        duration: '5 years',
        entranceExams: ['CUET', 'University Entrance'],
        skills: ['Counseling', 'Empathy', 'Communication', 'Analysis'],
        demand: 'Medium',
        icon: 'heart',
        color: '#ef4444',
        description: 'Provide therapy, conduct assessments, help people with mental health issues.',
        dayInLife: 'Counsel clients, conduct therapy sessions, maintain records, provide assessments.',
        careerPath: 'Trainee → Clinical Psychologist → Senior Psychologist → Private Practice',
        topColleges: ['Delhi University', 'TISS', 'Christ University', 'Amity'],
        topCompanies: ['Hospitals', 'Schools', 'NGOs', 'Private Practice'],
        workEnvironment: 'Clinic/Hospital',
        isPopular: false,
      },
    ];
  }

  // Get all careers
  getCareers() {
    return this.careers;
  }

  // Filter careers by stream
  getCareersByStream(stream) {
    if (!stream || stream === 'All') return this.careers;
    return this.careers.filter(career => career.stream.includes(stream));
  }

  // Get recommended careers based on aptitude
  getRecommendedCareers(stream, limit = 3) {
    const streamMap = {
      'Science': 'Science',
      'Commerce': 'Commerce',
      'Arts & Humanities': 'Arts',
      'Vocational': 'Science',
    };
    
    const mappedStream = streamMap[stream] || 'Science';
    const filtered = this.careers.filter(career => 
      career.stream.includes(mappedStream) && career.isPopular
    );
    
    return filtered.slice(0, limit);
  }

  // Filter careers
  filterCareers(filters) {
    let filtered = [...this.careers];

    if (filters.stream && filters.stream !== 'All') {
      filtered = filtered.filter(c => c.stream.includes(filters.stream));
    }

    if (filters.demand && filters.demand !== 'All') {
      filtered = filtered.filter(c => c.demand === filters.demand);
    }

    if (filters.salaryRange) {
      const [min, max] = filters.salaryRange.split('-').map(s => parseInt(s) * 100000);
      filtered = filtered.filter(c => c.salaryMin >= min && c.salaryMax <= max);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(c =>
        c.title.toLowerCase().includes(searchLower) ||
        c.sector.toLowerCase().includes(searchLower) ||
        c.skills.some(s => s.toLowerCase().includes(searchLower))
      );
    }

    return filtered;
  }

  // Get career by ID
  getCareerById(id) {
    return this.careers.find(c => c.id === id);
  }
}

module.exports = new CareerDataService();
