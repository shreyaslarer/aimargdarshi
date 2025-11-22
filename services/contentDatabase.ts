/**
 * Complete Content Database
 * Full learning materials for every topic in every stream
 * Each topic includes: description, lessons, examples, exercises, resources
 */

export interface TopicContent {
  topicId: string;
  name: string;
  duration: number;
  difficulty: string;
  order: number;
  description: string;
  objectives: string[];
  lessons: Lesson[];
  examples: Example[];
  exercises: Exercise[];
  resources: Resource[];
  keyTakeaways: string[];
}

export interface Lesson {
  title: string;
  content: string;
  duration: number;
}

export interface Example {
  title: string;
  problem: string;
  solution: string;
  explanation: string;
}

export interface Exercise {
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  type: 'mcq' | 'short-answer' | 'practical';
}

export interface Resource {
  title: string;
  type: 'video' | 'article' | 'practice' | 'reference';
  url?: string;
  description: string;
}

// SCIENCE STREAM - PHYSICS
const PHYSICS_CONTENT: TopicContent[] = [
  {
    topicId: 'physics-1',
    name: 'Introduction to Physics',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Understand the fundamental concepts of physics and its role in understanding the natural world.',
    objectives: [
      'Define physics and its branches',
      'Understand the scientific method',
      'Learn about units and measurements',
      'Understand the importance of physics in daily life'
    ],
    lessons: [
      {
        title: 'What is Physics?',
        content: 'Physics is the natural science that studies matter, energy, and their interactions. It seeks to understand how the universe behaves through observation, experimentation, and mathematical analysis.\n\nPhysics is divided into several branches:\n• Classical Mechanics - Study of motion and forces\n• Thermodynamics - Study of heat and energy\n• Electromagnetism - Study of electric and magnetic fields\n• Optics - Study of light\n• Modern Physics - Quantum mechanics and relativity',
        duration: 8
      },
      {
        title: 'The Scientific Method',
        content: 'The scientific method is a systematic approach to understanding nature:\n\n1. Observation - Notice a phenomenon\n2. Question - Ask why it happens\n3. Hypothesis - Propose an explanation\n4. Experiment - Test the hypothesis\n5. Analysis - Examine the results\n6. Conclusion - Accept, reject, or modify hypothesis\n\nThis method ensures that scientific knowledge is based on evidence and can be verified by others.',
        duration: 7
      },
      {
        title: 'Units and Measurements',
        content: 'Measurements are fundamental to physics. The SI (International System) uses seven base units:\n\n• Length - meter (m)\n• Mass - kilogram (kg)\n• Time - second (s)\n• Electric current - ampere (A)\n• Temperature - kelvin (K)\n• Amount of substance - mole (mol)\n• Luminous intensity - candela (cd)\n\nAll other units are derived from these base units.',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Converting Units',
        problem: 'Convert 5 kilometers to meters',
        solution: '5 km = 5 × 1000 m = 5000 m',
        explanation: 'Since 1 kilometer equals 1000 meters, we multiply by 1000 to convert from km to m.'
      },
      {
        title: 'Scientific Notation',
        problem: 'Express 0.00000045 in scientific notation',
        solution: '4.5 × 10⁻⁷',
        explanation: 'Move the decimal point 7 places to the right, making the exponent negative.'
      }
    ],
    exercises: [
      {
        question: 'Which branch of physics studies the behavior of light?',
        options: ['Mechanics', 'Thermodynamics', 'Optics', 'Electromagnetism'],
        correctAnswer: 'Optics',
        explanation: 'Optics is the branch of physics that studies light and its properties.',
        type: 'mcq'
      },
      {
        question: 'What is the SI unit of mass?',
        options: ['gram', 'kilogram', 'pound', 'newton'],
        correctAnswer: 'kilogram',
        explanation: 'The kilogram (kg) is the SI base unit for mass.',
        type: 'mcq'
      },
      {
        question: 'The scientific method starts with:',
        options: ['Conclusion', 'Observation', 'Experiment', 'Analysis'],
        correctAnswer: 'Observation',
        explanation: 'The scientific method begins with observing a phenomenon.',
        type: 'mcq'
      },
      {
        question: 'Which is NOT a branch of physics?',
        options: ['Mechanics', 'Optics', 'Botany', 'Thermodynamics'],
        correctAnswer: 'Botany',
        explanation: 'Botany is a branch of biology, not physics.',
        type: 'mcq'
      },
      {
        question: 'What does SI stand for?',
        options: ['Standard International', 'System International', 'Scientific Institute', 'Simple Integration'],
        correctAnswer: 'System International',
        explanation: 'SI stands for Système International (International System).',
        type: 'mcq'
      },
      {
        question: 'Physics helps us understand:',
        options: ['Only space', 'Only atoms', 'Natural phenomena', 'Only electricity'],
        correctAnswer: 'Natural phenomena',
        explanation: 'Physics studies all natural phenomena from atoms to galaxies.',
        type: 'mcq'
      },
      {
        question: 'The SI unit of time is:',
        options: ['minute', 'hour', 'second', 'day'],
        correctAnswer: 'second',
        explanation: 'The second (s) is the SI base unit for time.',
        type: 'mcq'
      },
      {
        question: 'Modern physics includes:',
        options: ['Only Newton\'s laws', 'Quantum mechanics and relativity', 'Only mechanics', 'Only optics'],
        correctAnswer: 'Quantum mechanics and relativity',
        explanation: 'Modern physics deals with quantum mechanics and relativity.',
        type: 'mcq'
      },
      {
        question: 'Why is measurement important in physics?',
        options: ['It\'s not important', 'To quantify observations', 'Only for exams', 'To confuse students'],
        correctAnswer: 'To quantify observations',
        explanation: 'Measurements allow us to quantify and verify observations scientifically.',
        type: 'mcq'
      },
      {
        question: 'Physics is called a fundamental science because:',
        options: ['It\'s easy', 'It studies basic principles of nature', 'It\'s old', 'It has few topics'],
        correctAnswer: 'It studies basic principles of nature',
        explanation: 'Physics studies the fundamental principles that govern all natural phenomena.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Physics Video',
        type: 'video',
        description: 'A comprehensive overview of physics and its branches'
      },
      {
        title: 'SI Units Reference Chart',
        type: 'reference',
        description: 'Complete list of SI units and their conversions'
      }
    ],
    keyTakeaways: [
      'Physics is the study of matter, energy, and their interactions',
      'The scientific method provides a systematic approach to understanding nature',
      'SI units provide a universal system for measurements',
      'Physics helps us understand everyday phenomena'
    ]
  },
  {
    topicId: 'physics-2',
    name: 'Mechanics Fundamentals',
    duration: 25,
    difficulty: 'beginner',
    order: 2,
    description: 'Learn the basic concepts of motion, including distance, displacement, speed, velocity, and acceleration.',
    objectives: [
      'Distinguish between distance and displacement',
      'Understand speed and velocity',
      'Learn about acceleration',
      'Solve basic motion problems'
    ],
    lessons: [
      {
        title: 'Distance vs Displacement',
        content: 'Distance is the total path length traveled, while displacement is the shortest straight-line distance from start to finish.\n\nKey differences:\n• Distance is scalar (magnitude only)\n• Displacement is vector (magnitude and direction)\n• Distance is always positive\n• Displacement can be positive, negative, or zero\n\nExample: If you walk 3m east, then 4m north, your distance is 7m but your displacement is 5m (using Pythagoras theorem).',
        duration: 8
      },
      {
        title: 'Speed and Velocity',
        content: 'Speed = Distance / Time (scalar)\nVelocity = Displacement / Time (vector)\n\nAverage speed = Total distance / Total time\nAverage velocity = Total displacement / Total time\n\nUniform motion: constant speed\nNon-uniform motion: changing speed\n\nExample: A car travels 100 km in 2 hours. Its average speed is 50 km/h.',
        duration: 10
      },
      {
        title: 'Acceleration',
        content: 'Acceleration is the rate of change of velocity.\n\nAcceleration = (Final velocity - Initial velocity) / Time\na = (v - u) / t\n\nTypes of acceleration:\n• Positive acceleration - speed increases\n• Negative acceleration (deceleration) - speed decreases\n• Zero acceleration - constant velocity\n\nUnits: m/s² (meters per second squared)',
        duration: 7
      }
    ],
    examples: [
      {
        title: 'Calculating Average Speed',
        problem: 'A car travels 150 km in 3 hours. What is its average speed?',
        solution: 'Average speed = Distance / Time = 150 km / 3 h = 50 km/h',
        explanation: 'Divide the total distance by the total time to get average speed.'
      },
      {
        title: 'Finding Acceleration',
        problem: 'A car accelerates from 10 m/s to 30 m/s in 5 seconds. Find acceleration.',
        solution: 'a = (v - u) / t = (30 - 10) / 5 = 20 / 5 = 4 m/s²',
        explanation: 'Use the formula a = (v - u) / t where v is final velocity and u is initial velocity.'
      }
    ],
    exercises: [
      {
        question: 'If you walk 5m north then 5m south, what is your displacement?',
        options: ['10m', '5m', '0m', '-5m'],
        correctAnswer: '0m',
        explanation: 'You return to your starting point, so displacement is zero.',
        type: 'mcq'
      },
      {
        question: 'A train travels 200 km in 4 hours. What is its average speed?',
        options: ['40 km/h', '50 km/h', '60 km/h', '80 km/h'],
        correctAnswer: '50 km/h',
        explanation: 'Average speed = 200 km / 4 h = 50 km/h',
        type: 'mcq'
      },
      {
        question: 'Distance is a _____ quantity.',
        options: ['vector', 'scalar', 'negative', 'complex'],
        correctAnswer: 'scalar',
        explanation: 'Distance has only magnitude, making it a scalar quantity.',
        type: 'mcq'
      },
      {
        question: 'Velocity is a _____ quantity.',
        options: ['scalar', 'vector', 'constant', 'zero'],
        correctAnswer: 'vector',
        explanation: 'Velocity has both magnitude and direction, making it a vector.',
        type: 'mcq'
      },
      {
        question: 'If a car slows down, it has:',
        options: ['Positive acceleration', 'Negative acceleration', 'No acceleration', 'Constant velocity'],
        correctAnswer: 'Negative acceleration',
        explanation: 'Slowing down means negative acceleration (deceleration).',
        type: 'mcq'
      },
      {
        question: 'The SI unit of acceleration is:',
        options: ['m/s', 'm/s²', 'km/h', 'm²/s'],
        correctAnswer: 'm/s²',
        explanation: 'Acceleration is measured in meters per second squared (m/s²).',
        type: 'mcq'
      },
      {
        question: 'A car at rest has:',
        options: ['Maximum velocity', 'Zero velocity', 'Negative velocity', 'Infinite velocity'],
        correctAnswer: 'Zero velocity',
        explanation: 'An object at rest has zero velocity.',
        type: 'mcq'
      },
      {
        question: 'Speed can never be:',
        options: ['Zero', 'Positive', 'Negative', 'Constant'],
        correctAnswer: 'Negative',
        explanation: 'Speed is always positive or zero, never negative.',
        type: 'mcq'
      },
      {
        question: 'Uniform motion means:',
        options: ['Changing speed', 'Constant speed', 'Zero speed', 'Maximum speed'],
        correctAnswer: 'Constant speed',
        explanation: 'Uniform motion means moving at constant speed.',
        type: 'mcq'
      },
      {
        question: 'To find average speed, divide:',
        options: ['Time by distance', 'Distance by time', 'Speed by time', 'Acceleration by time'],
        correctAnswer: 'Distance by time',
        explanation: 'Average speed = Total distance / Total time',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Motion Graphs Tutorial',
        type: 'video',
        description: 'Learn to interpret distance-time and velocity-time graphs'
      },
      {
        title: 'Kinematics Practice Problems',
        type: 'practice',
        description: '50+ problems on motion with detailed solutions'
      }
    ],
    keyTakeaways: [
      'Distance is total path length; displacement is shortest distance',
      'Speed is scalar; velocity is vector',
      'Acceleration is rate of change of velocity',
      'Equations of motion help solve complex problems'
    ]
  }
];

// SCIENCE STREAM - CHEMISTRY
const CHEMISTRY_CONTENT: TopicContent[] = [
  {
    topicId: 'chemistry-1',
    name: 'Introduction to Chemistry',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Explore the fascinating world of chemistry and understand matter and its properties.',
    objectives: [
      'Define chemistry and its importance',
      'Understand states of matter',
      'Learn about physical and chemical changes',
      'Identify pure substances and mixtures'
    ],
    lessons: [
      {
        title: 'What is Chemistry?',
        content: 'Chemistry is the science that deals with the composition, structure, and properties of matter and the changes it undergoes.\n\nBranches of Chemistry:\n• Organic Chemistry - Study of carbon compounds\n• Inorganic Chemistry - Study of non-carbon compounds\n• Physical Chemistry - Study of physical properties\n• Analytical Chemistry - Identification of substances\n• Biochemistry - Chemistry of living organisms',
        duration: 7
      },
      {
        title: 'States of Matter',
        content: 'Matter exists in three main states:\n\n1. SOLID\n• Fixed shape and volume\n• Particles closely packed\n• Strong intermolecular forces\n• Example: Ice, wood, metal\n\n2. LIQUID\n• Fixed volume, no fixed shape\n• Particles loosely packed\n• Moderate intermolecular forces\n• Example: Water, oil, milk\n\n3. GAS\n• No fixed shape or volume\n• Particles far apart\n• Weak intermolecular forces\n• Example: Air, oxygen, steam',
        duration: 8
      },
      {
        title: 'Physical vs Chemical Changes',
        content: 'PHYSICAL CHANGE:\n• No new substance formed\n• Reversible\n• Examples: Melting ice, dissolving sugar\n\nCHEMICAL CHANGE:\n• New substance formed\n• Usually irreversible\n• Examples: Burning wood, rusting iron\n\nIndicators of chemical change:\n• Color change\n• Gas evolution\n• Temperature change\n• Precipitate formation',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying States of Matter',
        problem: 'Classify: Water vapor, ice cube, liquid water',
        solution: 'Water vapor - Gas, Ice cube - Solid, Liquid water - Liquid',
        explanation: 'Same substance (H₂O) in different states depending on temperature.'
      }
    ],
    exercises: [
      {
        question: 'Which is a chemical change?',
        options: ['Melting ice', 'Burning paper', 'Dissolving salt', 'Breaking glass'],
        correctAnswer: 'Burning paper',
        explanation: 'Burning creates new substances (ash, smoke, gases) - a chemical change.',
        type: 'mcq'
      },
      {
        question: 'Matter is anything that has:',
        options: ['Mass and volume', 'Only mass', 'Only volume', 'Color and shape'],
        correctAnswer: 'Mass and volume',
        explanation: 'Matter is defined as anything that has mass and occupies space (volume).',
        type: 'mcq'
      },
      {
        question: 'Which state of matter has a definite shape and volume?',
        options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
        correctAnswer: 'Solid',
        explanation: 'Solids have both definite shape and definite volume.',
        type: 'mcq'
      },
      {
        question: 'Evaporation is a:',
        options: ['Physical change', 'Chemical change', 'Nuclear change', 'No change'],
        correctAnswer: 'Physical change',
        explanation: 'Evaporation changes state but not chemical composition.',
        type: 'mcq'
      },
      {
        question: 'Which is a pure substance?',
        options: ['Air', 'Distilled water', 'Milk', 'Soil'],
        correctAnswer: 'Distilled water',
        explanation: 'Distilled water contains only H₂O molecules, making it pure.',
        type: 'mcq'
      },
      {
        question: 'A mixture of salt and water is:',
        options: ['Heterogeneous', 'Homogeneous', 'Pure substance', 'Element'],
        correctAnswer: 'Homogeneous',
        explanation: 'Salt dissolves uniformly in water, forming a homogeneous mixture.',
        type: 'mcq'
      },
      {
        question: 'Rusting of iron is a:',
        options: ['Physical change', 'Chemical change', 'No change', 'State change'],
        correctAnswer: 'Chemical change',
        explanation: 'Rusting forms a new substance (iron oxide) - a chemical change.',
        type: 'mcq'
      },
      {
        question: 'Which has the highest kinetic energy?',
        options: ['Solid particles', 'Liquid particles', 'Gas particles', 'All equal'],
        correctAnswer: 'Gas particles',
        explanation: 'Gas particles move fastest and have the highest kinetic energy.',
        type: 'mcq'
      },
      {
        question: 'Condensation is the change from:',
        options: ['Solid to liquid', 'Liquid to gas', 'Gas to liquid', 'Solid to gas'],
        correctAnswer: 'Gas to liquid',
        explanation: 'Condensation is when gas cools and changes to liquid.',
        type: 'mcq'
      },
      {
        question: 'Which is NOT a characteristic of matter?',
        options: ['Has mass', 'Occupies space', 'Has energy', 'Is weightless'],
        correctAnswer: 'Is weightless',
        explanation: 'All matter has weight due to gravity acting on its mass.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'States of Matter Animation',
        type: 'video',
        description: 'Visual representation of particle behavior in different states'
      }
    ],
    keyTakeaways: [
      'Chemistry studies matter and its transformations',
      'Matter exists in solid, liquid, and gas states',
      'Physical changes are reversible; chemical changes create new substances',
      'Understanding chemistry helps explain everyday phenomena'
    ]
  },
  {
    topicId: 'chemistry-2',
    name: 'Atomic Structure',
    duration: 25,
    difficulty: 'beginner',
    order: 2,
    description: 'Discover the structure of atoms and understand subatomic particles.',
    objectives: [
      'Understand atomic structure',
      'Learn about protons, neutrons, and electrons',
      'Calculate atomic number and mass number',
      'Understand isotopes'
    ],
    lessons: [
      {
        title: 'The Atom',
        content: 'An atom is the smallest unit of matter that retains the properties of an element.\n\nStructure:\n• NUCLEUS (center)\n  - Contains protons (+) and neutrons (neutral)\n  - Very small but contains most of the mass\n\n• ELECTRON CLOUD (surrounding)\n  - Contains electrons (-)\n  - Occupies most of the volume\n  - Electrons orbit in shells/energy levels\n\nAtom is electrically neutral: protons = electrons',
        duration: 10
      },
      {
        title: 'Atomic Number and Mass Number',
        content: 'ATOMIC NUMBER (Z):\n• Number of protons in nucleus\n• Defines the element\n• Also equals number of electrons in neutral atom\n\nMASS NUMBER (A):\n• Total protons + neutrons\n• A = Z + N (where N = neutrons)\n\nExample: Carbon-12\n• Atomic number = 6 (6 protons)\n• Mass number = 12 (6 protons + 6 neutrons)\n• Electrons = 6',
        duration: 10
      },
      {
        title: 'Isotopes',
        content: 'Isotopes are atoms of the same element with different numbers of neutrons.\n\nSame:\n• Atomic number (protons)\n• Chemical properties\n• Number of electrons\n\nDifferent:\n• Mass number\n• Physical properties\n• Stability\n\nExample: Carbon isotopes\n• Carbon-12: 6 protons, 6 neutrons\n• Carbon-13: 6 protons, 7 neutrons\n• Carbon-14: 6 protons, 8 neutrons (radioactive)',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Finding Neutrons',
        problem: 'Oxygen has atomic number 8 and mass number 16. How many neutrons?',
        solution: 'Neutrons = Mass number - Atomic number = 16 - 8 = 8 neutrons',
        explanation: 'Subtract protons from total nucleons to get neutrons.'
      }
    ],
    exercises: [
      {
        question: 'What determines the identity of an element?',
        options: ['Number of neutrons', 'Number of protons', 'Number of electrons', 'Mass number'],
        correctAnswer: 'Number of protons',
        explanation: 'The atomic number (number of protons) uniquely identifies each element.',
        type: 'mcq'
      },
      {
        question: 'An atom has 6 protons and 8 neutrons. Its mass number is:',
        options: ['6', '8', '14', '2'],
        correctAnswer: '14',
        explanation: 'Mass number = protons + neutrons = 6 + 8 = 14',
        type: 'mcq'
      },
      {
        question: 'Electrons are found in:',
        options: ['Nucleus', 'Orbits around nucleus', 'Protons', 'Neutrons'],
        correctAnswer: 'Orbits around nucleus',
        explanation: 'Electrons orbit the nucleus in specific energy levels.',
        type: 'mcq'
      },
      {
        question: 'Which particle has no charge?',
        options: ['Proton', 'Electron', 'Neutron', 'Ion'],
        correctAnswer: 'Neutron',
        explanation: 'Neutrons are electrically neutral (no charge).',
        type: 'mcq'
      },
      {
        question: 'Isotopes have the same number of:',
        options: ['Neutrons', 'Protons', 'Electrons and neutrons', 'Mass number'],
        correctAnswer: 'Protons',
        explanation: 'Isotopes are atoms of the same element with different neutron numbers.',
        type: 'mcq'
      },
      {
        question: 'The atomic number of carbon is 6. This means it has:',
        options: ['6 neutrons', '6 protons', '6 electrons and protons', '6 mass units'],
        correctAnswer: '6 protons',
        explanation: 'Atomic number equals the number of protons.',
        type: 'mcq'
      },
      {
        question: 'Which particle has the smallest mass?',
        options: ['Proton', 'Neutron', 'Electron', 'All equal'],
        correctAnswer: 'Electron',
        explanation: 'Electrons have much smaller mass than protons or neutrons.',
        type: 'mcq'
      },
      {
        question: 'A neutral atom has equal numbers of:',
        options: ['Protons and neutrons', 'Protons and electrons', 'Neutrons and electrons', 'None of these'],
        correctAnswer: 'Protons and electrons',
        explanation: 'In a neutral atom, positive protons equal negative electrons.',
        type: 'mcq'
      },
      {
        question: 'The nucleus contains:',
        options: ['Only protons', 'Only neutrons', 'Protons and neutrons', 'Electrons'],
        correctAnswer: 'Protons and neutrons',
        explanation: 'The nucleus is made of protons and neutrons.',
        type: 'mcq'
      },
      {
        question: 'If an atom loses an electron, it becomes:',
        options: ['Negative ion', 'Positive ion', 'Neutral', 'Isotope'],
        correctAnswer: 'Positive ion',
        explanation: 'Losing an electron leaves more protons than electrons, making it positive.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Atomic Structure 3D Model',
        type: 'video',
        description: 'Interactive visualization of atomic structure'
      }
    ],
    keyTakeaways: [
      'Atoms consist of protons, neutrons, and electrons',
      'Atomic number = protons; Mass number = protons + neutrons',
      'Isotopes have same protons but different neutrons',
      'Electrons determine chemical behavior'
    ]
  }
];

