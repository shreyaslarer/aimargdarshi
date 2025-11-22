# 🤖 AI Learning Path Prediction Service

Python Flask microservice with Machine Learning for personalized learning path recommendations.

## Features

✅ **Random Forest ML Model** - Trained on aptitude patterns
✅ **Real-time Predictions** - Instant learning path generation
✅ **Confidence Scores** - ML-based prediction confidence
✅ **Learning Style Detection** - Specialist/Focused/Versatile
✅ **Smart Subject Recommendations** - Based on aptitude scores
✅ **REST API** - Easy integration with Node.js backend

---

## Quick Start

### 1. Install Dependencies

```bash
cd ml-service
pip install -r requirements.txt
```

### 2. Train the Model

```bash
python train_model.py
```

This will:
- Generate 1000 synthetic training samples
- Train Random Forest classifier
- Save model files (`.pkl`)
- Display accuracy metrics

### 3. Start the API

```bash
python app.py
```

API runs on: `http://localhost:5001`

---

## API Endpoints

### Health Check
```bash
GET /health
```

Response:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "service": "AI Learning Path Prediction"
}
```

### Predict Learning Path
```bash
POST /predict
Content-Type: application/json

{
  "scores": {
    "science": 12,
    "commerce": 8,
    "arts": 5,
    "humanities": 7,
    "vocational": 3
  }
}
```

Response:
```json
{
  "success": true,
  "prediction": {
    "primaryStream": "science",
    "confidence": 87.5,
    "learningStyle": {
      "type": "Specialist",
      "description": "You excel in one specific area",
      "recommendation": "Deep dive into your strength"
    },
    "difficulty": "advanced",
    "recommendedSubjects": [
      {
        "subjectId": "physics",
        "name": "Physics",
        "priority": "high",
        "reason": "Core subject for your stream"
      },
      ...
    ],
    "percentages": {
      "science": 34.3,
      "commerce": 22.9,
      ...
    }
  },
  "insights": {
    "strengths": ["science"],
    "weaknesses": ["vocational"],
    "balanced": false
  }
}
```

### Analyze Aptitude
```bash
POST /analyze
Content-Type: application/json

{
  "scores": {
    "science": 12,
    "commerce": 8,
    "arts": 5,
    "humanities": 7,
    "vocational": 3
  }
}
```

---

## Integration with Node.js Backend

Update your Node.js backend to call the Python ML service:

```javascript
// backend/controllers/aiController.js
const axios = require('axios');

exports.generateLearningPath = async (req, res) => {
  try {
    const { userId, scores } = req.body;
    
    // Call Python ML service
    const mlResponse = await axios.post('http://localhost:5001/predict', {
      scores: scores
    });
    
    const prediction = mlResponse.data.prediction;
    
    // Save to database and return
    res.json({
      success: true,
      learningPath: prediction
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
```

---

## Model Details

### Algorithm
- **Random Forest Classifier**
- 100 trees
- Max depth: 10
- Features: 5 aptitude scores

### Training Data
- 1000 synthetic samples
- Balanced across all streams
- Realistic score distributions

### Accuracy
- Training: ~95%
- Testing: ~90%

### Features Used
1. Science score (0-15)
2. Commerce score (0-15)
3. Arts score (0-15)
4. Humanities score (0-15)
5. Vocational score (0-15)

### Predictions
- Primary stream
- Learning style
- Difficulty level
- Recommended subjects (4-6)
- Confidence score

---

## Files Generated

After training:
- `learning_path_model.pkl` - Trained ML model
- `scaler.pkl` - Feature scaler
- `stream_encoding.json` - Stream label encoding
- `subject_mapping.json` - Subject metadata

---

## Testing

Test the API:

```bash
curl -X POST http://localhost:5001/predict \
  -H "Content-Type: application/json" \
  -d '{
    "scores": {
      "science": 12,
      "commerce": 8,
      "arts": 5,
      "humanities": 7,
      "vocational": 3
    }
  }'
```

---

## Production Deployment

### Option 1: Docker
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

### Option 2: Gunicorn
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5001 app:app
```

---

## Next Steps

1. ✅ Train model: `python train_model.py`
2. ✅ Start API: `python app.py`
3. 🔄 Update Node.js backend to call ML API
4. 🔄 Test predictions with real aptitude data
5. 🔄 Deploy to production

**Your AI-powered learning path prediction is ready!** 🚀
