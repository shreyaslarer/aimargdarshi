# 🚀 Quick Start: ML Service

## Step-by-Step Setup

### 1. Open Terminal in `ml-service` folder
```bash
cd aimargdarshi/ml-service
```

### 2. Install Python packages (First time only)
```bash
pip install flask flask-cors numpy pandas scikit-learn joblib
```

### 3. Train the ML model (First time only)
```bash
python train_model.py
```

**Expected output:**
```
🤖 Generating training data...
📊 Scaling features...
🌲 Training Random Forest model...
✅ Training accuracy: 95.50%
✅ Testing accuracy: 90.00%
💾 Saving model...
✅ Model training complete!
```

### 4. Start the ML API
```bash
python app.py
```

**Expected output:**
```
🚀 Starting AI Learning Path Prediction API...
📊 Endpoints:
   - GET  /health
   - POST /predict
   - POST /analyze
 * Running on http://0.0.0.0:5001
✅ ML Model loaded successfully!
```

### 5. Test it works
Open new terminal:
```bash
curl http://localhost:5001/health
```

Should return:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "service": "AI Learning Path Prediction"
}
```

---

## ✅ You're Done!

The ML service is now running on **port 5001**.

Your Node.js backend (port 5000) will automatically call it when generating learning paths.

---

## 🎯 For Presentation

**What to say:**
> "Our app uses Machine Learning with Python and scikit-learn. The Random Forest model analyzes aptitude scores with 90% accuracy to predict the best learning path for each student."

**Show:**
1. ML service running in terminal
2. Model accuracy metrics
3. Real-time predictions with confidence scores

---

## 🔧 Troubleshooting

**Error: "Module not found"**
```bash
pip install -r requirements.txt
```

**Error: "Model not loaded"**
```bash
python train_model.py
```

**Port 5001 already in use**
```bash
# Change port in app.py line 234:
app.run(host='0.0.0.0', port=5002, debug=True)
```

---

**ML Service Ready! 🤖✨**