// SCIENCE STREAM - MATHEMATICS
const MATHEMATICS_CONTENT: TopicContent[] = [
  {
    topicId: 'math-1',
    name: 'Number Systems',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Master different types of numbers and their properties.',
    objectives: [
      'Understand natural, whole, and integer numbers',
      'Learn about rational and irrational numbers',
      'Understand real numbers',
      'Perform operations on different number types'
    ],
    lessons: [
      {
        title: 'Types of Numbers',
        content: 'NATURAL NUMBERS (N):\n• Counting numbers: 1, 2, 3, 4, ...\n• Used for counting objects\n\nWHOLE NUMBERS (W):\n• Natural numbers + zero: 0, 1, 2, 3, ...\n\nINTEGERS (Z):\n• Whole numbers + negative numbers\n• ..., -3, -2, -1, 0, 1, 2, 3, ...\n\nRATIONAL NUMBERS (Q):\n• Numbers that can be expressed as p/q where q ≠ 0\n• Examples: 1/2, 3/4, -5/7, 0.5, 2 (can be written as 2/1)\n\nIRRATIONAL NUMBERS:\n• Cannot be expressed as fractions\n• Non-terminating, non-repeating decimals\n• Examples: √2, π, e',
        duration: 10
      },
      {
        title: 'Real Numbers',
        content: 'REAL NUMBERS (R):\n• All rational and irrational numbers combined\n• Can be represented on a number line\n• Include all numbers we use in everyday life\n\nProperties of Real Numbers:\n1. Closure: a + b and a × b are real numbers\n2. Commutative: a + b = b + a, a × b = b × a\n3. Associative: (a + b) + c = a + (b + c)\n4. Distributive: a(b + c) = ab + ac\n5. Identity: a + 0 = a, a × 1 = a\n6. Inverse: a + (-a) = 0, a × (1/a) = 1',
        duration: 10
      }
    ],
    examples: [
      {
        title: 'Classifying Numbers',
        problem: 'Classify: 5, -3, 0.5, √3, 0',
        solution: '5: Natural, Whole, Integer, Rational, Real\n-3: Integer, Rational, Real\n0.5: Rational, Real\n√3: Irrational, Real\n0: Whole, Integer, Rational, Real',
        explanation: 'Each number belongs to multiple sets based on its properties.'
      }
    ],
    exercises: [
      {
        question: 'Which is an irrational number?',
        options: ['0.5', '1/3', '√4', '√5'],
        correctAnswer: '√5',
        explanation: '√5 cannot be expressed as a fraction and has non-repeating decimals.',
        type: 'mcq'
      },
      {
        question: 'Which is a natural number?',
        options: ['-1', '0', '1', '0.5'],
        correctAnswer: '1',
        explanation: 'Natural numbers are positive integers: 1, 2, 3, ...',
        type: 'mcq'
      },
      {
        question: 'Which set includes negative numbers?',
        options: ['Natural numbers', 'Whole numbers', 'Integers', 'Counting numbers'],
        correctAnswer: 'Integers',
        explanation: 'Integers include negative numbers, zero, and positive numbers.',
        type: 'mcq'
      },
      {
        question: 'π (pi) is a:',
        options: ['Rational number', 'Irrational number', 'Whole number', 'Integer'],
        correctAnswer: 'Irrational number',
        explanation: 'π has non-repeating, non-terminating decimals.',
        type: 'mcq'
      },
      {
        question: 'Which is a rational number?',
        options: ['√2', 'π', '0.75', '√3'],
        correctAnswer: '0.75',
        explanation: '0.75 = 3/4, which can be expressed as a fraction.',
        type: 'mcq'
      },
      {
        question: 'The smallest whole number is:',
        options: ['-1', '0', '1', 'No smallest'],
        correctAnswer: '0',
        explanation: 'Whole numbers start from 0: 0, 1, 2, 3, ...',
        type: 'mcq'
      },
      {
        question: 'Which is NOT a real number?',
        options: ['5', '-3', '√-1', '0'],
        correctAnswer: '√-1',
        explanation: '√-1 is an imaginary number, not a real number.',
        type: 'mcq'
      },
      {
        question: 'Between any two rational numbers, there are:',
        options: ['No numbers', 'One number', 'Infinite numbers', 'Two numbers'],
        correctAnswer: 'Infinite numbers',
        explanation: 'There are infinitely many rational numbers between any two rationals.',
        type: 'mcq'
      },
      {
        question: 'Which is the additive identity?',
        options: ['0', '1', '-1', '∞'],
        correctAnswer: '0',
        explanation: 'Adding 0 to any number gives the same number (a + 0 = a).',
        type: 'mcq'
      },
      {
        question: 'The multiplicative identity is:',
        options: ['0', '1', '-1', '2'],
        correctAnswer: '1',
        explanation: 'Multiplying any number by 1 gives the same number (a × 1 = a).',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Number Line Interactive',
        type: 'practice',
        description: 'Practice plotting different types of numbers'
      }
    ],
    keyTakeaways: [
      'Numbers are classified into various sets',
      'Rational numbers can be expressed as fractions',
      'Irrational numbers have non-repeating decimals',
      'Real numbers include all rational and irrational numbers'
    ]
  },
  {
    topicId: 'math-2',
    name: 'Algebra Fundamentals',
    duration: 25,
    difficulty: 'beginner',
    order: 2,
    description: 'Learn the basics of algebra including variables, expressions, and equations.',
    objectives: [
      'Understand variables and constants',
      'Learn algebraic expressions',
      'Simplify expressions',
      'Solve simple equations'
    ],
    lessons: [
      {
        title: 'Variables and Constants',
        content: 'VARIABLE:\n• A symbol (usually a letter) that represents an unknown value\n• Can take different values\n• Examples: x, y, z, a, b\n\nCONSTANT:\n• A fixed value that doesn\'t change\n• Examples: 5, -3, π, 2.5\n\nCOEFFICIENT:\n• Number multiplied with a variable\n• In 5x, 5 is the coefficient\n\nTERM:\n• A single number or variable, or numbers and variables multiplied together\n• Examples: 5, x, 3y, -2ab',
        duration: 8
      },
      {
        title: 'Algebraic Expressions',
        content: 'An algebraic expression is a combination of variables, constants, and operations.\n\nTypes:\n• MONOMIAL: One term (5x)\n• BINOMIAL: Two terms (3x + 2)\n• TRINOMIAL: Three terms (x² + 2x + 1)\n• POLYNOMIAL: Many terms\n\nLike Terms:\n• Terms with same variables and powers\n• Can be combined\n• Examples: 3x and 5x are like terms\n• 3x² and 5x are NOT like terms',
        duration: 10
      },
      {
        title: 'Simplifying Expressions',
        content: 'Steps to simplify:\n1. Remove brackets using distributive property\n2. Combine like terms\n3. Arrange in standard form\n\nExample:\n3(x + 2) + 2(x - 1)\n= 3x + 6 + 2x - 2\n= 5x + 4\n\nRules:\n• a + a = 2a\n• a × a = a²\n• a - a = 0\n• a ÷ a = 1 (a ≠ 0)',
        duration: 7
      }
    ],
    examples: [
      {
        title: 'Combining Like Terms',
        problem: 'Simplify: 5x + 3y - 2x + 4y',
        solution: '= (5x - 2x) + (3y + 4y) = 3x + 7y',
        explanation: 'Group and combine like terms separately.'
      }
    ],
    exercises: [
      {
        question: 'Simplify: 2(x + 3) + 3(x - 1)',
        options: ['5x + 3', '5x + 9', '5x - 3', '2x + 3'],
        correctAnswer: '5x + 3',
        explanation: '2x + 6 + 3x - 3 = 5x + 3',
        type: 'mcq'
      },
      {
        question: 'Solve: x + 5 = 12',
        options: ['x = 5', 'x = 7', 'x = 12', 'x = 17'],
        correctAnswer: 'x = 7',
        explanation: 'Subtract 5 from both sides: x = 12 - 5 = 7',
        type: 'mcq'
      },
      {
        question: 'What is 3x + 2x?',
        options: ['5x', '6x', '5x²', '6'],
        correctAnswer: '5x',
        explanation: 'Combine like terms: 3x + 2x = 5x',
        type: 'mcq'
      },
      {
        question: 'Solve: 2x = 10',
        options: ['x = 2', 'x = 5', 'x = 8', 'x = 20'],
        correctAnswer: 'x = 5',
        explanation: 'Divide both sides by 2: x = 10/2 = 5',
        type: 'mcq'
      },
      {
        question: 'Simplify: 4x - x',
        options: ['3x', '4x', '5x', '3'],
        correctAnswer: '3x',
        explanation: '4x - 1x = 3x',
        type: 'mcq'
      },
      {
        question: 'What is the coefficient of x in 7x?',
        options: ['1', '7', 'x', '7x'],
        correctAnswer: '7',
        explanation: 'The coefficient is the number multiplying the variable.',
        type: 'mcq'
      },
      {
        question: 'Solve: x - 3 = 5',
        options: ['x = 2', 'x = 3', 'x = 5', 'x = 8'],
        correctAnswer: 'x = 8',
        explanation: 'Add 3 to both sides: x = 5 + 3 = 8',
        type: 'mcq'
      },
      {
        question: 'Simplify: 5(2x)',
        options: ['7x', '10x', '5x', '2x'],
        correctAnswer: '10x',
        explanation: 'Multiply: 5 × 2x = 10x',
        type: 'mcq'
      },
      {
        question: 'What is a variable?',
        options: ['A fixed number', 'An unknown value', 'An operation', 'A constant'],
        correctAnswer: 'An unknown value',
        explanation: 'A variable represents an unknown or changing value.',
        type: 'mcq'
      },
      {
        question: 'Solve: x/2 = 4',
        options: ['x = 2', 'x = 4', 'x = 6', 'x = 8'],
        correctAnswer: 'x = 8',
        explanation: 'Multiply both sides by 2: x = 4 × 2 = 8',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Algebra Basics Video Series',
        type: 'video',
        description: 'Step-by-step algebra tutorials'
      }
    ],
    keyTakeaways: [
      'Variables represent unknown values',
      'Like terms can be combined',
      'Use distributive property to expand brackets',
      'Simplify by combining like terms'
    ]
  }
];

