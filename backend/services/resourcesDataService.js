// Real-time educational resources service
class ResourcesDataService {
  constructor() {
    this.resources = this.getAllResources();
  }

  // Get all resources
  getAllResources() {
    return [
      // NCERT TEXTBOOKS & SOLUTIONS
      {
        id: 'ncert-class10-science',
        title: 'NCERT Class 10 Science Textbook',
        category: 'Textbooks',
        class: ['10'],
        subject: 'Science',
        type: 'PDF',
        description: 'Official NCERT Science textbook for Class 10 with all chapters',
        link: 'https://ncert.nic.in/textbook.php?jesc1=0-13',
        provider: 'NCERT',
        icon: 'book',
        color: '#1392ec',
        size: '15 MB',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'ncert-class10-maths',
        title: 'NCERT Class 10 Mathematics Textbook',
        category: 'Textbooks',
        class: ['10'],
        subject: 'Mathematics',
        type: 'PDF',
        description: 'Official NCERT Mathematics textbook for Class 10',
        link: 'https://ncert.nic.in/textbook.php?jemh1=0-15',
        provider: 'NCERT',
        icon: 'calculator',
        color: '#8b5cf6',
        size: '12 MB',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'ncert-class12-physics',
        title: 'NCERT Class 12 Physics Textbook',
        category: 'Textbooks',
        class: ['12'],
        subject: 'Physics',
        type: 'PDF',
        description: 'Official NCERT Physics textbook for Class 12 (Part 1 & 2)',
        link: 'https://ncert.nic.in/textbook.php?leph1=0-16',
        provider: 'NCERT',
        icon: 'flash',
        color: '#ef4444',
        size: '20 MB',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'ncert-class12-chemistry',
        title: 'NCERT Class 12 Chemistry Textbook',
        category: 'Textbooks',
        class: ['12'],
        subject: 'Chemistry',
        type: 'PDF',
        description: 'Official NCERT Chemistry textbook for Class 12 (Part 1 & 2)',
        link: 'https://ncert.nic.in/textbook.php?lech1=0-16',
        provider: 'NCERT',
        icon: 'flask',
        color: '#10b981',
        size: '18 MB',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },

      // VIDEO LECTURES
      {
        id: 'khan-academy-science',
        title: 'Khan Academy Science Lectures',
        category: 'Video Lectures',
        class: ['10', '12'],
        subject: 'Science',
        type: 'Video',
        description: 'Free video lectures covering all science topics with practice exercises',
        link: 'https://www.khanacademy.org/science',
        provider: 'Khan Academy',
        icon: 'play-circle',
        color: '#1392ec',
        size: 'Online',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'unacademy-jee',
        title: 'Unacademy JEE Preparation',
        category: 'Video Lectures',
        class: ['12'],
        subject: 'JEE',
        type: 'Video',
        description: 'Comprehensive JEE Main & Advanced preparation videos by top educators',
        link: 'https://unacademy.com/goal/jee-main-and-advanced-preparation/TMUVD',
        provider: 'Unacademy',
        icon: 'school',
        color: '#10b981',
        size: 'Online',
        language: 'English/Hindi',
        isPopular: true,
        isFree: false,
      },
      {
        id: 'physics-wallah',
        title: 'Physics Wallah - Free Classes',
        category: 'Video Lectures',
        class: ['10', '12'],
        subject: 'Science',
        type: 'Video',
        description: 'Free quality education for JEE/NEET with detailed explanations',
        link: 'https://www.youtube.com/@PhysicsWallah',
        provider: 'Physics Wallah',
        icon: 'logo-youtube',
        color: '#ef4444',
        size: 'Online',
        language: 'Hindi/English',
        isPopular: true,
        isFree: true,
      },

      // PRACTICE TESTS & QUESTION BANKS
      {
        id: 'nta-mock-tests',
        title: 'NTA Mock Tests (JEE/NEET)',
        category: 'Practice Tests',
        class: ['12'],
        subject: 'JEE/NEET',
        type: 'Online Test',
        description: 'Official mock tests by National Testing Agency for JEE and NEET',
        link: 'https://nta.ac.in/Downloads',
        provider: 'NTA',
        icon: 'document-text',
        color: '#f59e0b',
        size: 'Online',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'cbse-sample-papers',
        title: 'CBSE Sample Papers & Previous Years',
        category: 'Practice Tests',
        class: ['10', '12'],
        subject: 'All',
        type: 'PDF',
        description: 'Official CBSE sample papers and previous year question papers',
        link: 'https://cbseacademic.nic.in/SQP_CLASSXII_2023_24.html',
        provider: 'CBSE',
        icon: 'clipboard',
        color: '#1392ec',
        size: '5 MB',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },

      // REFERENCE BOOKS
      {
        id: 'rd-sharma-maths',
        title: 'RD Sharma Mathematics Solutions',
        category: 'Reference Books',
        class: ['10', '12'],
        subject: 'Mathematics',
        type: 'PDF',
        description: 'Complete solutions to RD Sharma mathematics problems',
        link: 'https://www.learncbse.in/rd-sharma-class-10-solutions/',
        provider: 'Learn CBSE',
        icon: 'calculator',
        color: '#8b5cf6',
        size: '25 MB',
        language: 'English',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'hc-verma-physics',
        title: 'HC Verma Concepts of Physics',
        category: 'Reference Books',
        class: ['12'],
        subject: 'Physics',
        type: 'PDF',
        description: 'Best book for JEE Physics preparation with detailed concepts',
        link: 'https://www.google.com/search?q=HC+Verma+Physics+PDF',
        provider: 'HC Verma',
        icon: 'flash',
        color: '#ef4444',
        size: '30 MB',
        language: 'English',
        isPopular: true,
        isFree: false,
      },

      // USEFUL WEBSITES & APPS
      {
        id: 'diksha-app',
        title: 'DIKSHA - Digital Learning Platform',
        category: 'Apps & Websites',
        class: ['10', '12'],
        subject: 'All',
        type: 'App/Website',
        description: 'Government of India\'s official digital learning platform with free content',
        link: 'https://diksha.gov.in/',
        provider: 'NCERT/MHRD',
        icon: 'phone-portrait',
        color: '#10b981',
        size: 'App',
        language: 'Multiple',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'swayam-courses',
        title: 'SWAYAM - Free Online Courses',
        category: 'Apps & Websites',
        class: ['12', 'Pass-Out'],
        subject: 'All',
        type: 'Website',
        description: 'Free online courses by top Indian universities and IITs',
        link: 'https://swayam.gov.in/',
        provider: 'MHRD',
        icon: 'desktop',
        color: '#1392ec',
        size: 'Online',
        language: 'English/Hindi',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'doubtnut-app',
        title: 'Doubtnut - Doubt Solving App',
        category: 'Apps & Websites',
        class: ['10', '12'],
        subject: 'All',
        type: 'App',
        description: 'Get instant solutions to your doubts by clicking a photo',
        link: 'https://www.doubtnut.com/',
        provider: 'Doubtnut',
        icon: 'help-circle',
        color: '#f59e0b',
        size: 'App',
        language: 'Hindi/English',
        isPopular: true,
        isFree: true,
      },

      // GOVERNMENT RESOURCES
      {
        id: 'nios-study-material',
        title: 'NIOS Study Material',
        category: 'Government Resources',
        class: ['10', '12'],
        subject: 'All',
        type: 'PDF',
        description: 'National Institute of Open Schooling study materials',
        link: 'https://www.nios.ac.in/online-course-material.aspx',
        provider: 'NIOS',
        icon: 'library',
        color: '#64748b',
        size: 'Multiple',
        language: 'English/Hindi',
        isPopular: false,
        isFree: true,
      },
      {
        id: 'epathshala',
        title: 'e-Pathshala - Digital Textbooks',
        category: 'Government Resources',
        class: ['10', '12'],
        subject: 'All',
        type: 'App/Website',
        description: 'NCERT textbooks and resources in digital format',
        link: 'https://epathshala.nic.in/',
        provider: 'NCERT',
        icon: 'book',
        color: '#1392ec',
        size: 'App',
        language: 'Multiple',
        isPopular: true,
        isFree: true,
      },

      // EXAM PREPARATION
      {
        id: 'jee-syllabus',
        title: 'JEE Main & Advanced Syllabus',
        category: 'Exam Preparation',
        class: ['12'],
        subject: 'JEE',
        type: 'PDF',
        description: 'Complete syllabus and exam pattern for JEE Main and Advanced',
        link: 'https://jeemain.nta.nic.in/syllabus/',
        provider: 'NTA',
        icon: 'document',
        color: '#1392ec',
        size: '2 MB',
        language: 'English',
        isPopular: true,
        isFree: true,
      },
      {
        id: 'neet-syllabus',
        title: 'NEET UG Syllabus & Pattern',
        category: 'Exam Preparation',
        class: ['12'],
        subject: 'NEET',
        type: 'PDF',
        description: 'Complete syllabus and exam pattern for NEET UG',
        link: 'https://neet.nta.nic.in/syllabus/',
        provider: 'NTA',
        icon: 'medical',
        color: '#ef4444',
        size: '2 MB',
        language: 'English',
        isPopular: true,
        isFree: true,
      },
    ];
  }

  // Get all resources
  getResources() {
    return this.resources;
  }

  // Filter resources
  filterResources(filters) {
    let filtered = [...this.resources];

    if (filters.category && filters.category !== 'All') {
      filtered = filtered.filter(r => r.category === filters.category);
    }

    if (filters.class && filters.class !== 'All') {
      filtered = filtered.filter(r => r.class.includes(filters.class));
    }

    if (filters.subject && filters.subject !== 'All') {
      filtered = filtered.filter(r => r.subject === filters.subject || r.subject === 'All');
    }

    if (filters.isFree !== undefined) {
      filtered = filtered.filter(r => r.isFree === filters.isFree);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(r =>
        r.title.toLowerCase().includes(searchLower) ||
        r.description.toLowerCase().includes(searchLower) ||
        r.provider.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }

  // Get popular resources
  getPopularResources(limit = 6) {
    return this.resources.filter(r => r.isPopular).slice(0, limit);
  }

  // Get resource by ID
  getResourceById(id) {
    return this.resources.find(r => r.id === id);
  }

  // Get resources by category
  getResourcesByCategory(category) {
    return this.resources.filter(r => r.category === category);
  }
}

module.exports = new ResourcesDataService();
