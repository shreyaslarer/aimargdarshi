const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Lesson = require('./models/Lesson');

dotenv.config();

const lessons = [
  // Science - Physics
  {
    topicId: 'physics-1',
    subjectId: 'physics',
    stream: 'science',
    name: 'Mechanics Fundamentals',
    description: 'Learn the basics of motion, force, and energy',
    difficulty: 'beginner',
    content: `# Mechanics Fundamentals

## Introduction
Mechanics is the branch of physics that deals with motion and forces.

## Key Concepts
1. **Newton's Laws of Motion**
   - First Law: Law of Inertia
   - Second Law: F = ma
   - Third Law: Action and Reaction

2. **Types of Motion**
   - Linear Motion
   - Circular Motion
   - Projectile Motion

## Practice Problems
Work through examples to master these concepts.`,
    duration: 20,
    keyPoints: [
      "Newton's Three Laws of Motion",
      'Force, Mass, and Acceleration relationship',
      'Types of motion in physics',
      'Real-world applications',
    ],
    prerequisites: [],
    quiz: [
      {
        question: "What is Newton's Second Law of Motion?",
        options: ['F = ma', 'E = mc²', 'v = u + at', 'P = mv'],
        correctAnswer: 0,
        explanation: "Newton's Second Law states that Force equals mass times acceleration (F = ma)",
      },
      {
        question: 'Which law explains why we wear seatbelts?',
        options: ['Law of Gravity', 'Law of Inertia', 'Law of Conservation', 'Law of Thermodynamics'],
        correctAnswer: 1,
        explanation: "The Law of Inertia (Newton's First Law) explains that objects in motion tend to stay in motion",
      },
    ],
    passingScore: 70,
    order: 1,
  },
  {
    topicId: 'physics-2',
    subjectId: 'physics',
    stream: 'science',
    name: 'Thermodynamics Basics',
    description: 'Understanding heat, temperature, and energy transfer',
    difficulty: 'intermediate',
    content: `# Thermodynamics Basics

## What is Thermodynamics?
The study of heat, energy, and their transformations.

## Laws of Thermodynamics
1. **Zeroth Law**: Thermal Equilibrium
2. **First Law**: Energy Conservation
3. **Second Law**: Entropy
4. **Third Law**: Absolute Zero

## Applications
- Heat engines
- Refrigerators
- Power plants`,
    duration: 25,
    keyPoints: [
      'Four Laws of Thermodynamics',
      'Heat vs Temperature',
      'Energy Transfer Methods',
      'Real-world applications',
    ],
    prerequisites: ['physics-mechanics'],
    quiz: [
      {
        question: 'What does the First Law of Thermodynamics state?',
        options: [
          'Energy cannot be created or destroyed',
          'Heat flows from hot to cold',
          'Entropy always increases',
          'Temperature is constant',
        ],
        correctAnswer: 0,
        explanation: 'The First Law states that energy cannot be created or destroyed, only transformed',
      },
    ],
    passingScore: 70,
    order: 2,
  },

  // Commerce - Accountancy
  {
    topicId: 'accountancy-1',
    subjectId: 'accountancy',
    stream: 'commerce',
    name: 'Introduction to Accounting',
    description: 'Learn the fundamentals of accounting and bookkeeping',
    difficulty: 'beginner',
    content: `# Introduction to Accounting

## What is Accounting?
The systematic recording, reporting, and analysis of financial transactions.

## Basic Accounting Equation
**Assets = Liabilities + Owner's Equity**

## Types of Accounts
1. **Assets**: What you own
2. **Liabilities**: What you owe
3. **Equity**: Owner's investment
4. **Revenue**: Income earned
5. **Expenses**: Costs incurred

## Double Entry System
Every transaction affects at least two accounts.`,
    duration: 20,
    keyPoints: [
      'Accounting Equation',
      'Types of Accounts',
      'Double Entry Bookkeeping',
      'Debit and Credit Rules',
    ],
    prerequisites: [],
    quiz: [
      {
        question: 'What is the basic accounting equation?',
        options: [
          'Assets = Liabilities + Equity',
          'Revenue = Expenses + Profit',
          'Debit = Credit',
          'Income = Assets - Liabilities',
        ],
        correctAnswer: 0,
        explanation: 'The fundamental accounting equation is Assets = Liabilities + Equity',
      },
    ],
    passingScore: 70,
    order: 1,
  },

  // Arts - Literature
  {
    topicId: 'literature-1',
    subjectId: 'literature',
    stream: 'arts',
    name: 'Introduction to Poetry',
    description: 'Explore the world of poetry and poetic devices',
    difficulty: 'beginner',
    content: `# Introduction to Poetry

## What is Poetry?
Poetry is a form of literary art that uses aesthetic and rhythmic qualities of language.

## Poetic Devices
1. **Metaphor**: Comparison without using "like" or "as"
2. **Simile**: Comparison using "like" or "as"
3. **Alliteration**: Repetition of consonant sounds
4. **Rhyme**: Repetition of similar sounds

## Types of Poetry
- Sonnet
- Haiku
- Free Verse
- Ballad

## Famous Poets
Learn about Shakespeare, Wordsworth, and modern poets.`,
    duration: 15,
    keyPoints: [
      'Poetic Devices',
      'Types of Poetry',
      'Analyzing Poetry',
      'Famous Poets and Works',
    ],
    prerequisites: [],
    quiz: [
      {
        question: 'What is a metaphor?',
        options: [
          'A direct comparison without "like" or "as"',
          'A comparison using "like" or "as"',
          'Repetition of sounds',
          'A 14-line poem',
        ],
        correctAnswer: 0,
        explanation: 'A metaphor is a direct comparison between two things without using "like" or "as"',
      },
    ],
    passingScore: 70,
    order: 1,
  },

  // Humanities - Psychology
  {
    topicId: 'psychology-1',
    subjectId: 'psychology',
    stream: 'humanities',
    name: 'Introduction to Psychology',
    description: 'Understanding human behavior and mental processes',
    difficulty: 'beginner',
    content: `# Introduction to Psychology

## What is Psychology?
The scientific study of mind and behavior.

## Major Perspectives
1. **Biological**: Brain and nervous system
2. **Cognitive**: Mental processes
3. **Behavioral**: Observable behavior
4. **Humanistic**: Personal growth

## Key Areas
- Developmental Psychology
- Social Psychology
- Clinical Psychology
- Cognitive Psychology

## Research Methods
Learn how psychologists conduct studies.`,
    duration: 20,
    keyPoints: [
      'Definition of Psychology',
      'Major Perspectives',
      'Research Methods',
      'Applications in Daily Life',
    ],
    prerequisites: [],
    quiz: [
      {
        question: 'What does psychology study?',
        options: [
          'Mind and behavior',
          'Only mental illness',
          'Only brain structure',
          'Only social interactions',
        ],
        correctAnswer: 0,
        explanation: 'Psychology is the scientific study of both mind and behavior',
      },
    ],
    passingScore: 70,
    order: 1,
  },

  // Vocational - Electrical
  {
    topicId: 'electrical-1',
    subjectId: 'electrical',
    stream: 'vocational',
    name: 'Electrical Fundamentals',
    description: 'Learn basic electrical concepts and safety',
    difficulty: 'beginner',
    content: `# Electrical Fundamentals

## Basic Concepts
1. **Voltage (V)**: Electrical pressure
2. **Current (I)**: Flow of electrons
3. **Resistance (R)**: Opposition to flow

## Ohm's Law
**V = I × R**

## Safety First
- Always turn off power before working
- Use proper tools
- Wear protective equipment
- Check for live wires

## Basic Components
- Wires and Cables
- Switches
- Fuses and Circuit Breakers
- Outlets and Plugs`,
    duration: 25,
    keyPoints: [
      "Ohm's Law",
      'Electrical Safety',
      'Basic Components',
      'Circuit Basics',
    ],
    prerequisites: [],
    quiz: [
      {
        question: "What is Ohm's Law?",
        options: ['V = I × R', 'P = V × I', 'E = mc²', 'F = ma'],
        correctAnswer: 0,
        explanation: "Ohm's Law states that Voltage equals Current times Resistance (V = I × R)",
      },
    ],
    passingScore: 70,
    order: 1,
  },
  // Science - Chemistry
  {
    topicId: 'chemistry-1',
    subjectId: 'chemistry',
    stream: 'science',
    name: 'Atomic Structure',
    description: 'Understanding atoms, electrons, and chemical bonding',
    difficulty: 'beginner',
    content: 'Basic atomic structure and periodic table concepts',
    duration: 20,
    keyPoints: ['Atomic structure', 'Electrons and protons', 'Chemical bonding', 'Periodic table'],
    prerequisites: [],
    quiz: [
      {
        question: 'What is the atomic number of an element?',
        options: ['Number of protons', 'Number of neutrons', 'Number of electrons', 'Atomic mass'],
        correctAnswer: 0,
        explanation: 'Atomic number is the number of protons in the nucleus',
      },
    ],
    passingScore: 70,
    order: 1,
  },
  // Science - Mathematics
  {
    topicId: 'mathematics-1',
    subjectId: 'mathematics',
    stream: 'science',
    name: 'Algebra Basics',
    description: 'Fundamental algebraic concepts and equations',
    difficulty: 'beginner',
    content: 'Basic algebra, equations, and problem solving',
    duration: 20,
    keyPoints: ['Linear equations', 'Quadratic equations', 'Polynomials', 'Factorization'],
    prerequisites: [],
    quiz: [
      {
        question: 'Solve: 2x + 5 = 15',
        options: ['x = 5', 'x = 10', 'x = 7.5', 'x = 20'],
        correctAnswer: 0,
        explanation: '2x = 10, therefore x = 5',
      },
    ],
    passingScore: 70,
    order: 1,
  },
  // Science - Biology
  {
    topicId: 'biology-1',
    subjectId: 'biology',
    stream: 'science',
    name: 'Cell Biology',
    description: 'Structure and function of cells',
    difficulty: 'beginner',
    content: 'Understanding cells, the basic unit of life',
    duration: 20,
    keyPoints: ['Cell structure', 'Cell organelles', 'Cell division', 'Cell membrane'],
    prerequisites: [],
    quiz: [
      {
        question: 'What is the powerhouse of the cell?',
        options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Chloroplast'],
        correctAnswer: 0,
        explanation: 'Mitochondria produces energy (ATP) for the cell',
      },
    ],
    passingScore: 70,
    order: 1,
  },
  // Commerce - Business
  {
    topicId: 'business-1',
    subjectId: 'business',
    stream: 'commerce',
    name: 'Business Fundamentals',
    description: 'Introduction to business concepts',
    difficulty: 'beginner',
    content: 'Basic business principles and management',
    duration: 20,
    keyPoints: ['Business types', 'Management', 'Marketing', 'Finance'],
    prerequisites: [],
    quiz: [
      {
        question: 'What are the 4 Ps of Marketing?',
        options: ['Product, Price, Place, Promotion', 'Profit, People, Plan, Process', 'Price, Profit, Product, People', 'Plan, Product, Price, Profit'],
        correctAnswer: 0,
        explanation: 'The 4 Ps are Product, Price, Place, and Promotion',
      },
    ],
    passingScore: 70,
    order: 1,
  },
  // Commerce - Economics
  {
    topicId: 'economics-1',
    subjectId: 'economics',
    stream: 'commerce',
    name: 'Economic Basics',
    description: 'Introduction to economics',
    difficulty: 'beginner',
    content: 'Basic economic concepts and principles',
    duration: 20,
    keyPoints: ['Supply and demand', 'Market economy', 'GDP', 'Inflation'],
    prerequisites: [],
    quiz: [
      {
        question: 'What happens when demand increases and supply stays constant?',
        options: ['Price increases', 'Price decreases', 'Price stays same', 'Market collapses'],
        correctAnswer: 0,
        explanation: 'When demand increases with constant supply, prices rise',
      },
    ],
    passingScore: 70,
    order: 1,
  },
];

async function seedLessons() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    // Clear existing lessons
    await Lesson.deleteMany({});
    console.log('Cleared existing lessons');

    // Insert new lessons
    await Lesson.insertMany(lessons);
    console.log(`✅ Seeded ${lessons.length} lessons successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding lessons:', error);
    process.exit(1);
  }
}

seedLessons();