// SCIENCE STREAM - BIOLOGY
const BIOLOGY_CONTENT: TopicContent[] = [
  {
    topicId: 'biology-1',
    name: 'Introduction to Biology',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Explore the science of life and living organisms.',
    objectives: [
      'Define biology and its branches',
      'Understand characteristics of living things',
      'Learn about levels of organization',
      'Understand the scientific classification'
    ],
    lessons: [
      {
        title: 'What is Biology?',
        content: 'Biology is the scientific study of life and living organisms.\n\nMajor Branches:\n• BOTANY - Study of plants\n• ZOOLOGY - Study of animals\n• MICROBIOLOGY - Study of microorganisms\n• GENETICS - Study of heredity\n• ECOLOGY - Study of organisms and environment\n• ANATOMY - Study of body structure\n• PHYSIOLOGY - Study of body functions',
        duration: 7
      },
      {
        title: 'Characteristics of Life',
        content: 'All living things share these characteristics:\n\n1. ORGANIZATION - Made of cells\n2. METABOLISM - Chemical reactions for energy\n3. GROWTH - Increase in size/number of cells\n4. REPRODUCTION - Produce offspring\n5. RESPONSE - React to stimuli\n6. HOMEOSTASIS - Maintain internal balance\n7. ADAPTATION - Evolve over time\n\nIf something has ALL these characteristics, it\'s alive!',
        duration: 8
      },
      {
        title: 'Levels of Organization',
        content: 'Life is organized in a hierarchy:\n\n1. ATOM - Smallest unit of matter\n2. MOLECULE - Atoms bonded together\n3. ORGANELLE - Specialized cell structures\n4. CELL - Basic unit of life\n5. TISSUE - Group of similar cells\n6. ORGAN - Tissues working together\n7. ORGAN SYSTEM - Organs working together\n8. ORGANISM - Complete living thing\n9. POPULATION - Same species in an area\n10. COMMUNITY - Different species together\n11. ECOSYSTEM - Community + environment\n12. BIOSPHERE - All life on Earth',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying Living vs Non-living',
        problem: 'Is a virus alive?',
        solution: 'Debatable! Viruses can reproduce but only inside host cells. They don\'t have metabolism on their own.',
        explanation: 'Viruses are on the border between living and non-living.'
      }
    ],
    exercises: [
      {
        question: 'Which is NOT a characteristic of life?',
        options: ['Growth', 'Reproduction', 'Made of plastic', 'Response to stimuli'],
        correctAnswer: 'Made of plastic',
        explanation: 'Living things are made of cells, not plastic.',
        type: 'mcq'
      },
      {
        question: 'The basic unit of life is:',
        options: ['Atom', 'Cell', 'Tissue', 'Organ'],
        correctAnswer: 'Cell',
        explanation: 'Cells are the smallest units that can perform all life functions.',
        type: 'mcq'
      },
      {
        question: 'Which is a characteristic of all living things?',
        options: ['Can fly', 'Need oxygen', 'Made of cells', 'Live in water'],
        correctAnswer: 'Made of cells',
        explanation: 'All living organisms are composed of one or more cells.',
        type: 'mcq'
      },
      {
        question: 'Homeostasis means:',
        options: ['Growth', 'Maintaining internal balance', 'Reproduction', 'Movement'],
        correctAnswer: 'Maintaining internal balance',
        explanation: 'Homeostasis is maintaining stable internal conditions.',
        type: 'mcq'
      },
      {
        question: 'Which level of organization comes after cells?',
        options: ['Atoms', 'Tissues', 'Organisms', 'Organs'],
        correctAnswer: 'Tissues',
        explanation: 'Cells → Tissues → Organs → Organ Systems → Organism',
        type: 'mcq'
      },
      {
        question: 'Organisms that make their own food are called:',
        options: ['Consumers', 'Producers', 'Decomposers', 'Herbivores'],
        correctAnswer: 'Producers',
        explanation: 'Producers (like plants) make their own food through photosynthesis.',
        type: 'mcq'
      },
      {
        question: 'The study of plants is called:',
        options: ['Zoology', 'Botany', 'Ecology', 'Microbiology'],
        correctAnswer: 'Botany',
        explanation: 'Botany is the branch of biology that studies plants.',
        type: 'mcq'
      },
      {
        question: 'Which is an example of adaptation?',
        options: ['Eating food', 'Polar bear\'s white fur', 'Sleeping', 'Breathing'],
        correctAnswer: 'Polar bear\'s white fur',
        explanation: 'White fur helps polar bears blend with snow - an adaptation.',
        type: 'mcq'
      },
      {
        question: 'Metabolism includes:',
        options: ['Only growth', 'Only reproduction', 'All chemical reactions in body', 'Only breathing'],
        correctAnswer: 'All chemical reactions in body',
        explanation: 'Metabolism is the sum of all chemical reactions in an organism.',
        type: 'mcq'
      },
      {
        question: 'Which kingdom includes humans?',
        options: ['Plantae', 'Fungi', 'Animalia', 'Protista'],
        correctAnswer: 'Animalia',
        explanation: 'Humans belong to the kingdom Animalia.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Biology',
        type: 'video',
        description: 'Overview of biology and its importance'
      }
    ],
    keyTakeaways: [
      'Biology is the study of life',
      'All living things share common characteristics',
      'Life is organized in hierarchical levels',
      'Understanding biology helps us understand ourselves'
    ]
  },
  {
    topicId: 'biology-2',
    name: 'Cell Structure',
    duration: 25,
    difficulty: 'beginner',
    order: 2,
    description: 'Discover the structure and function of cells - the building blocks of life.',
    objectives: [
      'Understand cell theory',
      'Compare prokaryotic and eukaryotic cells',
      'Learn about cell organelles',
      'Understand cell membrane structure'
    ],
    lessons: [
      {
        title: 'Cell Theory',
        content: 'The Cell Theory states:\n\n1. All living things are made of cells\n2. Cells are the basic unit of life\n3. All cells come from pre-existing cells\n\nHistory:\n• 1665: Robert Hooke discovered cells\n• 1838-1839: Schleiden and Schwann proposed cell theory\n• 1855: Virchow added that cells come from cells',
        duration: 7
      },
      {
        title: 'Types of Cells',
        content: 'PROKARYOTIC CELLS:\n• No nucleus\n• No membrane-bound organelles\n• Smaller (1-10 μm)\n• Examples: Bacteria, Archaea\n\nEUKARYOTIC CELLS:\n• Have nucleus\n• Have membrane-bound organelles\n• Larger (10-100 μm)\n• Examples: Animals, Plants, Fungi, Protists\n\nPlant vs Animal Cells:\nPlant cells have:\n• Cell wall\n• Chloroplasts\n• Large central vacuole\n• Regular shape',
        duration: 10
      },
      {
        title: 'Cell Organelles',
        content: 'Major organelles and their functions:\n\n• NUCLEUS - Control center, contains DNA\n• MITOCHONDRIA - Powerhouse, produces energy\n• RIBOSOMES - Protein synthesis\n• ENDOPLASMIC RETICULUM - Transport system\n• GOLGI APPARATUS - Packaging and shipping\n• LYSOSOMES - Digestion and waste removal\n• CHLOROPLASTS (plants) - Photosynthesis\n• VACUOLES - Storage\n• CELL MEMBRANE - Controls what enters/exits',
        duration: 8
      }
    ],
    examples: [
      {
        title: 'Comparing Cells',
        problem: 'What makes a plant cell different from an animal cell?',
        solution: 'Plant cells have cell wall, chloroplasts, and large central vacuole that animal cells lack.',
        explanation: 'These structures help plants make food and maintain rigidity.'
      }
    ],
    exercises: [
      {
        question: 'Which organelle is called the powerhouse of the cell?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi apparatus'],
        correctAnswer: 'Mitochondria',
        explanation: 'Mitochondria produce ATP, the energy currency of cells.',
        type: 'mcq'
      },
      {
        question: 'The control center of the cell is:',
        options: ['Mitochondria', 'Nucleus', 'Cell membrane', 'Cytoplasm'],
        correctAnswer: 'Nucleus',
        explanation: 'The nucleus contains DNA and controls cell activities.',
        type: 'mcq'
      },
      {
        question: 'Which organelle makes proteins?',
        options: ['Ribosome', 'Lysosome', 'Vacuole', 'Chloroplast'],
        correctAnswer: 'Ribosome',
        explanation: 'Ribosomes are the protein factories of the cell.',
        type: 'mcq'
      },
      {
        question: 'Plant cells have ___ but animal cells don\'t:',
        options: ['Nucleus', 'Cell wall', 'Mitochondria', 'Ribosomes'],
        correctAnswer: 'Cell wall',
        explanation: 'Plant cells have a rigid cell wall outside the membrane.',
        type: 'mcq'
      },
      {
        question: 'The cell membrane is:',
        options: ['Rigid', 'Selectively permeable', 'Impermeable', 'Only in plants'],
        correctAnswer: 'Selectively permeable',
        explanation: 'The membrane allows some substances to pass while blocking others.',
        type: 'mcq'
      },
      {
        question: 'Chloroplasts are found in:',
        options: ['All cells', 'Animal cells', 'Plant cells', 'Bacteria'],
        correctAnswer: 'Plant cells',
        explanation: 'Chloroplasts contain chlorophyll for photosynthesis in plants.',
        type: 'mcq'
      },
      {
        question: 'The jelly-like substance inside cells is:',
        options: ['Nucleus', 'Cytoplasm', 'Membrane', 'Vacuole'],
        correctAnswer: 'Cytoplasm',
        explanation: 'Cytoplasm is the gel-like substance where organelles float.',
        type: 'mcq'
      },
      {
        question: 'Lysosomes function as:',
        options: ['Energy producers', 'Digestive organelles', 'Protein makers', 'Storage units'],
        correctAnswer: 'Digestive organelles',
        explanation: 'Lysosomes contain enzymes that break down waste materials.',
        type: 'mcq'
      },
      {
        question: 'The Golgi apparatus:',
        options: ['Makes DNA', 'Packages and ships proteins', 'Produces energy', 'Stores water'],
        correctAnswer: 'Packages and ships proteins',
        explanation: 'The Golgi apparatus modifies and packages proteins for transport.',
        type: 'mcq'
      },
      {
        question: 'Prokaryotic cells lack:',
        options: ['DNA', 'Ribosomes', 'Nucleus', 'Cell membrane'],
        correctAnswer: 'Nucleus',
        explanation: 'Prokaryotes (like bacteria) don\'t have a membrane-bound nucleus.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Cell Structure 3D Tour',
        type: 'video',
        description: 'Interactive exploration of cell organelles'
      }
    ],
    keyTakeaways: [
      'Cells are the basic units of life',
      'Prokaryotic cells lack nucleus; eukaryotic cells have nucleus',
      'Each organelle has a specific function',
      'Plant and animal cells have key differences'
    ]
  }
];


// COMMERCE STREAM - ACCOUNTANCY
const ACCOUNTANCY_CONTENT: TopicContent[] = [
  {
    topicId: 'acc-1',
    name: 'Introduction to Accounting',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Learn the fundamentals of accounting and its role in business.',
    objectives: [
      'Define accounting and its objectives',
      'Understand types of accounting',
      'Learn about users of accounting information',
      'Understand basic accounting terms'
    ],
    lessons: [
      {
        title: 'What is Accounting?',
        content: 'Accounting is the systematic recording, reporting, and analysis of financial transactions.\n\nObjectives:\n• Record financial transactions\n• Calculate profit or loss\n• Show financial position\n• Provide information for decision-making\n• Comply with legal requirements\n\nAccounting is called the "Language of Business" because it communicates financial information.',
        duration: 7
      },
      {
        title: 'Types of Accounting',
        content: 'FINANCIAL ACCOUNTING:\n• External reporting\n• For investors, creditors, regulators\n• Follows standards (GAAP, IFRS)\n\nMANAGEMENT ACCOUNTING:\n• Internal reporting\n• For managers and decision-makers\n• No fixed rules\n\nCOST ACCOUNTING:\n• Tracks production costs\n• Helps in pricing decisions\n\nTAX ACCOUNTING:\n• Prepares tax returns\n• Ensures tax compliance',
        duration: 8
      },
      {
        title: 'Basic Accounting Terms',
        content: 'Key terms you must know:\n\n• ASSETS - What business owns (cash, inventory, equipment)\n• LIABILITIES - What business owes (loans, payables)\n• CAPITAL/EQUITY - Owner\'s investment\n• REVENUE - Income from sales\n• EXPENSES - Costs incurred\n• PROFIT - Revenue - Expenses\n• LOSS - When expenses exceed revenue\n\nAccounting Equation:\nAssets = Liabilities + Capital',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying Assets and Liabilities',
        problem: 'Classify: Cash ₹50,000, Bank Loan ₹30,000, Furniture ₹20,000',
        solution: 'Assets: Cash ₹50,000, Furniture ₹20,000\nLiabilities: Bank Loan ₹30,000',
        explanation: 'Assets are what you own; liabilities are what you owe.'
      }
    ],
    exercises: [
      {
        question: 'What is the accounting equation?',
        options: [
          'Assets = Liabilities - Capital',
          'Assets = Liabilities + Capital',
          'Assets + Liabilities = Capital',
          'Assets - Capital = Liabilities'
        ],
        correctAnswer: 'Assets = Liabilities + Capital',
        explanation: 'This fundamental equation must always balance.',
        type: 'mcq'
      },
      {
        question: 'Which is an asset?',
        options: ['Bank loan', 'Cash', 'Creditors', 'Capital'],
        correctAnswer: 'Cash',
        explanation: 'Cash is something the business owns - an asset.',
        type: 'mcq'
      },
      {
        question: 'Which is a liability?',
        options: ['Building', 'Furniture', 'Bank loan', 'Stock'],
        correctAnswer: 'Bank loan',
        explanation: 'A bank loan is money owed - a liability.',
        type: 'mcq'
      },
      {
        question: 'Accounting is called the language of:',
        options: ['Science', 'Business', 'Mathematics', 'Economics'],
        correctAnswer: 'Business',
        explanation: 'Accounting communicates financial information of businesses.',
        type: 'mcq'
      },
      {
        question: 'The primary objective of accounting is to:',
        options: ['Pay taxes', 'Record financial transactions', 'Hire employees', 'Sell products'],
        correctAnswer: 'Record financial transactions',
        explanation: 'Accounting systematically records all financial transactions.',
        type: 'mcq'
      },
      {
        question: 'Capital is:',
        options: ['What business owes', 'Owner\'s investment', 'Business expenses', 'Business income'],
        correctAnswer: 'Owner\'s investment',
        explanation: 'Capital is the amount invested by the owner in the business.',
        type: 'mcq'
      },
      {
        question: 'Which is an internal user of accounting information?',
        options: ['Customers', 'Government', 'Management', 'Suppliers'],
        correctAnswer: 'Management',
        explanation: 'Management uses accounting information for decision-making.',
        type: 'mcq'
      },
      {
        question: 'Double entry system means:',
        options: ['Two books', 'Every transaction has two aspects', 'Two accountants', 'Two years'],
        correctAnswer: 'Every transaction has two aspects',
        explanation: 'Every transaction affects at least two accounts.',
        type: 'mcq'
      },
      {
        question: 'Debit means:',
        options: ['Increase in liability', 'Decrease in asset', 'Left side of account', 'Credit side'],
        correctAnswer: 'Left side of account',
        explanation: 'Debit is the left side of an account in double-entry bookkeeping.',
        type: 'mcq'
      },
      {
        question: 'Financial statements include:',
        options: ['Only balance sheet', 'Only income statement', 'Balance sheet and income statement', 'Only cash book'],
        correctAnswer: 'Balance sheet and income statement',
        explanation: 'Main financial statements are balance sheet and income statement.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Accounting Basics for Beginners',
        type: 'video',
        description: 'Complete introduction to accounting concepts'
      }
    ],
    keyTakeaways: [
      'Accounting records and reports financial information',
      'Different types serve different purposes',
      'Assets = Liabilities + Capital is the fundamental equation',
      'Understanding accounting helps in business decisions'
    ]
  },
  {
    topicId: 'acc-2',
    name: 'Accounting Equation',
    duration: 25,
    difficulty: 'beginner',
    order: 2,
    description: 'Master the accounting equation and understand how transactions affect it.',
    objectives: [
      'Understand the accounting equation deeply',
      'Learn how transactions affect the equation',
      'Practice balancing the equation',
      'Understand dual aspect concept'
    ],
    lessons: [
      {
        title: 'The Accounting Equation Explained',
        content: 'Assets = Liabilities + Capital\n\nThis equation ALWAYS balances!\n\nWhy?\n• Assets are resources owned by business\n• These resources come from two sources:\n  1. Borrowed (Liabilities)\n  2. Owner\'s own money (Capital)\n\nExample:\nIf you start a business with ₹100,000 cash:\nAssets (Cash) = ₹100,000\nLiabilities = ₹0\nCapital = ₹100,000\n\n₹100,000 = ₹0 + ₹100,000 ✓',
        duration: 10
      },
      {
        title: 'Effect of Transactions',
        content: 'Every transaction affects at least TWO accounts (Dual Aspect).\n\nTypes of effects:\n1. Both sides increase\n2. Both sides decrease\n3. One side increases, other decreases (same side)\n\nExample 1: Buy furniture for ₹20,000 cash\n• Assets increase (Furniture +₹20,000)\n• Assets decrease (Cash -₹20,000)\n• Net effect: No change in total\n\nExample 2: Take loan of ₹50,000\n• Assets increase (Cash +₹50,000)\n• Liabilities increase (Loan +₹50,000)\n• Both sides increase equally',
        duration: 10
      },
      {
        title: 'Practice Problems',
        content: 'Let\'s trace multiple transactions:\n\nStarting: Cash ₹100,000 (Capital)\n\n1. Buy goods ₹30,000 cash\n   Cash: ₹70,000, Stock: ₹30,000\n   Total Assets: ₹100,000 = Capital ₹100,000\n\n2. Take loan ₹20,000\n   Cash: ₹90,000, Stock: ₹30,000\n   Total Assets: ₹120,000 = Loan ₹20,000 + Capital ₹100,000\n\n3. Sell goods for ₹40,000 (cost ₹30,000)\n   Cash: ₹130,000, Stock: ₹0\n   Profit: ₹10,000 (added to capital)\n   Total Assets: ₹130,000 = Loan ₹20,000 + Capital ₹110,000',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Transaction Analysis',
        problem: 'Started business with ₹200,000. Bought machinery for ₹80,000 cash. What is the equation?',
        solution: 'Assets: Cash ₹120,000 + Machinery ₹80,000 = ₹200,000\nLiabilities: ₹0\nCapital: ₹200,000\n₹200,000 = ₹0 + ₹200,000 ✓',
        explanation: 'Cash decreased but machinery increased by same amount.'
      }
    ],
    exercises: [
      {
        question: 'If assets increase by ₹10,000 and liabilities increase by ₹6,000, capital changes by:',
        options: ['Increases ₹4,000', 'Decreases ₹4,000', 'Increases ₹16,000', 'No change'],
        correctAnswer: 'Increases ₹4,000',
        explanation: 'Assets = Liabilities + Capital, so Capital must increase by ₹4,000 to balance.',
        type: 'mcq'
      },
      {
        question: 'Purchased goods for cash affects:',
        options: ['Only assets', 'Assets and liabilities', 'Assets and capital', 'Only capital'],
        correctAnswer: 'Only assets',
        explanation: 'Cash decreases, stock increases - both are assets.',
        type: 'mcq'
      },
      {
        question: 'Paid salary affects:',
        options: ['Increases assets', 'Decreases capital', 'Increases liabilities', 'No effect'],
        correctAnswer: 'Decreases capital',
        explanation: 'Salary is an expense that reduces capital.',
        type: 'mcq'
      },
      {
        question: 'Borrowed money from bank affects:',
        options: ['Only assets', 'Assets and liabilities', 'Only liabilities', 'Only capital'],
        correctAnswer: 'Assets and liabilities',
        explanation: 'Cash (asset) increases and bank loan (liability) increases.',
        type: 'mcq'
      },
      {
        question: 'Owner withdrew cash for personal use:',
        options: ['Increases capital', 'Decreases capital', 'Increases liabilities', 'No effect'],
        correctAnswer: 'Decreases capital',
        explanation: 'Drawings reduce the owner\'s capital.',
        type: 'mcq'
      },
      {
        question: 'Sold goods at profit affects:',
        options: ['Only assets', 'Assets and capital', 'Only capital', 'Assets and liabilities'],
        correctAnswer: 'Assets and capital',
        explanation: 'Cash increases (asset) and profit increases capital.',
        type: 'mcq'
      },
      {
        question: 'Purchased furniture on credit affects:',
        options: ['Only assets', 'Assets and liabilities', 'Only liabilities', 'Assets and capital'],
        correctAnswer: 'Assets and liabilities',
        explanation: 'Furniture (asset) increases and creditors (liability) increase.',
        type: 'mcq'
      },
      {
        question: 'Paid creditors affects:',
        options: ['Assets and liabilities', 'Only assets', 'Only liabilities', 'Assets and capital'],
        correctAnswer: 'Assets and liabilities',
        explanation: 'Cash (asset) decreases and creditors (liability) decrease.',
        type: 'mcq'
      },
      {
        question: 'Received commission affects:',
        options: ['Only assets', 'Assets and capital', 'Only capital', 'Assets and liabilities'],
        correctAnswer: 'Assets and capital',
        explanation: 'Cash increases (asset) and income increases capital.',
        type: 'mcq'
      },
      {
        question: 'Depreciation of machinery affects:',
        options: ['Increases assets', 'Decreases assets and capital', 'Only capital', 'No effect'],
        correctAnswer: 'Decreases assets and capital',
        explanation: 'Asset value decreases and depreciation expense reduces capital.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Accounting Equation Practice',
        type: 'practice',
        description: '100+ problems with solutions'
      }
    ],
    keyTakeaways: [
      'Accounting equation always balances',
      'Every transaction has dual effect',
      'Transactions can affect same side or both sides',
      'Understanding this is foundation of accounting'
    ]
  }
];

