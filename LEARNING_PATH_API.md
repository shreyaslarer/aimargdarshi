# Learning Path Generator API

## Overview
Simple AI-powered learning path generator that creates personalized subject and topic recommendations based on student's aptitude test results.

## How It Works

1. **Student completes aptitude test** → Gets top stream (science/commerce/arts/humanities/vocational)
2. **Call API with stream** → Generates complete learning path with subjects and topics
3. **Learning path saved to database** → Student can start learning immediately

---

## API Endpoint

### Generate Learning Path

**POST** `/api/ai/generate-learning-path`

**Request Body:**
```json
{
  "userId": "user_id_here",
  "stream": "science"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Learning path generated successfully",
  "learningPath": {
    "stream": "science",
    "subjects": [
      {
        "subjectId": "physics",
        "name": "Physics",
        "totalTopics": 2,
        "completedTopics": 0,
        "overallScore": 0,
        "topics": [
          {
            "topicId": "physics-mechanics",
            "name": "Mechanics Fundamentals",
            "status": "available",
            "score": 0,
            "attempts": 0,
            "lastAttempt": null,
            "timeSpent": 0
          },
          {
            "topicId": "physics-thermodynamics",
            "name": "Thermodynamics Basics",
            "status": "locked",
            "score": 0,
            "attempts": 0,
            "lastAttempt": null,
            "timeSpent": 0
          }
        ]
      },
      {
        "subjectId": "chemistry",
        "name": "Chemistry",
        "totalTopics": 2,
        "topics": [...]
      },
      {
        "subjectId": "mathematics",
        "name": "Mathematics",
        "totalTopics": 2,
        "topics": [...]
      },
      {
        "subjectId": "biology",
        "name": "Biology",
        "totalTopics": 2,
        "topics": [...]
      }
    ],
    "totalSubjects": 4,
    "totalTopics": 8,
    "estimatedHours": 4
  }
}
```

---

## Frontend Usage

### From Aptitude Results Page

```typescript
import { learningService } from '@/services/learningService';
import AsyncStorage from '@react-native-async-storage/async-storage';

// After showing results, generate learning path
const generatePath = async () => {
  try {
    // Get user ID
    const userStr = await AsyncStorage.getItem('user');
    const user = JSON.parse(userStr);
    
    // Get top stream from results
    const topStream = 'science'; // or commerce, arts, humanities, vocational
    
    // Generate learning path
    const response = await learningService.generateLearningPath(
      user._id,
      topStream
    );
    
    console.log('Learning path created:', response.learningPath);
    
    // Navigate to learning hub
    router.push('/learning-hub');
  } catch (error) {
    console.error('Error generating path:', error);
  }
};
```

---

## Supported Streams

### 1. **Science**
- Physics (Mechanics, Thermodynamics)
- Chemistry (Basics, Organic)
- Mathematics (Algebra, Calculus)
- Biology (Cells, Genetics)

### 2. **Commerce**
- Accountancy (Basics, Advanced)
- Economics (Micro, Macro)
- Business Studies (Management, Marketing)
- Mathematics (Statistics, Finance)

### 3. **Arts**
- Literature (Poetry, Prose)
- History (Ancient, Modern)
- Fine Arts (Drawing, Painting)
- Music (Theory, Practice)

### 4. **Humanities**
- Psychology (Intro, Social)
- Sociology (Basics, Research)
- Political Science (Theory, Systems)
- Philosophy (Ethics, Logic)

### 5. **Vocational**
- Electrical Work (Basics, Wiring)
- Plumbing (Basics, Advanced)
- Carpentry (Basics, Furniture)
- Computer Repair (Hardware, Software)

---

## Implementation Steps

### Step 1: Call API after aptitude test
```typescript
// In aptitude-results.tsx
const handleStartLearning = async () => {
  const userStr = await AsyncStorage.getItem('user');
  const user = JSON.parse(userStr);
  
  // topStream is the highest scoring stream from aptitude test
  await learningService.generateLearningPath(user._id, topStream.key);
  
  router.push('/learning-hub');
};
```

### Step 2: Learning Hub loads the generated path
```typescript
// In learning-hub.tsx
useEffect(() => {
  const loadProgress = async () => {
    const userStr = await AsyncStorage.getItem('user');
    const user = JSON.parse(userStr);
    
    const response = await learningService.getLearningProgress(user._id);
    setProgress(response.progress);
  };
  
  loadProgress();
}, []);
```

---

## Database Structure

The learning path is automatically saved to MongoDB in the `LearningProgress` collection:

```javascript
{
  userId: ObjectId,
  stream: "science",
  subjects: [
    {
      subjectId: "physics",
      name: "Physics",
      topics: [
        {
          topicId: "physics-mechanics",
          name: "Mechanics Fundamentals",
          status: "available", // locked, in-progress, completed
          score: 0,
          attempts: 0,
          timeSpent: 0
        }
      ]
    }
  ],
  studyStreak: 0,
  totalTimeSpent: 0,
  lastStudyDate: null
}
```

---

## Key Features

✅ **Automatic Subject Selection** - Based on stream, selects relevant subjects
✅ **Progressive Unlocking** - First topic available, rest locked until completion
✅ **Real Lesson Content** - Topics map to actual lessons in database
✅ **Progress Tracking** - Tracks scores, attempts, time spent
✅ **Professional Structure** - Production-ready data model

---

## Testing

Test the API using curl or Postman:

```bash
curl -X POST http://localhost:5000/api/ai/generate-learning-path \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "your_user_id",
    "stream": "science"
  }'
```

---

## Next Steps

1. ✅ API is ready
2. ✅ Frontend service method added
3. 🔄 Call from aptitude results page
4. 🔄 Display in learning hub

**Your learning path generator is production-ready!** 🚀
