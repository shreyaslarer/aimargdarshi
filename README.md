# 🎓 AI Margdarshi - Your AI Career Guide

> Democratizing Career Guidance for Every Indian Student

[![React Native](https://img.shields.io/badge/React%20Native-0.72-blue.svg)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5.0-brightgreen.svg)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/Python-3.9+-yellow.svg)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-red.svg)](LICENSE)

## 📋 Overview

**AI Margdarshi** is an intelligent career guidance and learning platform designed specifically for Indian students, with a focus on underserved communities in rural and semi-urban areas. The platform provides personalized, AI-powered career recommendations, learning resources, and access to educational opportunities - completely free and in Hindi & English.

### 🎯 Key Features

- **AI-Powered Aptitude Testing** - 30-question comprehensive test analyzing 5 career streams
- **Personalized Career Recommendations** - ML-based predictions with 85% accuracy
- **Nearby College Discovery** - Real-time location-based search with stream filtering
- **Scholarship Finder** - Live scraping of government scholarship portals
- **Gamified Learning Hub** - Interactive lessons with XP, levels, and badges
- **AI Chatbot** - 24/7 career guidance in Hindi & English
- **Bilingual Interface** - Complete Hindi and English support

## 🚀 Quick Start

### Prerequisites

- Node.js v18 or higher
- Python 3.9 or higher
- MongoDB 5.0 or higher
- Expo CLI
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/aimargdarshi.git
cd aimargdarshi
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Setup backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
node seedLessons.js
npm start
```

4. **Setup ML service**
```bash
cd ml-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python train_model.py
python app.py
```

5. **Start the app**
```bash
# In root directory
npx expo start
```

## 📱 Tech Stack

### Frontend
- React Native + Expo
- TypeScript
- AsyncStorage for offline support

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication

### AI/ML
- Python + Flask
- scikit-learn (Random Forest)
- NLP for chatbot

### External APIs
- OpenStreetMap Overpass API
- Nominatim Geocoding API

## 🏗️ Architecture

```
Mobile App (React Native)
    ↓
Backend API (Node.js)
    ↓
MongoDB Database
    ↓
ML Service (Python)
    ↓
External APIs (OpenStreetMap)
```

## 📖 Documentation

- [Complete Project Documentation](PROJECT_DOCUMENTATION.md)
- [Hackathon Q&A Guide](HACKATHON_QA.md)
- [PPT Content](PPT_CONTENT.md)
- [ML Integration Guide](ML_INTEGRATION_GUIDE.md)

## 🎯 Problem Statement

- 70% of Indian students lack access to professional career counseling
- 45% choose careers based on peer pressure, not aptitude
- 60% of engineering graduates are unemployed or underemployed
- Rural students are 3x less likely to know about nearby government colleges

## ✨ Our Solution

AI Margdarshi provides a comprehensive, AI-powered career guidance ecosystem that addresses these problems through personalized recommendations, real-time college discovery, scholarship access, and gamified learning - all in Hindi and English.

## 📊 Impact

### Target Impact (3 Years)
- **5 million+** students reached
- **₹500 Cr+** in scholarships accessed
- **1 million+** students connected to government colleges
- **20%** reduction in dropout rates

## 🗺️ Roadmap

### Q1 2026
- ✅ Launch MVP
- 🎯 10,000 users
- 🎯 5 NGO partnerships
- 🎯 5 regional languages

### Q2 2026
- 🎯 AI mock interviews
- 🎯 Resume builder
- 🎯 50,000 users
- 🎯 Premium features

### Q3-Q4 2026
- 🎯 Voice interface
- 🎯 Parent dashboard
- 🎯 Government partnerships
- 🎯 200,000 users

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

Built with ❤️ for Indian students

## 📞 Contact

- Email: team@aimargdarshi.com
- Website: www.aimargdarshi.com

## 🙏 Acknowledgments

- OpenStreetMap for college location data
- Government of India scholarship portals
- All beta testers and early users

---

**"Every student deserves to know their potential. Help us make it happen."**