// COMMERCE STREAM - ECONOMICS
const ECONOMICS_CONTENT: TopicContent[] = [
  {
    topicId: 'econ-1',
    name: 'Introduction to Economics',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Understand the basic concepts of economics and how it affects our daily lives.',
    objectives: [
      'Define economics',
      'Understand scarcity and choice',
      'Learn about opportunity cost',
      'Distinguish between microeconomics and macroeconomics'
    ],
    lessons: [
      {
        title: 'What is Economics?',
        content: 'Economics is the study of how people make choices under scarcity.\n\nKey Concept: SCARCITY\n• Unlimited wants\n• Limited resources\n• Must make choices\n\nEconomics answers:\n• WHAT to produce?\n• HOW to produce?\n• FOR WHOM to produce?\n\nTypes of Economics:\n• POSITIVE - What is (facts)\n• NORMATIVE - What should be (opinions)',
        duration: 8
      },
      {
        title: 'Opportunity Cost',
        content: 'Opportunity Cost is the value of the next best alternative forgone.\n\nExample:\nYou have ₹100. You can either:\n• Buy a book, OR\n• Watch a movie\n\nIf you buy the book, the opportunity cost is the movie you didn\'t watch.\n\nKey Points:\n• Every choice has an opportunity cost\n• It\'s what you give up, not what you choose\n• Helps in rational decision-making\n• Not always measured in money',
        duration: 7
      },
      {
        title: 'Micro vs Macro Economics',
        content: 'MICROECONOMICS:\n• Studies individual units\n• Consumer behavior\n• Firm decisions\n• Market prices\n• Example: Why is iPhone expensive?\n\nMACROECONOMICS:\n• Studies economy as a whole\n• National income\n• Unemployment\n• Inflation\n• Economic growth\n• Example: Why is India\'s GDP growing?\n\nBoth are interconnected!',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Calculating Opportunity Cost',
        problem: 'You can work and earn ₹500 or study for an exam. What is the opportunity cost of studying?',
        solution: 'Opportunity cost of studying = ₹500 (the money you could have earned)',
        explanation: 'You give up earning ₹500 to study instead.'
      }
    ],
    exercises: [
      {
        question: 'Which is a macroeconomic issue?',
        options: ['Price of rice', 'Salary of a teacher', 'National unemployment rate', 'Profit of a company'],
        correctAnswer: 'National unemployment rate',
        explanation: 'Unemployment rate affects the entire economy, making it a macro issue.',
        type: 'mcq'
      },
      {
        question: 'Economics is the study of:',
        options: ['Money only', 'Scarcity and choice', 'Business only', 'Government only'],
        correctAnswer: 'Scarcity and choice',
        explanation: 'Economics studies how people make choices with limited resources.',
        type: 'mcq'
      },
      {
        question: 'Opportunity cost is:',
        options: ['Money spent', 'Next best alternative given up', 'Total cost', 'Fixed cost'],
        correctAnswer: 'Next best alternative given up',
        explanation: 'Opportunity cost is what you sacrifice when making a choice.',
        type: 'mcq'
      },
      {
        question: 'Microeconomics studies:',
        options: ['National economy', 'Individual consumers and firms', 'International trade', 'Government budget'],
        correctAnswer: 'Individual consumers and firms',
        explanation: 'Microeconomics focuses on individual economic units.',
        type: 'mcq'
      },
      {
        question: 'Which is a factor of production?',
        options: ['Money', 'Land', 'Profit', 'Price'],
        correctAnswer: 'Land',
        explanation: 'Land, labor, capital, and entrepreneurship are factors of production.',
        type: 'mcq'
      },
      {
        question: 'Scarcity means:',
        options: ['Poverty', 'Limited resources vs unlimited wants', 'High prices', 'Shortage'],
        correctAnswer: 'Limited resources vs unlimited wants',
        explanation: 'Scarcity is the fundamental economic problem.',
        type: 'mcq'
      },
      {
        question: 'The basic economic problem is:',
        options: ['Inflation', 'What, how, and for whom to produce', 'Unemployment', 'Poverty'],
        correctAnswer: 'What, how, and for whom to produce',
        explanation: 'Every economy must answer these three fundamental questions.',
        type: 'mcq'
      },
      {
        question: 'A free good is:',
        options: ['Cheap good', 'Good with no opportunity cost', 'Government subsidy', 'Discount item'],
        correctAnswer: 'Good with no opportunity cost',
        explanation: 'Free goods like air have no opportunity cost.',
        type: 'mcq'
      },
      {
        question: 'Positive economics deals with:',
        options: ['What should be', 'What is', 'Moral judgments', 'Future predictions'],
        correctAnswer: 'What is',
        explanation: 'Positive economics describes facts and relationships.',
        type: 'mcq'
      },
      {
        question: 'Normative economics involves:',
        options: ['Facts only', 'Value judgments', 'Statistics', 'Historical data'],
        correctAnswer: 'Value judgments',
        explanation: 'Normative economics makes value-based recommendations.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Economics Explained',
        type: 'video',
        description: 'Introduction to economic thinking'
      }
    ],
    keyTakeaways: [
      'Economics studies choices under scarcity',
      'Opportunity cost is the value of next best alternative',
      'Microeconomics studies individuals; macroeconomics studies the whole economy',
      'Economic thinking helps in better decision-making'
    ]
  }
];

// COMMERCE STREAM - BUSINESS STUDIES
const BUSINESS_STUDIES_CONTENT: TopicContent[] = [
  {
    topicId: 'bus-1',
    name: 'Introduction to Business',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Learn the fundamentals of business and entrepreneurship.',
    objectives: [
      'Define business and its objectives',
      'Understand types of business activities',
      'Learn about business risks',
      'Understand profit and social responsibility'
    ],
    lessons: [
      {
        title: 'What is Business?',
        content: 'Business is an economic activity involving production and sale of goods/services for profit.\n\nCharacteristics:\n• Economic activity (for money)\n• Production/purchase of goods\n• Sale/exchange of goods\n• Regular activity\n• Profit motive\n• Risk and uncertainty\n• Customer satisfaction\n\nObjectives:\n• Earn profit\n• Create employment\n• Satisfy customers\n• Innovate and grow\n• Social responsibility',
        duration: 8
      },
      {
        title: 'Types of Business Activities',
        content: 'INDUSTRY (Production):\n• Primary - Extract natural resources (mining, farming)\n• Secondary - Manufacturing (factories)\n• Tertiary - Services (banking, transport)\n\nCOMMERCE (Distribution):\n• Trade - Buying and selling\n• Aids to Trade:\n  - Transport\n  - Banking\n  - Insurance\n  - Warehousing\n  - Advertising\n\nAll work together to deliver products to consumers!',
        duration: 7
      },
      {
        title: 'Business Risks',
        content: 'Risk is the possibility of loss.\n\nTypes of Risks:\n• NATURAL - Floods, earthquakes\n• HUMAN - Theft, strikes\n• ECONOMIC - Competition, price changes\n\nRisk vs Uncertainty:\n• Risk can be measured and insured\n• Uncertainty cannot be predicted\n\nManaging Risk:\n• Insurance\n• Diversification\n• Planning\n• Market research',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying Business Activities',
        problem: 'Classify: Farming, Retail shop, Bank, Factory',
        solution: 'Farming - Primary Industry\nFactory - Secondary Industry\nRetail shop - Trade (Commerce)\nBank - Service (Commerce)',
        explanation: 'Each activity plays a different role in the business ecosystem.'
      }
    ],
    exercises: [
      {
        question: 'What is the primary objective of business?',
        options: ['Social service', 'Earning profit', 'Creating jobs', 'Innovation'],
        correctAnswer: 'Earning profit',
        explanation: 'While businesses have multiple objectives, profit is the primary motive.',
        type: 'mcq'
      },
      {
        question: 'Which is a characteristic of business?',
        options: ['No risk', 'Regular activity', 'No profit motive', 'Charity work'],
        correctAnswer: 'Regular activity',
        explanation: 'Business involves regular production or distribution of goods/services.',
        type: 'mcq'
      },
      {
        question: 'Primary industry includes:',
        options: ['Manufacturing', 'Agriculture', 'Banking', 'Retail'],
        correctAnswer: 'Agriculture',
        explanation: 'Primary industries extract natural resources (farming, mining, fishing).',
        type: 'mcq'
      },
      {
        question: 'Secondary industry involves:',
        options: ['Farming', 'Manufacturing', 'Trading', 'Services'],
        correctAnswer: 'Manufacturing',
        explanation: 'Secondary industries convert raw materials into finished goods.',
        type: 'mcq'
      },
      {
        question: 'Tertiary industry provides:',
        options: ['Raw materials', 'Manufactured goods', 'Services', 'Natural resources'],
        correctAnswer: 'Services',
        explanation: 'Tertiary industries provide services like banking, transport, education.',
        type: 'mcq'
      },
      {
        question: 'Commerce includes:',
        options: ['Only manufacturing', 'Trade and aids to trade', 'Only farming', 'Only services'],
        correctAnswer: 'Trade and aids to trade',
        explanation: 'Commerce facilitates exchange through trade, banking, transport, etc.',
        type: 'mcq'
      },
      {
        question: 'A sole proprietorship is owned by:',
        options: ['Two people', 'One person', 'Government', 'Shareholders'],
        correctAnswer: 'One person',
        explanation: 'Sole proprietorship is a business owned and run by one individual.',
        type: 'mcq'
      },
      {
        question: 'Which has unlimited liability?',
        options: ['Company', 'Sole proprietorship', 'Corporation', 'Limited partnership'],
        correctAnswer: 'Sole proprietorship',
        explanation: 'Sole proprietors have unlimited personal liability for business debts.',
        type: 'mcq'
      },
      {
        question: 'A partnership requires minimum:',
        options: ['1 partner', '2 partners', '7 partners', '10 partners'],
        correctAnswer: '2 partners',
        explanation: 'A partnership needs at least two people to form.',
        type: 'mcq'
      },
      {
        question: 'Business risk arises due to:',
        options: ['Certainty', 'Uncertainty', 'Government support', 'No competition'],
        correctAnswer: 'Uncertainty',
        explanation: 'Business risk comes from uncertain future events and market conditions.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Business',
        type: 'video',
        description: 'Overview of business concepts and activities'
      }
    ],
    keyTakeaways: [
      'Business involves production and sale for profit',
      'Industry produces; commerce distributes',
      'Business involves risk and uncertainty',
      'Profit and social responsibility both matter'
    ]
  }
];


// ARTS STREAM - LITERATURE
const LITERATURE_CONTENT: TopicContent[] = [
  {
    topicId: 'lit-1',
    name: 'Introduction to Literature',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Explore the world of literature and its various forms.',
    objectives: [
      'Define literature and its importance',
      'Understand genres of literature',
      'Learn about literary elements',
      'Appreciate different forms of writing'
    ],
    lessons: [
      {
        title: 'What is Literature?',
        content: 'Literature is written works, especially those considered to have artistic or intellectual value.\n\nWhy Study Literature?\n• Develops critical thinking\n• Enhances vocabulary\n• Provides cultural insights\n• Develops empathy\n• Improves communication skills\n\nForms of Literature:\n• FICTION - Imaginary stories\n• NON-FICTION - Real events and facts\n• POETRY - Rhythmic expression\n• DRAMA - Written for performance',
        duration: 7
      },
      {
        title: 'Genres of Literature',
        content: 'Major Genres:\n\nFICTION:\n• Novel - Long narrative\n• Short Story - Brief narrative\n• Fantasy - Magical elements\n• Science Fiction - Futuristic/scientific\n• Mystery - Solving crimes\n• Romance - Love stories\n\nNON-FICTION:\n• Biography - Life story\n• Autobiography - Self-written life story\n• Essay - Short composition\n• Memoir - Personal memories\n\nPOETRY:\n• Epic - Long narrative poem\n• Lyric - Expresses emotions\n• Sonnet - 14-line poem\n• Haiku - 3-line Japanese form',
        duration: 8
      },
      {
        title: 'Literary Elements',
        content: 'Key elements in literature:\n\n• PLOT - Sequence of events\n• CHARACTER - People in the story\n• SETTING - Time and place\n• THEME - Central idea/message\n• CONFLICT - Problem/struggle\n• POINT OF VIEW - Narrator\'s perspective\n• TONE - Author\'s attitude\n• STYLE - Way of writing\n\nUnderstanding these helps analyze any literary work!',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying Genre',
        problem: 'A story about a detective solving a murder. What genre?',
        solution: 'Mystery/Detective Fiction',
        explanation: 'Stories centered on solving crimes fall under mystery genre.'
      }
    ],
    exercises: [
      {
        question: 'What is the central idea of a literary work called?',
        options: ['Plot', 'Theme', 'Setting', 'Character'],
        correctAnswer: 'Theme',
        explanation: 'Theme is the underlying message or central idea of a work.',
        type: 'mcq'
      },
      {
        question: 'The sequence of events in a story is called:',
        options: ['Theme', 'Plot', 'Setting', 'Tone'],
        correctAnswer: 'Plot',
        explanation: 'Plot is the arrangement of events in a narrative.',
        type: 'mcq'
      },
      {
        question: 'The time and place of a story is the:',
        options: ['Plot', 'Theme', 'Setting', 'Conflict'],
        correctAnswer: 'Setting',
        explanation: 'Setting establishes when and where the story takes place.',
        type: 'mcq'
      },
      {
        question: 'A comparison using "like" or "as" is a:',
        options: ['Metaphor', 'Simile', 'Personification', 'Hyperbole'],
        correctAnswer: 'Simile',
        explanation: 'Similes make comparisons using "like" or "as".',
        type: 'mcq'
      },
      {
        question: 'Giving human qualities to non-human things is:',
        options: ['Simile', 'Metaphor', 'Personification', 'Alliteration'],
        correctAnswer: 'Personification',
        explanation: 'Personification attributes human characteristics to objects or ideas.',
        type: 'mcq'
      },
      {
        question: 'The main character in a story is the:',
        options: ['Antagonist', 'Protagonist', 'Narrator', 'Author'],
        correctAnswer: 'Protagonist',
        explanation: 'The protagonist is the central character around whom the story revolves.',
        type: 'mcq'
      },
      {
        question: 'The character who opposes the main character is the:',
        options: ['Protagonist', 'Antagonist', 'Hero', 'Narrator'],
        correctAnswer: 'Antagonist',
        explanation: 'The antagonist creates conflict for the protagonist.',
        type: 'mcq'
      },
      {
        question: 'A story\'s mood or atmosphere is its:',
        options: ['Theme', 'Tone', 'Plot', 'Setting'],
        correctAnswer: 'Tone',
        explanation: 'Tone reflects the emotional atmosphere of the work.',
        type: 'mcq'
      },
      {
        question: 'Exaggeration for effect is called:',
        options: ['Simile', 'Metaphor', 'Hyperbole', 'Irony'],
        correctAnswer: 'Hyperbole',
        explanation: 'Hyperbole uses extreme exaggeration for emphasis.',
        type: 'mcq'
      },
      {
        question: 'A poem with 14 lines is a:',
        options: ['Haiku', 'Sonnet', 'Limerick', 'Epic'],
        correctAnswer: 'Sonnet',
        explanation: 'Sonnets are 14-line poems with specific rhyme schemes.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Literary Analysis',
        type: 'video',
        description: 'Learn to analyze literature effectively'
      }
    ],
    keyTakeaways: [
      'Literature includes fiction, non-fiction, poetry, and drama',
      'Different genres serve different purposes',
      'Literary elements help us analyze texts',
      'Reading literature develops multiple skills'
    ]
  }
];

// ARTS STREAM - HISTORY
const HISTORY_CONTENT: TopicContent[] = [
  {
    topicId: 'hist-1',
    name: 'Introduction to History',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Understand the study of history and its importance.',
    objectives: [
      'Define history and its significance',
      'Learn about historical sources',
      'Understand chronology and timelines',
      'Learn how historians work'
    ],
    lessons: [
      {
        title: 'What is History?',
        content: 'History is the study of past events, particularly human affairs.\n\nWhy Study History?\n• Learn from past mistakes\n• Understand present better\n• Predict future trends\n• Develop critical thinking\n• Preserve cultural heritage\n• Build identity\n\nTypes of History:\n• Political History - Governments, wars\n• Social History - Society, culture\n• Economic History - Trade, economy\n• Cultural History - Art, literature\n• Military History - Wars, battles',
        duration: 8
      },
      {
        title: 'Historical Sources',
        content: 'PRIMARY SOURCES:\n• Original documents from the time\n• Examples:\n  - Letters, diaries\n  - Official documents\n  - Photographs\n  - Artifacts\n  - Eyewitness accounts\n\nSECONDARY SOURCES:\n• Written after the event\n• Based on primary sources\n• Examples:\n  - History books\n  - Biographies\n  - Encyclopedias\n  - Documentaries\n\nPrimary sources are more reliable but need interpretation!',
        duration: 7
      },
      {
        title: 'Understanding Time',
        content: 'Chronology - Arrangement of events in time order\n\nTime Periods:\n• PREHISTORY - Before written records\n• ANCIENT - Early civilizations (3000 BCE - 500 CE)\n• MEDIEVAL - Middle Ages (500 - 1500 CE)\n• MODERN - Recent times (1500 CE - present)\n\nDating Systems:\n• BCE - Before Common Era (BC)\n• CE - Common Era (AD)\n\nTimelines help visualize historical events!',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying Sources',
        problem: 'Is a diary written during World War II a primary or secondary source?',
        solution: 'Primary source - it was written during the actual event',
        explanation: 'Primary sources are created at the time of the event.'
      }
    ],
    exercises: [
      {
        question: 'Which is a primary source?',
        options: ['History textbook', 'Ancient coin', 'Documentary film', 'Encyclopedia'],
        correctAnswer: 'Ancient coin',
        explanation: 'The coin is an original artifact from the past.',
        type: 'mcq'
      },
      {
        question: 'History is the study of:',
        options: ['Future events', 'Past events', 'Present only', 'Geography'],
        correctAnswer: 'Past events',
        explanation: 'History examines and interprets past human activities.',
        type: 'mcq'
      },
      {
        question: 'A secondary source is:',
        options: ['Original document', 'Interpretation of primary sources', 'Artifact', 'Eyewitness account'],
        correctAnswer: 'Interpretation of primary sources',
        explanation: 'Secondary sources analyze and interpret primary sources.',
        type: 'mcq'
      },
      {
        question: 'Chronology means:',
        options: ['Study of time', 'Order of events in time', 'Ancient history', 'Modern history'],
        correctAnswer: 'Order of events in time',
        explanation: 'Chronology arranges events in the sequence they occurred.',
        type: 'mcq'
      },
      {
        question: 'BCE stands for:',
        options: ['Before Common Era', 'Before Christ Era', 'British Common Era', 'Before Current Era'],
        correctAnswer: 'Before Common Era',
        explanation: 'BCE is the modern term for dates before year 1.',
        type: 'mcq'
      },
      {
        question: 'An autobiography is a:',
        options: ['Secondary source', 'Primary source', 'Tertiary source', 'Not a source'],
        correctAnswer: 'Primary source',
        explanation: 'Autobiographies are firsthand accounts written by the person themselves.',
        type: 'mcq'
      },
      {
        question: 'Archaeology studies:',
        options: ['Written records only', 'Physical remains and artifacts', 'Modern history', 'Geography'],
        correctAnswer: 'Physical remains and artifacts',
        explanation: 'Archaeology examines material remains to understand the past.',
        type: 'mcq'
      },
      {
        question: 'The study of ancient inscriptions is:',
        options: ['Numismatics', 'Epigraphy', 'Paleography', 'Archaeology'],
        correctAnswer: 'Epigraphy',
        explanation: 'Epigraphy is the study of inscriptions on stone, metal, etc.',
        type: 'mcq'
      },
      {
        question: 'Bias in history means:',
        options: ['Objective view', 'Prejudiced interpretation', 'Accurate facts', 'Primary source'],
        correctAnswer: 'Prejudiced interpretation',
        explanation: 'Bias is a one-sided or prejudiced view of historical events.',
        type: 'mcq'
      },
      {
        question: 'Why do we study history?',
        options: ['To memorize dates', 'To understand present and learn from past', 'For exams only', 'No reason'],
        correctAnswer: 'To understand present and learn from past',
        explanation: 'History helps us understand how the past shapes the present.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Historical Thinking',
        type: 'video',
        description: 'Learn how historians analyze the past'
      }
    ],
    keyTakeaways: [
      'History helps us understand the past and present',
      'Primary sources are original; secondary sources interpret',
      'Chronology organizes events in time order',
      'Multiple perspectives enrich historical understanding'
    ]
  }
];

// HUMANITIES STREAM - PSYCHOLOGY
const PSYCHOLOGY_CONTENT: TopicContent[] = [
  {
    topicId: 'psy-1',
    name: 'Introduction to Psychology',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Explore the scientific study of mind and behavior.',
    objectives: [
      'Define psychology',
      'Understand branches of psychology',
      'Learn about research methods',
      'Understand the mind-body connection'
    ],
    lessons: [
      {
        title: 'What is Psychology?',
        content: 'Psychology is the scientific study of mind and behavior.\n\nKey Areas:\n• COGNITION - Thinking, memory, learning\n• EMOTION - Feelings and moods\n• BEHAVIOR - Actions and reactions\n• DEVELOPMENT - Growth and change\n• PERSONALITY - Individual differences\n• SOCIAL - Interactions with others\n\nGoals of Psychology:\n• Describe behavior\n• Explain why it happens\n• Predict future behavior\n• Control/modify behavior',
        duration: 8
      },
      {
        title: 'Branches of Psychology',
        content: 'Major Branches:\n\nCLINICAL PSYCHOLOGY:\n• Diagnose and treat mental disorders\n• Therapy and counseling\n\nCOGNITIVE PSYCHOLOGY:\n• Study mental processes\n• Memory, thinking, problem-solving\n\nDEVELOPMENTAL PSYCHOLOGY:\n• Study changes across lifespan\n• Child development, aging\n\nSOCIAL PSYCHOLOGY:\n• How people influence each other\n• Group behavior, attitudes\n\nINDUSTRIAL-ORGANIZATIONAL:\n• Workplace behavior\n• Employee motivation, leadership',
        duration: 7
      },
      {
        title: 'Research Methods',
        content: 'How psychologists study behavior:\n\nEXPERIMENTS:\n• Controlled conditions\n• Cause-and-effect relationships\n• Most scientific method\n\nOBSERVATION:\n• Watch behavior naturally\n• No manipulation\n• Descriptive data\n\nSURVEYS:\n• Ask questions\n• Large samples\n• Self-reported data\n\nCASE STUDIES:\n• In-depth study of individual\n• Rich detail\n• Cannot generalize\n\nEach method has strengths and limitations!',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Applying Psychology',
        problem: 'Why do students procrastinate?',
        solution: 'Multiple factors: fear of failure, poor time management, lack of motivation, perfectionism, or task aversion.',
        explanation: 'Psychology helps us understand complex behaviors through multiple perspectives.'
      }
    ],
    exercises: [
      {
        question: 'Which research method establishes cause-and-effect?',
        options: ['Survey', 'Observation', 'Experiment', 'Case study'],
        correctAnswer: 'Experiment',
        explanation: 'Only experiments with controlled conditions can establish causation.',
        type: 'mcq'
      },
      {
        question: 'Psychology is the scientific study of:',
        options: ['Brain only', 'Mind and behavior', 'Mental illness only', 'Emotions only'],
        correctAnswer: 'Mind and behavior',
        explanation: 'Psychology studies both mental processes and observable behavior.',
        type: 'mcq'
      },
      {
        question: 'Clinical psychology focuses on:',
        options: ['Normal behavior', 'Mental disorders and treatment', 'Child development', 'Social behavior'],
        correctAnswer: 'Mental disorders and treatment',
        explanation: 'Clinical psychologists diagnose and treat psychological disorders.',
        type: 'mcq'
      },
      {
        question: 'The founder of psychoanalysis was:',
        options: ['Pavlov', 'Skinner', 'Freud', 'Watson'],
        correctAnswer: 'Freud',
        explanation: 'Sigmund Freud developed psychoanalytic theory.',
        type: 'mcq'
      },
      {
        question: 'Nature vs nurture debate is about:',
        options: ['Genetics vs environment', 'Mind vs body', 'Conscious vs unconscious', 'Male vs female'],
        correctAnswer: 'Genetics vs environment',
        explanation: 'This debate examines the relative influence of genes and environment.',
        type: 'mcq'
      },
      {
        question: 'Cognitive psychology studies:',
        options: ['Emotions', 'Mental processes like thinking', 'Social behavior', 'Abnormal behavior'],
        correctAnswer: 'Mental processes like thinking',
        explanation: 'Cognitive psychology focuses on mental processes like memory and thinking.',
        type: 'mcq'
      },
      {
        question: 'A case study involves:',
        options: ['Large surveys', 'In-depth study of one individual', 'Laboratory experiments', 'Statistical analysis'],
        correctAnswer: 'In-depth study of one individual',
        explanation: 'Case studies provide detailed examination of a single case.',
        type: 'mcq'
      },
      {
        question: 'Developmental psychology studies:',
        options: ['Mental illness', 'Changes across lifespan', 'Social groups', 'Brain structure'],
        correctAnswer: 'Changes across lifespan',
        explanation: 'Developmental psychology examines psychological changes from birth to death.',
        type: 'mcq'
      },
      {
        question: 'The scientific method in psychology includes:',
        options: ['Only observation', 'Hypothesis, experiment, conclusion', 'Only surveys', 'Only case studies'],
        correctAnswer: 'Hypothesis, experiment, conclusion',
        explanation: 'Psychology follows systematic scientific methodology.',
        type: 'mcq'
      },
      {
        question: 'Social psychology studies:',
        options: ['Individual behavior only', 'How people influence each other', 'Brain chemistry', 'Mental disorders'],
        correctAnswer: 'How people influence each other',
        explanation: 'Social psychology examines how social situations affect behavior.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Psychology',
        type: 'video',
        description: 'Overview of psychological science'
      }
    ],
    keyTakeaways: [
      'Psychology scientifically studies mind and behavior',
      'Different branches focus on different aspects',
      'Multiple research methods provide different insights',
      'Psychology applies to everyday life'
    ]
  }
];

// HUMANITIES STREAM - SOCIOLOGY
const SOCIOLOGY_CONTENT: TopicContent[] = [
  {
    topicId: 'soc-1',
    name: 'Introduction to Sociology',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Understand society and social relationships.',
    objectives: [
      'Define sociology',
      'Understand social institutions',
      'Learn about socialization',
      'Understand culture and society'
    ],
    lessons: [
      {
        title: 'What is Sociology?',
        content: 'Sociology is the scientific study of society and social relationships.\n\nKey Concepts:\n• SOCIETY - Group of people sharing culture\n• SOCIAL STRUCTURE - Patterns of relationships\n• SOCIAL INSTITUTIONS - Family, education, religion\n• SOCIAL CHANGE - How societies evolve\n\nFounders:\n• Auguste Comte - "Father of Sociology"\n• Émile Durkheim - Social facts\n• Max Weber - Social action\n• Karl Marx - Class conflict',
        duration: 8
      },
      {
        title: 'Socialization',
        content: 'Socialization is the process of learning culture and becoming a member of society.\n\nAgents of Socialization:\n• FAMILY - Primary socialization\n• SCHOOL - Formal education\n• PEERS - Friends and age-mates\n• MEDIA - TV, internet, social media\n• RELIGION - Values and beliefs\n\nTypes:\n• Primary - Early childhood\n• Secondary - Later life\n• Anticipatory - Preparing for future roles\n• Resocialization - Learning new norms',
        duration: 7
      },
      {
        title: 'Culture and Society',
        content: 'CULTURE:\n• Shared beliefs, values, practices\n• Language, customs, traditions\n• Material (objects) and Non-material (ideas)\n\nElements of Culture:\n• Symbols - Represent meanings\n• Language - Communication system\n• Values - What\'s important\n• Norms - Rules of behavior\n• Beliefs - What we think is true\n\nCultural Diversity:\n• Different cultures coexist\n• Ethnocentrism vs Cultural relativism\n• Multiculturalism',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Understanding Norms',
        problem: 'Why do people queue in line?',
        solution: 'It\'s a social norm - an unwritten rule that maintains order and fairness.',
        explanation: 'Norms guide behavior and help society function smoothly.'
      }
    ],
    exercises: [
      {
        question: 'Which is an agent of socialization?',
        options: ['Weather', 'Family', 'Mountains', 'Buildings'],
        correctAnswer: 'Family',
        explanation: 'Family is the primary agent that teaches us social norms and values.',
        type: 'mcq'
      },
      {
        question: 'Sociology is the study of:',
        options: ['Individual psychology', 'Society and social behavior', 'Economics', 'Politics only'],
        correctAnswer: 'Society and social behavior',
        explanation: 'Sociology examines how people interact in groups and societies.',
        type: 'mcq'
      },
      {
        question: 'A social norm is:',
        options: ['A law', 'An unwritten rule of behavior', 'A government policy', 'A religious belief'],
        correctAnswer: 'An unwritten rule of behavior',
        explanation: 'Social norms are informal rules that guide behavior in society.',
        type: 'mcq'
      },
      {
        question: 'Socialization is the process of:',
        options: ['Making friends', 'Learning social norms and values', 'Going to parties', 'Living alone'],
        correctAnswer: 'Learning social norms and values',
        explanation: 'Socialization teaches us how to function in society.',
        type: 'mcq'
      },
      {
        question: 'Which is a secondary agent of socialization?',
        options: ['Parents', 'School', 'Siblings', 'Grandparents'],
        correctAnswer: 'School',
        explanation: 'School is a secondary agent that reinforces and expands socialization.',
        type: 'mcq'
      },
      {
        question: 'Social stratification refers to:',
        options: ['Social equality', 'Ranking of people in society', 'Social harmony', 'Social media'],
        correctAnswer: 'Ranking of people in society',
        explanation: 'Stratification is the hierarchical arrangement of social classes.',
        type: 'mcq'
      },
      {
        question: 'Culture includes:',
        options: ['Only language', 'Only religion', 'Beliefs, values, and practices', 'Only food'],
        correctAnswer: 'Beliefs, values, and practices',
        explanation: 'Culture encompasses all learned behaviors and beliefs of a group.',
        type: 'mcq'
      },
      {
        question: 'A social institution is:',
        options: ['A building', 'An organized system meeting social needs', 'A person', 'A law'],
        correctAnswer: 'An organized system meeting social needs',
        explanation: 'Institutions like family, education, religion serve societal functions.',
        type: 'mcq'
      },
      {
        question: 'Deviance means:',
        options: ['Following norms', 'Violating social norms', 'Being normal', 'Being popular'],
        correctAnswer: 'Violating social norms',
        explanation: 'Deviance is behavior that violates accepted social norms.',
        type: 'mcq'
      },
      {
        question: 'Social change refers to:',
        options: ['No change', 'Transformation of society over time', 'Individual change', 'Weather change'],
        correctAnswer: 'Transformation of society over time',
        explanation: 'Social change is the alteration of social structures and patterns.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Sociology',
        type: 'video',
        description: 'Understanding society and social behavior'
      }
    ],
    keyTakeaways: [
      'Sociology studies society and social relationships',
      'Socialization teaches us how to be members of society',
      'Culture includes shared beliefs, values, and practices',
      'Social institutions shape our lives'
    ]
  }
];

// VOCATIONAL STREAM - ELECTRICAL
const ELECTRICAL_CONTENT: TopicContent[] = [
  {
    topicId: 'elec-1',
    name: 'Electrical Safety',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Learn essential electrical safety practices and procedures.',
    objectives: [
      'Understand electrical hazards',
      'Learn safety equipment and procedures',
      'Understand electrical shock and prevention',
      'Learn emergency response'
    ],
    lessons: [
      {
        title: 'Electrical Hazards',
        content: 'Common Electrical Hazards:\n\n• ELECTRIC SHOCK - Current through body\n• BURNS - From heat or arc flash\n• FIRE - From faulty wiring\n• EXPLOSION - From electrical arcs\n• FALLS - From shock while on ladder\n\nRisk Factors:\n• Wet conditions\n• Damaged equipment\n• Improper grounding\n• Overloaded circuits\n• Poor maintenance\n\nSeverity depends on:\n• Current amount\n• Path through body\n• Duration of contact\n• Body resistance',
        duration: 8
      },
      {
        title: 'Safety Equipment',
        content: 'Personal Protective Equipment (PPE):\n\n• INSULATED GLOVES - Protect hands\n• SAFETY GLASSES - Protect eyes\n• HARD HAT - Protect head\n• SAFETY SHOES - Insulated soles\n• FLAME-RESISTANT CLOTHING\n\nTools:\n• Insulated tools\n• Voltage testers\n• Multimeters\n• Circuit testers\n\nAlways:\n• Inspect equipment before use\n• Use proper voltage rating\n• Keep tools dry\n• Store properly',
        duration: 7
      },
      {
        title: 'Safe Work Practices',
        content: 'Golden Rules:\n\n1. ASSUME ALL WIRES ARE LIVE\n2. DE-ENERGIZE before working\n3. LOCK OUT/TAG OUT procedures\n4. TEST before touching\n5. USE proper PPE\n6. WORK with a partner\n7. KEEP work area dry\n8. NEVER bypass safety devices\n\nBefore Starting Work:\n• Identify hazards\n• Plan the work\n• Get proper authorization\n• Use appropriate tools\n• Inform others\n\nEmergency:\n• Don\'t touch victim if still in contact\n• Cut power first\n• Call for help\n• Perform CPR if trained',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Safety Scenario',
        problem: 'You need to replace a light switch. What steps should you take?',
        solution: '1. Turn off circuit breaker\n2. Test with voltage tester\n3. Put on insulated gloves\n4. Remove old switch\n5. Install new switch\n6. Test again\n7. Turn on breaker\n8. Verify operation',
        explanation: 'Always de-energize, test, and use PPE for safety.'
      }
    ],
    exercises: [
      {
        question: 'What should you do FIRST before working on electrical equipment?',
        options: ['Wear gloves', 'De-energize the circuit', 'Get tools', 'Call supervisor'],
        correctAnswer: 'De-energize the circuit',
        explanation: 'Always turn off power before working on electrical equipment.',
        type: 'mcq'
      },
      {
        question: 'PPE stands for:',
        options: ['Personal Protection Equipment', 'Power Protection Equipment', 'Proper Protective Equipment', 'Personal Protective Equipment'],
        correctAnswer: 'Personal Protective Equipment',
        explanation: 'PPE includes safety gear like gloves, goggles, and helmets.',
        type: 'mcq'
      },
      {
        question: 'Which is a good conductor of electricity?',
        options: ['Rubber', 'Plastic', 'Copper', 'Wood'],
        correctAnswer: 'Copper',
        explanation: 'Copper is an excellent conductor used in electrical wiring.',
        type: 'mcq'
      },
      {
        question: 'An insulator:',
        options: ['Conducts electricity', 'Prevents electricity flow', 'Stores electricity', 'Generates electricity'],
        correctAnswer: 'Prevents electricity flow',
        explanation: 'Insulators like rubber prevent electrical current flow.',
        type: 'mcq'
      },
      {
        question: 'What color wire is typically used for ground?',
        options: ['Red', 'Black', 'Green or bare', 'White'],
        correctAnswer: 'Green or bare',
        explanation: 'Green or bare copper wires are used for grounding.',
        type: 'mcq'
      },
      {
        question: 'A circuit breaker:',
        options: ['Increases voltage', 'Protects from overload', 'Stores power', 'Generates electricity'],
        correctAnswer: 'Protects from overload',
        explanation: 'Circuit breakers automatically cut power during overload.',
        type: 'mcq'
      },
      {
        question: 'GFCI stands for:',
        options: ['Ground Fault Circuit Interrupter', 'General Fault Circuit Indicator', 'Ground Force Circuit Insulator', 'General Force Circuit Interrupter'],
        correctAnswer: 'Ground Fault Circuit Interrupter',
        explanation: 'GFCI devices protect against electrical shock.',
        type: 'mcq'
      },
      {
        question: 'If someone is being electrocuted, you should:',
        options: ['Touch them immediately', 'Turn off power first', 'Pour water', 'Wait and watch'],
        correctAnswer: 'Turn off power first',
        explanation: 'Never touch someone being electrocuted - cut power first.',
        type: 'mcq'
      },
      {
        question: 'Voltage is measured in:',
        options: ['Watts', 'Amps', 'Volts', 'Ohms'],
        correctAnswer: 'Volts',
        explanation: 'Voltage (electrical pressure) is measured in volts.',
        type: 'mcq'
      },
      {
        question: 'Working with wet hands near electricity is:',
        options: ['Safe', 'Extremely dangerous', 'Recommended', 'Normal practice'],
        correctAnswer: 'Extremely dangerous',
        explanation: 'Water conducts electricity - never work with wet hands.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Electrical Safety Training',
        type: 'video',
        description: 'Comprehensive safety procedures and practices'
      }
    ],
    keyTakeaways: [
      'Electricity is dangerous - always respect it',
      'Use proper PPE and tools',
      'De-energize before working',
      'Know emergency procedures'
    ]
  },
  {
    topicId: 'elec-2',
    name: 'Basic Circuits',
    duration: 25,
    difficulty: 'beginner',
    order: 2,
    description: 'Understand fundamental electrical circuits and components.',
    objectives: [
      'Understand circuit components',
      'Learn series and parallel circuits',
      'Understand voltage, current, and resistance',
      'Build simple circuits'
    ],
    lessons: [
      {
        title: 'Circuit Components',
        content: 'Basic Components:\n\n• POWER SOURCE - Battery, generator\n  Provides electrical energy\n\n• CONDUCTORS - Wires\n  Allow current to flow\n\n• LOAD - Bulb, motor, resistor\n  Uses electrical energy\n\n• SWITCH - Controls flow\n  Opens/closes circuit\n\n• FUSE/BREAKER - Protection\n  Prevents overload\n\nCircuit Requirements:\n• Complete path (closed loop)\n• Power source\n• Load\n• Conductors connecting them',
        duration: 10
      },
      {
        title: 'Series vs Parallel Circuits',
        content: 'SERIES CIRCUIT:\n• Components in single path\n• Same current through all\n• Voltage divides\n• If one fails, all stop\n• Example: Old Christmas lights\n\nCharacteristics:\n• Total R = R1 + R2 + R3\n• Same current everywhere\n• Voltages add up\n\nPARALLEL CIRCUIT:\n• Components in separate paths\n• Same voltage across all\n• Current divides\n• If one fails, others work\n• Example: Home wiring\n\nCharacteristics:\n• 1/Total R = 1/R1 + 1/R2 + 1/R3\n• Same voltage everywhere\n• Currents add up',
        duration: 10
      },
      {
        title: 'Voltage, Current, Resistance',
        content: 'VOLTAGE (V):\n• Electrical pressure\n• Measured in Volts (V)\n• Pushes electrons\n\nCURRENT (I):\n• Flow of electrons\n• Measured in Amperes (A)\n• Rate of flow\n\nRESISTANCE (R):\n• Opposition to flow\n• Measured in Ohms (Ω)\n• Restricts current\n\nRelationship:\nV = I × R (Ohm\'s Law)\n\nAnalogy:\n• Voltage = Water pressure\n• Current = Water flow rate\n• Resistance = Pipe size',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Using Ohm\'s Law',
        problem: 'A 12V battery powers a 4Ω resistor. Find the current.',
        solution: 'V = I × R\n12 = I × 4\nI = 12/4 = 3A',
        explanation: 'Use Ohm\'s Law: V = I × R, rearrange to find I = V/R'
      }
    ],
    exercises: [
      {
        question: 'In a series circuit, what is the same throughout?',
        options: ['Voltage', 'Current', 'Resistance', 'Power'],
        correctAnswer: 'Current',
        explanation: 'In series circuits, current is constant throughout all components.',
        type: 'mcq'
      },
      {
        question: 'In a parallel circuit, what is the same across all branches?',
        options: ['Current', 'Voltage', 'Resistance', 'Power'],
        correctAnswer: 'Voltage',
        explanation: 'In parallel circuits, voltage is the same across all branches.',
        type: 'mcq'
      },
      {
        question: 'Ohm\'s Law states:',
        options: ['V = I × R', 'V = I / R', 'V = I + R', 'V = I - R'],
        correctAnswer: 'V = I × R',
        explanation: 'Voltage equals current times resistance (V = I × R).',
        type: 'mcq'
      },
      {
        question: 'If one bulb burns out in a series circuit:',
        options: ['All bulbs go out', 'Other bulbs stay on', 'Bulbs get brighter', 'Nothing happens'],
        correctAnswer: 'All bulbs go out',
        explanation: 'In series, breaking one connection breaks the entire circuit.',
        type: 'mcq'
      },
      {
        question: 'If one bulb burns out in a parallel circuit:',
        options: ['All bulbs go out', 'Other bulbs stay on', 'Bulbs get dimmer', 'Circuit explodes'],
        correctAnswer: 'Other bulbs stay on',
        explanation: 'In parallel, each branch is independent.',
        type: 'mcq'
      },
      {
        question: 'A closed circuit means:',
        options: ['No current flows', 'Current can flow', 'Circuit is broken', 'Switch is off'],
        correctAnswer: 'Current can flow',
        explanation: 'A closed circuit has a complete path for current.',
        type: 'mcq'
      },
      {
        question: 'An open circuit means:',
        options: ['Current flows', 'No current flows', 'High current', 'Low voltage'],
        correctAnswer: 'No current flows',
        explanation: 'An open circuit has a break preventing current flow.',
        type: 'mcq'
      },
      {
        question: 'A short circuit occurs when:',
        options: ['Circuit is too long', 'Current takes unintended path', 'Voltage is low', 'Resistance is high'],
        correctAnswer: 'Current takes unintended path',
        explanation: 'Short circuits bypass normal load, causing high current.',
        type: 'mcq'
      },
      {
        question: 'Resistance is measured in:',
        options: ['Volts', 'Amps', 'Ohms', 'Watts'],
        correctAnswer: 'Ohms',
        explanation: 'Resistance (opposition to current) is measured in ohms (Ω).',
        type: 'mcq'
      },
      {
        question: 'Adding more resistors in series:',
        options: ['Decreases total resistance', 'Increases total resistance', 'No effect', 'Increases voltage'],
        correctAnswer: 'Increases total resistance',
        explanation: 'Series resistors add up: R_total = R1 + R2 + R3...',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Circuit Basics Tutorial',
        type: 'video',
        description: 'Visual guide to understanding circuits'
      },
      {
        title: 'Circuit Simulator',
        type: 'practice',
        description: 'Build and test virtual circuits'
      }
    ],
    keyTakeaways: [
      'Circuits need complete path for current flow',
      'Series: same current; Parallel: same voltage',
      'Ohm\'s Law relates voltage, current, and resistance',
      'Understanding circuits is foundation of electrical work'
    ]
  }
];


// VOCATIONAL STREAM - PLUMBING
const PLUMBING_CONTENT: TopicContent[] = [
  {
    topicId: 'plumb-1',
    name: 'Plumbing Safety',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Learn essential plumbing safety practices and procedures.',
    objectives: [
      'Understand plumbing hazards',
      'Learn safety equipment',
      'Understand proper tool usage',
      'Learn emergency procedures'
    ],
    lessons: [
      {
        title: 'Plumbing Hazards',
        content: 'Common Hazards:\n\n• WATER DAMAGE - Leaks, floods\n• SLIPS AND FALLS - Wet surfaces\n• CUTS - Sharp tools, pipes\n• BURNS - Hot water, soldering\n• CHEMICAL EXPOSURE - Cleaners, solvents\n• CONFINED SPACES - Crawl spaces\n• HEAVY LIFTING - Pipes, fixtures\n• BIOLOGICAL - Sewage, mold\n\nPrevention:\n• Use proper PPE\n• Keep area dry\n• Handle tools carefully\n• Ventilate work area\n• Use proper lifting techniques',
        duration: 8
      },
      {
        title: 'Safety Equipment',
        content: 'Personal Protective Equipment:\n\n• SAFETY GLASSES - Protect eyes\n• GLOVES - Protect hands\n  - Rubber for water\n  - Leather for handling pipes\n• KNEE PADS - Protect knees\n• STEEL-TOE BOOTS - Protect feet\n• RESPIRATOR - For confined spaces\n• HARD HAT - Overhead work\n\nTools Safety:\n• Inspect before use\n• Use right tool for job\n• Keep tools clean and sharp\n• Store properly\n• Never force tools',
        duration: 7
      },
      {
        title: 'Safe Work Practices',
        content: 'Best Practices:\n\n1. SHUT OFF WATER before starting\n2. DRAIN pipes completely\n3. PROTECT work area with tarps\n4. VENTILATE when using chemicals\n5. TEST water temperature\n6. SUPPORT pipes properly\n7. CLEAN up spills immediately\n8. DISPOSE waste properly\n\nEmergency Procedures:\n• Know main shut-off location\n• Have emergency contacts\n• Keep first aid kit handy\n• Know how to stop leaks\n• Document incidents',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Safety Scenario',
        problem: 'You need to replace a faucet. What safety steps?',
        solution: '1. Turn off water supply\n2. Open faucet to drain\n3. Put on gloves and safety glasses\n4. Place bucket under pipes\n5. Use proper wrench\n6. Clean area when done',
        explanation: 'Always shut off water and use proper PPE.'
      }
    ],
    exercises: [
      {
        question: 'What should you do FIRST before any plumbing work?',
        options: ['Get tools', 'Shut off water', 'Wear gloves', 'Call supervisor'],
        correctAnswer: 'Shut off water',
        explanation: 'Always shut off water supply before starting plumbing work.',
        type: 'mcq'
      },
      {
        question: 'Which pipe material is commonly used for water supply?',
        options: ['PVC', 'Copper', 'Both PVC and Copper', 'Wood'],
        correctAnswer: 'Both PVC and Copper',
        explanation: 'Both PVC and copper pipes are standard for water supply.',
        type: 'mcq'
      },
      {
        question: 'A plunger is used to:',
        options: ['Cut pipes', 'Clear clogs', 'Measure water', 'Tighten fittings'],
        correctAnswer: 'Clear clogs',
        explanation: 'Plungers create suction to clear drain clogs.',
        type: 'mcq'
      },
      {
        question: 'The main water shut-off valve is usually located:',
        options: ['On the roof', 'Near water meter or entry point', 'In bedroom', 'Outside only'],
        correctAnswer: 'Near water meter or entry point',
        explanation: 'Main valves are typically near where water enters the building.',
        type: 'mcq'
      },
      {
        question: 'A P-trap is used to:',
        options: ['Increase pressure', 'Prevent sewer gas from entering', 'Heat water', 'Filter water'],
        correctAnswer: 'Prevent sewer gas from entering',
        explanation: 'P-traps hold water that blocks sewer gases.',
        type: 'mcq'
      },
      {
        question: 'Teflon tape is used for:',
        options: ['Cleaning pipes', 'Sealing threaded connections', 'Cutting pipes', 'Measuring'],
        correctAnswer: 'Sealing threaded connections',
        explanation: 'Teflon tape prevents leaks in threaded pipe joints.',
        type: 'mcq'
      },
      {
        question: 'Hot water pipes are typically marked:',
        options: ['Blue', 'Red', 'Green', 'Yellow'],
        correctAnswer: 'Red',
        explanation: 'Red indicates hot water, blue indicates cold water.',
        type: 'mcq'
      },
      {
        question: 'A pipe wrench is used to:',
        options: ['Cut pipes', 'Grip and turn pipes', 'Measure pipes', 'Clean pipes'],
        correctAnswer: 'Grip and turn pipes',
        explanation: 'Pipe wrenches provide strong grip for turning pipes and fittings.',
        type: 'mcq'
      },
      {
        question: 'Water pressure is measured in:',
        options: ['Liters', 'PSI (pounds per square inch)', 'Meters', 'Degrees'],
        correctAnswer: 'PSI (pounds per square inch)',
        explanation: 'Water pressure is measured in PSI.',
        type: 'mcq'
      },
      {
        question: 'A leaking faucet wastes:',
        options: ['No water', 'Very little water', 'Significant water over time', 'Only hot water'],
        correctAnswer: 'Significant water over time',
        explanation: 'Even small drips waste gallons of water over time.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Plumbing Safety Training',
        type: 'video',
        description: 'Comprehensive safety procedures'
      }
    ],
    keyTakeaways: [
      'Always shut off water before working',
      'Use proper PPE for protection',
      'Handle tools safely',
      'Know emergency procedures'
    ]
  }
];

// VOCATIONAL STREAM - CARPENTRY
const CARPENTRY_CONTENT: TopicContent[] = [
  {
    topicId: 'carp-1',
    name: 'Carpentry Safety',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Learn essential carpentry safety practices.',
    objectives: [
      'Understand workshop hazards',
      'Learn tool safety',
      'Understand PPE requirements',
      'Learn safe work practices'
    ],
    lessons: [
      {
        title: 'Workshop Hazards',
        content: 'Common Hazards:\n\n• CUTS - Saws, chisels, sharp edges\n• SPLINTERS - Wood handling\n• DUST - Sawdust inhalation\n• NOISE - Power tools\n• FLYING DEBRIS - Cutting, drilling\n• HEAVY LIFTING - Lumber, equipment\n• FIRE - Sawdust, finishes\n• CHEMICAL - Glues, stains, finishes\n\nRisk Factors:\n• Dull tools (more dangerous!)\n• Poor lighting\n• Cluttered workspace\n• Improper tool use\n• No safety guards',
        duration: 8
      },
      {
        title: 'Safety Equipment',
        content: 'Essential PPE:\n\n• SAFETY GLASSES - Always!\n• HEARING PROTECTION - Power tools\n• DUST MASK/RESPIRATOR - Sawdust\n• WORK GLOVES - Handling lumber\n• STEEL-TOE BOOTS - Heavy materials\n• APRON - Protect clothing\n\nTool Safety Features:\n• Blade guards\n• Safety switches\n• Push sticks\n• Clamps and vises\n• Proper lighting\n\nWorkshop Setup:\n• Good ventilation\n• Fire extinguisher\n• First aid kit\n• Clear pathways\n• Organized tool storage',
        duration: 7
      },
      {
        title: 'Safe Work Practices',
        content: 'Golden Rules:\n\n1. INSPECT tools before use\n2. KEEP blades sharp\n3. SECURE workpiece properly\n4. NEVER reach over running blade\n5. DISCONNECT power when changing blades\n6. KEEP hands away from cutting line\n7. CLEAN workspace regularly\n8. FOCUS - no distractions\n\nPower Tool Safety:\n• Read manual first\n• Check guards are in place\n• Use proper blade/bit\n• Let tool reach full speed\n• Don\'t force the tool\n• Turn off when not in use\n• Unplug when adjusting',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Safety Scenario',
        problem: 'You need to cut a board with a circular saw. What safety steps?',
        solution: '1. Wear safety glasses and hearing protection\n2. Secure board with clamps\n3. Check blade guard works\n4. Mark cut line clearly\n5. Keep hands away from blade\n6. Let saw reach full speed\n7. Cut smoothly, don\'t force\n8. Wait for blade to stop',
        explanation: 'Multiple safety steps protect you from injury.'
      }
    ],
    exercises: [
      {
        question: 'Which is most important when using power tools?',
        options: ['Speed', 'Safety glasses', 'Expensive tools', 'Working alone'],
        correctAnswer: 'Safety glasses',
        explanation: 'Eye protection is essential - eyes cannot be replaced!',
        type: 'mcq'
      },
      {
        question: 'Before using any power tool, you should:',
        options: ['Just start it', 'Check it\'s in good condition', 'Work fast', 'Skip instructions'],
        correctAnswer: 'Check it\'s in good condition',
        explanation: 'Always inspect tools for damage before use.',
        type: 'mcq'
      },
      {
        question: 'A hammer is used for:',
        options: ['Cutting', 'Driving nails', 'Measuring', 'Sanding'],
        correctAnswer: 'Driving nails',
        explanation: 'Hammers drive nails into wood and other materials.',
        type: 'mcq'
      },
      {
        question: 'A saw is used to:',
        options: ['Join wood', 'Cut wood', 'Measure wood', 'Paint wood'],
        correctAnswer: 'Cut wood',
        explanation: 'Saws cut through wood and other materials.',
        type: 'mcq'
      },
      {
        question: 'Sandpaper is used to:',
        options: ['Cut wood', 'Smooth surfaces', 'Join pieces', 'Measure'],
        correctAnswer: 'Smooth surfaces',
        explanation: 'Sandpaper smooths and finishes wood surfaces.',
        type: 'mcq'
      },
      {
        question: 'A level is used to:',
        options: ['Cut straight', 'Check if surface is horizontal', 'Measure length', 'Drive nails'],
        correctAnswer: 'Check if surface is horizontal',
        explanation: 'Levels ensure surfaces are perfectly horizontal or vertical.',
        type: 'mcq'
      },
      {
        question: 'A tape measure is used for:',
        options: ['Cutting', 'Measuring distance', 'Joining', 'Sanding'],
        correctAnswer: 'Measuring distance',
        explanation: 'Tape measures provide accurate length measurements.',
        type: 'mcq'
      },
      {
        question: 'Wood grain should be considered when:',
        options: ['Painting only', 'Cutting and finishing', 'Never', 'Storing only'],
        correctAnswer: 'Cutting and finishing',
        explanation: 'Grain direction affects cutting, strength, and appearance.',
        type: 'mcq'
      },
      {
        question: 'A chisel is used for:',
        options: ['Measuring', 'Carving and shaping wood', 'Painting', 'Sanding'],
        correctAnswer: 'Carving and shaping wood',
        explanation: 'Chisels remove wood to create shapes and joints.',
        type: 'mcq'
      },
      {
        question: 'Safety in carpentry means:',
        options: ['Working fast', 'Using proper PPE and techniques', 'Skipping steps', 'Working alone'],
        correctAnswer: 'Using proper PPE and techniques',
        explanation: 'Safety requires protective equipment and proper methods.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Carpentry Safety Training',
        type: 'video',
        description: 'Complete workshop safety guide'
      }
    ],
    keyTakeaways: [
      'Always wear safety glasses in workshop',
      'Sharp tools are safer than dull ones',
      'Secure workpiece before cutting',
      'Focus and avoid distractions'
    ]
  }
];

// VOCATIONAL STREAM - COMPUTER REPAIR
const COMPUTER_REPAIR_CONTENT: TopicContent[] = [
  {
    topicId: 'comp-1',
    name: 'Computer Basics',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Learn fundamental computer concepts and components.',
    objectives: [
      'Understand computer components',
      'Learn how computers work',
      'Identify hardware parts',
      'Understand basic troubleshooting'
    ],
    lessons: [
      {
        title: 'What is a Computer?',
        content: 'A computer is an electronic device that processes data.\n\nBasic Functions:\n• INPUT - Receive data (keyboard, mouse)\n• PROCESS - Perform calculations (CPU)\n• STORE - Save data (hard drive, RAM)\n• OUTPUT - Display results (monitor, printer)\n\nTypes of Computers:\n• DESKTOP - Stationary, powerful\n• LAPTOP - Portable, battery-powered\n• TABLET - Touchscreen, mobile\n• SERVER - Serves other computers\n• SMARTPHONE - Pocket-sized computer',
        duration: 7
      },
      {
        title: 'Hardware Components',
        content: 'Main Components:\n\nCPU (Processor):\n• Brain of computer\n• Performs calculations\n• Speed in GHz\n\nRAM (Memory):\n• Temporary storage\n• Faster than hard drive\n• Measured in GB\n• More = better multitasking\n\nHARD DRIVE/SSD:\n• Permanent storage\n• Stores OS, programs, files\n• SSD faster than HDD\n\nMOTHERBOARD:\n• Main circuit board\n• Connects all components\n\nPOWER SUPPLY:\n• Provides electricity\n• Converts AC to DC\n\nGRAPHICS CARD:\n• Handles display\n• Important for gaming/video',
        duration: 10
      },
      {
        title: 'How Computers Work',
        content: 'Boot Process:\n1. Press power button\n2. Power supply starts\n3. BIOS checks hardware\n4. Loads operating system\n5. Ready to use!\n\nOperating System:\n• Windows, macOS, Linux\n• Manages hardware\n• Runs programs\n• Provides user interface\n\nSoftware Types:\n• SYSTEM - OS, drivers\n• APPLICATION - Word, browser\n• UTILITY - Antivirus, cleanup\n\nData Storage:\n• Binary (0s and 1s)\n• Bits and Bytes\n• KB < MB < GB < TB',
        duration: 3
      }
    ],
    examples: [
      {
        title: 'Identifying Components',
        problem: 'Computer is slow when running many programs. Which component to upgrade?',
        solution: 'RAM (Memory) - More RAM allows better multitasking',
        explanation: 'RAM holds data for running programs. More RAM = more programs running smoothly.'
      }
    ],
    exercises: [
      {
        question: 'Which component is the "brain" of the computer?',
        options: ['RAM', 'Hard Drive', 'CPU', 'Motherboard'],
        correctAnswer: 'CPU',
        explanation: 'CPU (Central Processing Unit) performs all calculations and processing.',
        type: 'mcq'
      },
      {
        question: 'RAM stands for:',
        options: ['Read Access Memory', 'Random Access Memory', 'Rapid Access Memory', 'Real Access Memory'],
        correctAnswer: 'Random Access Memory',
        explanation: 'RAM is temporary memory that stores data being actively used.',
        type: 'mcq'
      },
      {
        question: 'Which stores data permanently?',
        options: ['RAM', 'Cache', 'Hard Drive/SSD', 'CPU'],
        correctAnswer: 'Hard Drive/SSD',
        explanation: 'Hard drives and SSDs store data even when power is off.',
        type: 'mcq'
      },
      {
        question: 'The motherboard:',
        options: ['Stores data', 'Connects all components', 'Displays images', 'Provides power'],
        correctAnswer: 'Connects all components',
        explanation: 'The motherboard is the main circuit board connecting all parts.',
        type: 'mcq'
      },
      {
        question: 'An input device is:',
        options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
        correctAnswer: 'Keyboard',
        explanation: 'Input devices send data to the computer (keyboard, mouse).',
        type: 'mcq'
      },
      {
        question: 'An output device is:',
        options: ['Mouse', 'Scanner', 'Monitor', 'Microphone'],
        correctAnswer: 'Monitor',
        explanation: 'Output devices display or produce results (monitor, printer).',
        type: 'mcq'
      },
      {
        question: 'The operating system:',
        options: ['Is hardware', 'Manages computer resources', 'Is a game', 'Stores files only'],
        correctAnswer: 'Manages computer resources',
        explanation: 'OS manages hardware, software, and provides user interface.',
        type: 'mcq'
      },
      {
        question: 'Which is an operating system?',
        options: ['Microsoft Word', 'Windows', 'Chrome', 'Excel'],
        correctAnswer: 'Windows',
        explanation: 'Windows, macOS, and Linux are operating systems.',
        type: 'mcq'
      },
      {
        question: 'GPU stands for:',
        options: ['General Processing Unit', 'Graphics Processing Unit', 'Game Processing Unit', 'Global Processing Unit'],
        correctAnswer: 'Graphics Processing Unit',
        explanation: 'GPU handles graphics and video processing.',
        type: 'mcq'
      },
      {
        question: 'A byte consists of:',
        options: ['4 bits', '8 bits', '16 bits', '32 bits'],
        correctAnswer: '8 bits',
        explanation: 'A byte is 8 bits, the basic unit of computer storage.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Computer Hardware Basics',
        type: 'video',
        description: 'Visual guide to computer components'
      }
    ],
    keyTakeaways: [
      'Computers process data through input, process, store, output',
      'CPU, RAM, and storage are key components',
      'Operating system manages hardware and software',
      'Understanding basics helps with troubleshooting'
    ]
  }
];

// HUMANITIES - POLITICAL SCIENCE
const POLITICAL_SCIENCE_CONTENT: TopicContent[] = [
  {
    topicId: 'pol-1',
    name: 'Introduction to Politics',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Understand the fundamentals of political science and governance.',
    objectives: [
      'Define politics and political science',
      'Understand power and authority',
      'Learn about government types',
      'Understand political systems'
    ],
    lessons: [
      {
        title: 'What is Politics?',
        content: 'Politics is the process of making decisions for groups.\n\nKey Concepts:\n• POWER - Ability to influence others\n• AUTHORITY - Legitimate power\n• GOVERNANCE - How societies are ruled\n• POLICY - Government decisions\n\nPolitical Science Studies:\n• Government structures\n• Political behavior\n• Public policy\n• International relations\n• Political theory\n\nWhy Study Politics?\n• Understand how decisions are made\n• Participate in democracy\n• Analyze current events\n• Influence change',
        duration: 8
      },
      {
        title: 'Types of Government',
        content: 'Major Types:\n\nDEMOCRACY:\n• Rule by the people\n• Free elections\n• Individual rights\n• Examples: India, USA\n\nMONARCHY:\n• Rule by king/queen\n• Hereditary power\n• Constitutional or Absolute\n• Examples: UK (constitutional)\n\nAUTHORITARIAN:\n• Rule by one person/party\n• Limited freedoms\n• No free elections\n\nTOTALITARIAN:\n• Complete government control\n• No individual freedom\n• Controls all aspects of life',
        duration: 7
      },
      {
        title: 'Power and Authority',
        content: 'Types of Authority (Max Weber):\n\nTRADITIONAL:\n• Based on custom\n• "Always been this way"\n• Example: Monarchy\n\nCHARISMATIC:\n• Based on personality\n• Inspiring leader\n• Example: Revolutionary leaders\n\nLEGAL-RATIONAL:\n• Based on laws and rules\n• Elected officials\n• Example: Modern democracies\n\nLegitimacy:\n• When people accept authority\n• Government needs legitimacy\n• Can be gained or lost',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Identifying Government Types',
        problem: 'A country where citizens vote for leaders. What type?',
        solution: 'Democracy - characterized by free elections and citizen participation',
        explanation: 'Voting and citizen participation are hallmarks of democratic systems.'
      }
    ],
    exercises: [
      {
        question: 'Which type of authority is based on laws and elections?',
        options: ['Traditional', 'Charismatic', 'Legal-rational', 'Absolute'],
        correctAnswer: 'Legal-rational',
        explanation: 'Legal-rational authority is based on established laws and procedures.',
        type: 'mcq'
      },
      {
        question: 'Political science studies:',
        options: ['Only elections', 'Power, government, and politics', 'Only laws', 'Only voting'],
        correctAnswer: 'Power, government, and politics',
        explanation: 'Political science examines all aspects of political systems.',
        type: 'mcq'
      },
      {
        question: 'Democracy means:',
        options: ['Rule by one', 'Rule by few', 'Rule by the people', 'Rule by military'],
        correctAnswer: 'Rule by the people',
        explanation: 'Democracy is government by the people, for the people.',
        type: 'mcq'
      },
      {
        question: 'In a monarchy, power is held by:',
        options: ['Elected officials', 'King or Queen', 'Military', 'People'],
        correctAnswer: 'King or Queen',
        explanation: 'Monarchy is rule by a hereditary king or queen.',
        type: 'mcq'
      },
      {
        question: 'A dictatorship is:',
        options: ['Democratic', 'Rule by one person with absolute power', 'Rule by law', 'Rule by people'],
        correctAnswer: 'Rule by one person with absolute power',
        explanation: 'Dictatorships concentrate power in one person or small group.',
        type: 'mcq'
      },
      {
        question: 'The three branches of government are:',
        options: ['Federal, state, local', 'Legislative, executive, judicial', 'Army, navy, air force', 'President, congress, court'],
        correctAnswer: 'Legislative, executive, judicial',
        explanation: 'These three branches provide checks and balances.',
        type: 'mcq'
      },
      {
        question: 'The legislative branch:',
        options: ['Enforces laws', 'Makes laws', 'Interprets laws', 'Breaks laws'],
        correctAnswer: 'Makes laws',
        explanation: 'The legislature (parliament/congress) creates laws.',
        type: 'mcq'
      },
      {
        question: 'The executive branch:',
        options: ['Makes laws', 'Enforces laws', 'Interprets laws', 'Repeals laws'],
        correctAnswer: 'Enforces laws',
        explanation: 'The executive (president/prime minister) implements laws.',
        type: 'mcq'
      },
      {
        question: 'The judicial branch:',
        options: ['Makes laws', 'Enforces laws', 'Interprets laws', 'Ignores laws'],
        correctAnswer: 'Interprets laws',
        explanation: 'Courts interpret laws and ensure justice.',
        type: 'mcq'
      },
      {
        question: 'A constitution is:',
        options: ['A law book', 'Supreme law of the land', 'A treaty', 'A vote'],
        correctAnswer: 'Supreme law of the land',
        explanation: 'The constitution is the fundamental law governing a nation.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Political Science',
        type: 'video',
        description: 'Overview of political systems and concepts'
      }
    ],
    keyTakeaways: [
      'Politics involves power and decision-making',
      'Different government types have different characteristics',
      'Authority can be traditional, charismatic, or legal-rational',
      'Understanding politics helps us be informed citizens'
    ]
  }
];

// HUMANITIES - PHILOSOPHY
const PHILOSOPHY_CONTENT: TopicContent[] = [
  {
    topicId: 'phil-1',
    name: 'Introduction to Philosophy',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Explore fundamental questions about existence, knowledge, and values.',
    objectives: [
      'Define philosophy',
      'Understand branches of philosophy',
      'Learn philosophical methods',
      'Explore fundamental questions'
    ],
    lessons: [
      {
        title: 'What is Philosophy?',
        content: 'Philosophy means "love of wisdom" (Greek: philo = love, sophia = wisdom).\n\nPhilosophy asks fundamental questions:\n• What is real? (Metaphysics)\n• What can we know? (Epistemology)\n• What is right? (Ethics)\n• What is beautiful? (Aesthetics)\n• What is logical? (Logic)\n\nWhy Study Philosophy?\n• Develop critical thinking\n• Question assumptions\n• Understand different perspectives\n• Make better decisions\n• Live examined life',
        duration: 8
      },
      {
        title: 'Branches of Philosophy',
        content: 'Major Branches:\n\nMETAPHYSICS:\n• Nature of reality\n• Existence, time, space\n• Mind and matter\n\nEPISTEMOLOGY:\n• Theory of knowledge\n• What can we know?\n• How do we know?\n\nETHICS:\n• Right and wrong\n• Moral principles\n• How should we live?\n\nLOGIC:\n• Correct reasoning\n• Valid arguments\n• Critical thinking\n\nAESTHETICS:\n• Nature of beauty\n• Art and taste\n• What is beautiful?',
        duration: 7
      },
      {
        title: 'Philosophical Methods',
        content: 'How Philosophers Think:\n\nSOCRATIC METHOD:\n• Ask questions\n• Challenge assumptions\n• Seek truth through dialogue\n\nLOGICAL ANALYSIS:\n• Break down arguments\n• Identify premises\n• Test conclusions\n\nTHOUGHT EXPERIMENTS:\n• Imagine scenarios\n• Test intuitions\n• Explore implications\n\nCRITICAL THINKING:\n• Question everything\n• Examine evidence\n• Consider alternatives\n• Avoid fallacies',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Philosophical Question',
        problem: 'If a tree falls in a forest and no one hears it, does it make a sound?',
        solution: 'Depends on definition of "sound":\n• Physical vibrations? Yes\n• Auditory experience? No\nThis explores relationship between reality and perception.',
        explanation: 'Philosophy examines assumptions behind seemingly simple questions.'
      }
    ],
    exercises: [
      {
        question: 'Which branch of philosophy studies right and wrong?',
        options: ['Metaphysics', 'Epistemology', 'Ethics', 'Logic'],
        correctAnswer: 'Ethics',
        explanation: 'Ethics is the branch that deals with moral principles and values.',
        type: 'mcq'
      },
      {
        question: 'Philosophy means:',
        options: ['Love of wisdom', 'Love of science', 'Love of art', 'Love of money'],
        correctAnswer: 'Love of wisdom',
        explanation: 'Philosophy comes from Greek "philos" (love) and "sophia" (wisdom).',
        type: 'mcq'
      },
      {
        question: 'Metaphysics studies:',
        options: ['Ethics', 'Nature of reality', 'Logic', 'Knowledge'],
        correctAnswer: 'Nature of reality',
        explanation: 'Metaphysics examines the fundamental nature of reality and existence.',
        type: 'mcq'
      },
      {
        question: 'Epistemology is the study of:',
        options: ['Ethics', 'Reality', 'Knowledge', 'Beauty'],
        correctAnswer: 'Knowledge',
        explanation: 'Epistemology examines the nature, sources, and limits of knowledge.',
        type: 'mcq'
      },
      {
        question: 'Logic studies:',
        options: ['Emotions', 'Valid reasoning', 'Art', 'Politics'],
        correctAnswer: 'Valid reasoning',
        explanation: 'Logic examines principles of correct reasoning and argumentation.',
        type: 'mcq'
      },
      {
        question: 'Aesthetics is concerned with:',
        options: ['Ethics', 'Beauty and art', 'Knowledge', 'Reality'],
        correctAnswer: 'Beauty and art',
        explanation: 'Aesthetics studies beauty, art, and taste.',
        type: 'mcq'
      },
      {
        question: 'Socrates said "The unexamined life is":',
        options: ['Worth living', 'Not worth living', 'Easy', 'Happy'],
        correctAnswer: 'Not worth living',
        explanation: 'Socrates emphasized the importance of self-reflection.',
        type: 'mcq'
      },
      {
        question: 'A philosophical argument requires:',
        options: ['Shouting', 'Logical reasoning', 'Emotions only', 'No evidence'],
        correctAnswer: 'Logical reasoning',
        explanation: 'Philosophy uses logical reasoning and evidence to support claims.',
        type: 'mcq'
      },
      {
        question: 'The question "What is the meaning of life?" belongs to:',
        options: ['Science', 'Mathematics', 'Philosophy', 'History'],
        correctAnswer: 'Philosophy',
        explanation: 'Philosophy addresses fundamental questions about existence and meaning.',
        type: 'mcq'
      },
      {
        question: 'Critical thinking involves:',
        options: ['Accepting everything', 'Questioning and analyzing', 'Ignoring evidence', 'Following blindly'],
        correctAnswer: 'Questioning and analyzing',
        explanation: 'Critical thinking requires careful analysis and evaluation.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Introduction to Philosophy',
        type: 'video',
        description: 'Overview of philosophical thinking'
      }
    ],
    keyTakeaways: [
      'Philosophy asks fundamental questions about reality, knowledge, and values',
      'Different branches focus on different aspects',
      'Philosophical methods develop critical thinking',
      'Philosophy helps us examine our beliefs and assumptions'
    ]
  }
];

// ARTS - FINE ARTS
const FINE_ARTS_CONTENT: TopicContent[] = [
  {
    topicId: 'art-1',
    name: 'Introduction to Art',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Explore the world of visual arts and creative expression.',
    objectives: [
      'Define art and its purposes',
      'Understand elements of art',
      'Learn about art forms',
      'Develop artistic appreciation'
    ],
    lessons: [
      {
        title: 'What is Art?',
        content: 'Art is creative expression that communicates ideas, emotions, or beauty.\n\nPurposes of Art:\n• EXPRESSION - Share feelings\n• COMMUNICATION - Tell stories\n• DECORATION - Beautify spaces\n• DOCUMENTATION - Record history\n• SOCIAL COMMENTARY - Critique society\n• SPIRITUAL - Connect with divine\n\nTypes of Art:\n• Visual Arts - Painting, sculpture\n• Performing Arts - Dance, theater\n• Literary Arts - Poetry, prose\n• Applied Arts - Design, crafts',
        duration: 7
      },
      {
        title: 'Elements of Art',
        content: 'Basic Building Blocks:\n\nLINE:\n• Path of a point\n• Can be straight, curved, thick, thin\n• Creates shapes and patterns\n\nSHAPE:\n• Enclosed area\n• Geometric or organic\n• 2-dimensional\n\nFORM:\n• 3-dimensional shape\n• Has volume and depth\n• Sculpture, architecture\n\nCOLOR:\n• Hue, value, intensity\n• Creates mood\n• Primary, secondary, tertiary\n\nTEXTURE:\n• Surface quality\n• Actual or implied\n• Rough, smooth, soft\n\nSPACE:\n• Area around objects\n• Positive and negative\n• Creates depth\n\nVALUE:\n• Lightness or darkness\n• Creates contrast\n• Defines form',
        duration: 10
      },
      {
        title: 'Principles of Design',
        content: 'How Elements are Organized:\n\nBALANCE:\n• Visual weight distribution\n• Symmetrical or asymmetrical\n\nCONTRAST:\n• Differences create interest\n• Light/dark, big/small\n\nEMPHASIS:\n• Focal point\n• What draws attention\n\nMOVEMENT:\n• Visual flow\n• Guides viewer\'s eye\n\nPATTERN:\n• Repeated elements\n• Creates rhythm\n\nUNITY:\n• Everything works together\n• Cohesive whole',
        duration: 3
      }
    ],
    examples: [
      {
        title: 'Analyzing Art',
        problem: 'A painting uses mostly dark colors with one bright red flower. Which principle?',
        solution: 'EMPHASIS - The red flower is the focal point created through contrast',
        explanation: 'Contrast in color creates emphasis, drawing attention to the flower.'
      }
    ],
    exercises: [
      {
        question: 'Which element of art is 3-dimensional?',
        options: ['Line', 'Shape', 'Form', 'Color'],
        correctAnswer: 'Form',
        explanation: 'Form has three dimensions: height, width, and depth.',
        type: 'mcq'
      },
      {
        question: 'The seven elements of art include:',
        options: ['Only color', 'Line, shape, form, color, value, texture, space', 'Only painting', 'Only drawing'],
        correctAnswer: 'Line, shape, form, color, value, texture, space',
        explanation: 'These seven elements are the basic components of visual art.',
        type: 'mcq'
      },
      {
        question: 'A line in art is:',
        options: ['Always straight', 'A mark connecting two points', 'Only black', 'Not important'],
        correctAnswer: 'A mark connecting two points',
        explanation: 'Lines can be straight, curved, thick, thin, and create movement.',
        type: 'mcq'
      },
      {
        question: 'Primary colors are:',
        options: ['Red, green, blue', 'Red, yellow, blue', 'Black, white, gray', 'Orange, purple, green'],
        correctAnswer: 'Red, yellow, blue',
        explanation: 'Primary colors cannot be made by mixing other colors.',
        type: 'mcq'
      },
      {
        question: 'Secondary colors are made by:',
        options: ['Mixing primary colors', 'Adding black', 'Adding white', 'Using one color'],
        correctAnswer: 'Mixing primary colors',
        explanation: 'Orange, green, and purple are made by mixing primaries.',
        type: 'mcq'
      },
      {
        question: 'Value in art refers to:',
        options: ['Price', 'Lightness or darkness', 'Size', 'Shape'],
        correctAnswer: 'Lightness or darkness',
        explanation: 'Value is the range from light to dark in a color.',
        type: 'mcq'
      },
      {
        question: 'Texture in art is:',
        options: ['Only smooth', 'Surface quality', 'Only rough', 'Color'],
        correctAnswer: 'Surface quality',
        explanation: 'Texture describes how a surface feels or appears to feel.',
        type: 'mcq'
      },
      {
        question: 'Balance in art means:',
        options: ['Everything is equal', 'Visual weight distribution', 'Using one color', 'No pattern'],
        correctAnswer: 'Visual weight distribution',
        explanation: 'Balance creates stability through arrangement of elements.',
        type: 'mcq'
      },
      {
        question: 'Contrast creates:',
        options: ['Sameness', 'Difference and visual interest', 'Boredom', 'Confusion'],
        correctAnswer: 'Difference and visual interest',
        explanation: 'Contrast uses differences to create emphasis and interest.',
        type: 'mcq'
      },
      {
        question: 'Unity in art means:',
        options: ['Everything looks different', 'Elements work together harmoniously', 'Using one color only', 'Random placement'],
        correctAnswer: 'Elements work together harmoniously',
        explanation: 'Unity creates a sense of wholeness and cohesion.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Elements of Art Tutorial',
        type: 'video',
        description: 'Visual guide to art elements and principles'
      }
    ],
    keyTakeaways: [
      'Art is creative expression with various purposes',
      'Seven elements of art are the building blocks',
      'Principles of design organize elements effectively',
      'Understanding these helps create and appreciate art'
    ]
  }
];

// ARTS - MUSIC
const MUSIC_CONTENT: TopicContent[] = [
  {
    topicId: 'music-1',
    name: 'Introduction to Music',
    duration: 20,
    difficulty: 'beginner',
    order: 1,
    description: 'Discover the fundamentals of music and sound.',
    objectives: [
      'Understand what music is',
      'Learn basic music elements',
      'Understand rhythm and melody',
      'Appreciate different music styles'
    ],
    lessons: [
      {
        title: 'What is Music?',
        content: 'Music is organized sound that expresses ideas and emotions.\n\nElements of Music:\n• RHYTHM - Pattern of sounds in time\n• MELODY - Sequence of notes\n• HARMONY - Notes played together\n• TIMBRE - Quality of sound\n• DYNAMICS - Loudness and softness\n• TEMPO - Speed of music\n• TEXTURE - Layers of sound\n\nWhy Music Matters:\n• Universal language\n• Expresses emotions\n• Brings people together\n• Cultural identity\n• Therapeutic benefits',
        duration: 8
      },
      {
        title: 'Rhythm Basics',
        content: 'Rhythm is the pattern of sounds and silences in time.\n\nKey Concepts:\n\nBEAT:\n• Steady pulse\n• Like a heartbeat\n• What you tap your foot to\n\nTEMPO:\n• Speed of beat\n• Fast (allegro) or slow (adagio)\n• Measured in BPM (beats per minute)\n\nMETER:\n• Organization of beats\n• Groups of 2, 3, or 4\n• Creates patterns\n\nRHYTHM PATTERNS:\n• Long and short sounds\n• Syncopation\n• Rests (silences)',
        duration: 7
      },
      {
        title: 'Melody and Pitch',
        content: 'Melody is a sequence of musical notes.\n\nPITCH:\n• How high or low a sound is\n• Measured in frequency (Hz)\n• Notes: A, B, C, D, E, F, G\n\nSCALE:\n• Series of notes in order\n• Major scale - happy sound\n• Minor scale - sad sound\n\nINTERVAL:\n• Distance between two notes\n• Creates melody\'s character\n\nMELODIC CONTOUR:\n• Shape of melody\n• Ascending, descending, or static\n• Creates musical phrases',
        duration: 5
      }
    ],
    examples: [
      {
        title: 'Understanding Rhythm',
        problem: 'Clap this pattern: Long-Short-Short-Long. What is this?',
        solution: 'A rhythm pattern with varying note durations',
        explanation: 'Rhythm combines different lengths of sounds to create patterns.'
      }
    ],
    exercises: [
      {
        question: 'What is the steady pulse in music called?',
        options: ['Melody', 'Beat', 'Harmony', 'Pitch'],
        correctAnswer: 'Beat',
        explanation: 'The beat is the steady, recurring pulse that underlies music.',
        type: 'mcq'
      },
      {
        question: 'Melody is:',
        options: ['Steady pulse', 'Sequence of pitches', 'Volume', 'Speed'],
        correctAnswer: 'Sequence of pitches',
        explanation: 'Melody is a series of musical notes in succession.',
        type: 'mcq'
      },
      {
        question: 'Harmony is created by:',
        options: ['One note', 'Multiple notes played together', 'Rhythm only', 'Silence'],
        correctAnswer: 'Multiple notes played together',
        explanation: 'Harmony is the combination of simultaneously sounded notes.',
        type: 'mcq'
      },
      {
        question: 'Rhythm is:',
        options: ['Only beat', 'Pattern of sounds and silences', 'Only melody', 'Only harmony'],
        correctAnswer: 'Pattern of sounds and silences',
        explanation: 'Rhythm organizes music in time through patterns.',
        type: 'mcq'
      },
      {
        question: 'Tempo refers to:',
        options: ['Volume', 'Speed of music', 'Pitch', 'Harmony'],
        correctAnswer: 'Speed of music',
        explanation: 'Tempo indicates how fast or slow music is played.',
        type: 'mcq'
      },
      {
        question: 'Dynamics in music means:',
        options: ['Speed', 'Loudness or softness', 'Pitch', 'Rhythm'],
        correctAnswer: 'Loudness or softness',
        explanation: 'Dynamics indicate the volume of music.',
        type: 'mcq'
      },
      {
        question: 'A musical scale has:',
        options: ['3 notes', '5 notes', '7 or 8 notes', '12 notes'],
        correctAnswer: '7 or 8 notes',
        explanation: 'Most scales have 7 or 8 notes (including the octave).',
        type: 'mcq'
      },
      {
        question: 'An octave is:',
        options: ['8 beats', 'Interval of 8 notes', '8 instruments', '8 songs'],
        correctAnswer: 'Interval of 8 notes',
        explanation: 'An octave spans 8 notes from one pitch to its double frequency.',
        type: 'mcq'
      },
      {
        question: 'Pitch refers to:',
        options: ['Volume', 'Speed', 'How high or low a sound is', 'Rhythm'],
        correctAnswer: 'How high or low a sound is',
        explanation: 'Pitch is the perceived frequency of a sound.',
        type: 'mcq'
      },
      {
        question: 'A rest in music means:',
        options: ['Play louder', 'Silence', 'Play faster', 'Repeat'],
        correctAnswer: 'Silence',
        explanation: 'Rests indicate periods of silence in music.',
        type: 'mcq'
      }
    ],
    resources: [
      {
        title: 'Music Fundamentals',
        type: 'video',
        description: 'Introduction to basic music concepts'
      }
    ],
    keyTakeaways: [
      'Music is organized sound with rhythm, melody, and harmony',
      'Beat is the steady pulse; rhythm is the pattern',
      'Melody is a sequence of pitches',
      'Understanding basics helps appreciate all music'
    ]
  }
];

// Import remaining topics
import { ALL_REMAINING_TOPICS } from './remainingTopicsContent';

// Complete export with all content (merging topics 1-2 with 3-8)
export const COMPLETE_CONTENT_DATABASE: Record<string, TopicContent[]> = {
  // Science Stream
  physics: [...PHYSICS_CONTENT, ...(ALL_REMAINING_TOPICS.physics || [])],
  chemistry: [...CHEMISTRY_CONTENT, ...(ALL_REMAINING_TOPICS.chemistry || [])],
  mathematics: [...MATHEMATICS_CONTENT, ...(ALL_REMAINING_TOPICS.mathematics || [])],
  biology: [...BIOLOGY_CONTENT, ...(ALL_REMAINING_TOPICS.biology || [])],
  
  // Commerce Stream
  accountancy: [...ACCOUNTANCY_CONTENT, ...(ALL_REMAINING_TOPICS.accountancy || [])],
  economics: [...ECONOMICS_CONTENT, ...(ALL_REMAINING_TOPICS.economics || [])],
  'business-studies': [...BUSINESS_STUDIES_CONTENT, ...(ALL_REMAINING_TOPICS['business-studies'] || [])],
  
  // Arts Stream
  literature: [...LITERATURE_CONTENT, ...(ALL_REMAINING_TOPICS.literature || [])],
  history: [...HISTORY_CONTENT, ...(ALL_REMAINING_TOPICS.history || [])],
  'fine-arts': [...FINE_ARTS_CONTENT, ...(ALL_REMAINING_TOPICS['fine-arts'] || [])],
  music: [...MUSIC_CONTENT, ...(ALL_REMAINING_TOPICS.music || [])],
  
  // Humanities Stream
  psychology: [...PSYCHOLOGY_CONTENT, ...(ALL_REMAINING_TOPICS.psychology || [])],
  sociology: [...SOCIOLOGY_CONTENT, ...(ALL_REMAINING_TOPICS.sociology || [])],
  'political-science': [...POLITICAL_SCIENCE_CONTENT, ...(ALL_REMAINING_TOPICS['political-science'] || [])],
  philosophy: [...PHILOSOPHY_CONTENT, ...(ALL_REMAINING_TOPICS.philosophy || [])],
  
  // Vocational Stream
  electrical: [...ELECTRICAL_CONTENT, ...(ALL_REMAINING_TOPICS.electrical || [])],
  plumbing: [...PLUMBING_CONTENT, ...(ALL_REMAINING_TOPICS.plumbing || [])],
  carpentry: [...CARPENTRY_CONTENT, ...(ALL_REMAINING_TOPICS.carpentry || [])],
  'computer-repair': [...COMPUTER_REPAIR_CONTENT, ...(ALL_REMAINING_TOPICS['computer-repair'] || [])],
};

// Enhanced function to get content by topic ID (moved to end to avoid duplication)
export function getTopicContentById(topicId: string): TopicContent | null {
  // Search through all subjects
  for (const subjectContent of Object.values(COMPLETE_CONTENT_DATABASE)) {
    const topic = subjectContent.find(content => content.topicId === topicId);
    if (topic) {
      return topic;
    }
  }
  return null;
}

// Function to get all content for a subject
export function getSubjectContent(subjectId: string): TopicContent[] {
  return COMPLETE_CONTENT_DATABASE[subjectId] || [];
}

// Function to check if content exists for a topic
export function hasContent(topicId: string): boolean {
  return getTopicContentById(topicId) !== null;
}

// Alias for backward compatibility
export const getTopicContent = getTopicContentById;

export default COMPLETE_CONTENT_DATABASE;
