"""
AI Learning Path Prediction API
Flask microservice that predicts personalized learning paths using ML
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import joblib
import json
import os

app = Flask(__name__)
CORS(app)

# Comprehensive topic database for each subject
TOPIC_DATABASE = {
    'physics': [
        {'id': 'physics-1', 'name': 'Introduction to Physics', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'physics-2', 'name': 'Mechanics Fundamentals', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'physics-3', 'name': 'Laws of Motion', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'physics-4', 'name': 'Work, Energy & Power', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'physics-5', 'name': 'Thermodynamics', 'duration': 35, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'physics-6', 'name': 'Waves and Optics', 'duration': 30, 'difficulty': 'advanced', 'order': 6},
        {'id': 'physics-7', 'name': 'Electricity & Magnetism', 'duration': 40, 'difficulty': 'advanced', 'order': 7},
        {'id': 'physics-8', 'name': 'Modern Physics', 'duration': 35, 'difficulty': 'advanced', 'order': 8},
    ],
    'chemistry': [
        {'id': 'chemistry-1', 'name': 'Introduction to Chemistry', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'chemistry-2', 'name': 'Atomic Structure', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'chemistry-3', 'name': 'Chemical Bonding', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'chemistry-4', 'name': 'States of Matter', 'duration': 25, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'chemistry-5', 'name': 'Chemical Reactions', 'duration': 30, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'chemistry-6', 'name': 'Organic Chemistry Basics', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'chemistry-7', 'name': 'Electrochemistry', 'duration': 30, 'difficulty': 'advanced', 'order': 7},
        {'id': 'chemistry-8', 'name': 'Chemical Kinetics', 'duration': 35, 'difficulty': 'advanced', 'order': 8},
    ],
    'mathematics': [
        {'id': 'math-1', 'name': 'Number Systems', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'math-2', 'name': 'Algebra Fundamentals', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'math-3', 'name': 'Linear Equations', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'math-4', 'name': 'Quadratic Equations', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'math-5', 'name': 'Trigonometry', 'duration': 35, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'math-6', 'name': 'Calculus Introduction', 'duration': 40, 'difficulty': 'advanced', 'order': 6},
        {'id': 'math-7', 'name': 'Differential Calculus', 'duration': 40, 'difficulty': 'advanced', 'order': 7},
        {'id': 'math-8', 'name': 'Integral Calculus', 'duration': 40, 'difficulty': 'advanced', 'order': 8},
    ],
    'biology': [
        {'id': 'biology-1', 'name': 'Introduction to Biology', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'biology-2', 'name': 'Cell Structure', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'biology-3', 'name': 'Cell Division', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'biology-4', 'name': 'Genetics Basics', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'biology-5', 'name': 'Evolution', 'duration': 30, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'biology-6', 'name': 'Human Physiology', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'biology-7', 'name': 'Ecology', 'duration': 30, 'difficulty': 'advanced', 'order': 7},
        {'id': 'biology-8', 'name': 'Biotechnology', 'duration': 35, 'difficulty': 'advanced', 'order': 8},
    ],
    'accountancy': [
        {'id': 'acc-1', 'name': 'Introduction to Accounting', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'acc-2', 'name': 'Accounting Equation', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'acc-3', 'name': 'Journal Entries', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'acc-4', 'name': 'Ledger & Trial Balance', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'acc-5', 'name': 'Financial Statements', 'duration': 35, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'acc-6', 'name': 'Depreciation', 'duration': 30, 'difficulty': 'advanced', 'order': 6},
        {'id': 'acc-7', 'name': 'Partnership Accounts', 'duration': 35, 'difficulty': 'advanced', 'order': 7},
        {'id': 'acc-8', 'name': 'Company Accounts', 'duration': 40, 'difficulty': 'advanced', 'order': 8},
    ],
    'economics': [
        {'id': 'econ-1', 'name': 'Introduction to Economics', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'econ-2', 'name': 'Microeconomics Basics', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'econ-3', 'name': 'Demand & Supply', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'econ-4', 'name': 'Market Structures', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'econ-5', 'name': 'Macroeconomics Basics', 'duration': 30, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'econ-6', 'name': 'National Income', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'econ-7', 'name': 'Money & Banking', 'duration': 35, 'difficulty': 'advanced', 'order': 7},
        {'id': 'econ-8', 'name': 'International Trade', 'duration': 35, 'difficulty': 'advanced', 'order': 8},
    ],
    'business-studies': [
        {'id': 'bus-1', 'name': 'Introduction to Business', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'bus-2', 'name': 'Business Environment', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'bus-3', 'name': 'Management Principles', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'bus-4', 'name': 'Marketing Basics', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'bus-5', 'name': 'Human Resource Management', 'duration': 30, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'bus-6', 'name': 'Financial Management', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'bus-7', 'name': 'Business Strategy', 'duration': 35, 'difficulty': 'advanced', 'order': 7},
        {'id': 'bus-8', 'name': 'Entrepreneurship', 'duration': 30, 'difficulty': 'advanced', 'order': 8},
    ],
    'literature': [
        {'id': 'lit-1', 'name': 'Introduction to Literature', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'lit-2', 'name': 'Poetry Basics', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'lit-3', 'name': 'Prose & Fiction', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'lit-4', 'name': 'Drama & Theatre', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'lit-5', 'name': 'Literary Devices', 'duration': 25, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'lit-6', 'name': 'World Literature', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'lit-7', 'name': 'Critical Analysis', 'duration': 35, 'difficulty': 'advanced', 'order': 7},
        {'id': 'lit-8', 'name': 'Creative Writing', 'duration': 30, 'difficulty': 'advanced', 'order': 8},
    ],
    'psychology': [
        {'id': 'psy-1', 'name': 'Introduction to Psychology', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'psy-2', 'name': 'Biological Psychology', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'psy-3', 'name': 'Cognitive Psychology', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'psy-4', 'name': 'Developmental Psychology', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'psy-5', 'name': 'Social Psychology', 'duration': 30, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'psy-6', 'name': 'Abnormal Psychology', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'psy-7', 'name': 'Research Methods', 'duration': 35, 'difficulty': 'advanced', 'order': 7},
        {'id': 'psy-8', 'name': 'Applied Psychology', 'duration': 35, 'difficulty': 'advanced', 'order': 8},
    ],
    'electrical': [
        {'id': 'elec-1', 'name': 'Electrical Safety', 'duration': 20, 'difficulty': 'beginner', 'order': 1},
        {'id': 'elec-2', 'name': 'Basic Circuits', 'duration': 25, 'difficulty': 'beginner', 'order': 2},
        {'id': 'elec-3', 'name': 'Ohms Law', 'duration': 30, 'difficulty': 'intermediate', 'order': 3},
        {'id': 'elec-4', 'name': 'AC/DC Circuits', 'duration': 30, 'difficulty': 'intermediate', 'order': 4},
        {'id': 'elec-5', 'name': 'Electrical Wiring', 'duration': 35, 'difficulty': 'intermediate', 'order': 5},
        {'id': 'elec-6', 'name': 'Motors & Generators', 'duration': 35, 'difficulty': 'advanced', 'order': 6},
        {'id': 'elec-7', 'name': 'Power Systems', 'duration': 40, 'difficulty': 'advanced', 'order': 7},
        {'id': 'elec-8', 'name': 'Industrial Electrical', 'duration': 40, 'difficulty': 'advanced', 'order': 8},
    ],
}

def generate_detailed_learning_path(stream, scores, difficulty, learning_style, subject_mapping):
    """
    Generate comprehensive step-by-step learning path with detailed roadmap
    """
    stream_subject_map = {
        'science': [0, 1, 2, 3],
        'commerce': [4, 5, 6, 7],
        'arts': [8, 9, 10, 11],
        'humanities': [12, 13, 14, 15],
        'vocational': [16, 17, 18, 19]
    }
    
    primary_subjects = stream_subject_map[stream]
    sorted_streams = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    
    # Add secondary subjects if strong
    secondary_subject_ids = []
    if len(sorted_streams) > 1 and sorted_streams[1][1] >= 8:
        secondary_stream = sorted_streams[1][0]
        secondary_subject_ids = stream_subject_map[secondary_stream][:2]
    
    # Build comprehensive learning path
    learning_path = {
        'totalSubjects': len(primary_subjects) + len(secondary_subject_ids),
        'totalTopics': 0,
        'estimatedTotalHours': 0,
        'subjects': []
    }
    
    # Add primary subjects with full topic roadmap
    for idx, sid in enumerate(primary_subjects, 1):
        subject_info = subject_mapping[str(sid)]
        subject_id = subject_info['id']
        
        # Get topics for this subject
        topics = TOPIC_DATABASE.get(subject_id, [])
        
        subject_data = {
            'subjectId': subject_id,
            'name': subject_info['name'],
            'priority': 'high',
            'order': idx,
            'reason': 'Core subject for your stream',
            'totalTopics': len(topics),
            'estimatedHours': sum(t['duration'] for t in topics) / 60,
            'topics': []
        }
        
        # Add detailed topics with progression
        for topic in topics:
            topic_data = {
                'topicId': topic['id'],
                'name': topic['name'],
                'order': topic['order'],
                'duration': topic['duration'],
                'difficulty': topic['difficulty'],
                'status': 'available' if topic['order'] == 1 else 'locked',
                'prerequisite': topics[topic['order']-2]['name'] if topic['order'] > 1 else None,
                'description': f"Learn {topic['name']} - {topic['difficulty']} level",
            }
            subject_data['topics'].append(topic_data)
        
        learning_path['subjects'].append(subject_data)
        learning_path['totalTopics'] += len(topics)
        learning_path['estimatedTotalHours'] += subject_data['estimatedHours']
    
    # Add secondary subjects (fewer topics)
    for idx, sid in enumerate(secondary_subject_ids, len(primary_subjects) + 1):
        subject_info = subject_mapping[str(sid)]
        subject_id = subject_info['id']
        
        # Get only first 4 topics for secondary subjects
        topics = TOPIC_DATABASE.get(subject_id, [])[:4]
        
        subject_data = {
            'subjectId': subject_id,
            'name': subject_info['name'],
            'priority': 'medium',
            'order': idx,
            'reason': 'Complementary skill from secondary strength',
            'totalTopics': len(topics),
            'estimatedHours': sum(t['duration'] for t in topics) / 60,
            'topics': []
        }
        
        for topic in topics:
            topic_data = {
                'topicId': topic['id'],
                'name': topic['name'],
                'order': topic['order'],
                'duration': topic['duration'],
                'difficulty': topic['difficulty'],
                'status': 'available' if topic['order'] == 1 else 'locked',
                'prerequisite': topics[topic['order']-2]['name'] if topic['order'] > 1 else None,
                'description': f"Learn {topic['name']} - {topic['difficulty']} level",
            }
            subject_data['topics'].append(topic_data)
        
        learning_path['subjects'].append(subject_data)
        learning_path['totalTopics'] += len(topics)
        learning_path['estimatedTotalHours'] += subject_data['estimatedHours']
    
    # Add learning milestones
    learning_path['milestones'] = [
        {
            'milestone': 'Foundation Complete',
            'description': 'Complete all beginner topics',
            'targetTopics': learning_path['totalTopics'] // 3,
            'estimatedWeeks': 2
        },
        {
            'milestone': 'Intermediate Mastery',
            'description': 'Complete all intermediate topics',
            'targetTopics': (learning_path['totalTopics'] * 2) // 3,
            'estimatedWeeks': 4
        },
        {
            'milestone': 'Advanced Proficiency',
            'description': 'Complete all advanced topics',
            'targetTopics': learning_path['totalTopics'],
            'estimatedWeeks': 6
        }
    ]
    
    # Add study recommendations
    learning_path['studyRecommendations'] = {
        'dailyGoal': '30-45 minutes',
        'weeklyGoal': '3-4 hours',
        'suggestedSchedule': [
            {'day': 'Monday', 'focus': learning_path['subjects'][0]['name'], 'duration': 30},
            {'day': 'Tuesday', 'focus': learning_path['subjects'][1]['name'] if len(learning_path['subjects']) > 1 else learning_path['subjects'][0]['name'], 'duration': 30},
            {'day': 'Wednesday', 'focus': 'Review & Practice', 'duration': 30},
            {'day': 'Thursday', 'focus': learning_path['subjects'][2]['name'] if len(learning_path['subjects']) > 2 else learning_path['subjects'][0]['name'], 'duration': 30},
            {'day': 'Friday', 'focus': learning_path['subjects'][3]['name'] if len(learning_path['subjects']) > 3 else learning_path['subjects'][1]['name'], 'duration': 30},
            {'day': 'Saturday', 'focus': 'Mixed Practice', 'duration': 45},
            {'day': 'Sunday', 'focus': 'Rest or Light Review', 'duration': 15},
        ],
        'tips': [
            f"Start with {learning_path['subjects'][0]['name']} as it's your strongest area",
            "Complete topics in order - each builds on the previous",
            "Practice regularly for better retention",
            f"Your learning style is {learning_style['type']} - {learning_style['recommendation']}"
        ]
    }
    
    return learning_path

# Load model and preprocessing objects
try:
    model = joblib.load('learning_path_model.pkl')
    scaler = joblib.load('scaler.pkl')
    
    with open('stream_encoding.json', 'r') as f:
        stream_encoding = json.load(f)
    
    with open('subject_mapping.json', 'r') as f:
        subject_mapping = json.load(f)
    
    with open('feature_columns.json', 'r') as f:
        feature_columns = json.load(f)
    
    with open('model_metadata.json', 'r') as f:
        model_metadata = json.load(f)
    
    # Reverse encoding for predictions
    stream_decoding = {v: k for k, v in stream_encoding.items()}
    
    print("=" * 60)
    print("✅ PROFESSIONAL ML MODEL LOADED SUCCESSFULLY!")
    print("=" * 60)
    print(f"📊 Model: {model_metadata.get('model_type', 'Unknown')}")
    print(f"🎯 Accuracy: {model_metadata.get('test_accuracy', 0):.2%}")
    print(f"📈 Training Samples: {model_metadata.get('n_samples', 0):,}")
    print(f"🔧 Features: {model_metadata.get('n_features', 0)}")
    print("=" * 60)
except Exception as e:
    print(f"❌ Error loading model: {e}")
    print("⚠️  Run 'python train_model.py' first to train the model")
    model = None
    feature_columns = None
    model_metadata = None

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint with model info"""
    response = {
        'status': 'healthy',
        'model_loaded': model is not None,
        'service': 'Professional AI Learning Path Prediction'
    }
    
    if model_metadata:
        response['model_info'] = {
            'type': model_metadata.get('model_type'),
            'accuracy': model_metadata.get('test_accuracy'),
            'samples': model_metadata.get('n_samples'),
            'features': model_metadata.get('n_features'),
            'trained_date': model_metadata.get('trained_date')
        }
    
    return jsonify(response)

@app.route('/predict', methods=['POST'])
def predict_learning_path():
    """
    Predict personalized learning path based on aptitude scores
    
    Request body:
    {
        "scores": {
            "science": 12,
            "commerce": 8,
            "arts": 5,
            "humanities": 7,
            "vocational": 3
        }
    }
    """
    if model is None:
        return jsonify({
            'success': False,
            'error': 'Model not loaded. Please train the model first.'
        }), 500
    
    try:
        data = request.get_json()
        scores = data.get('scores', {})
        
        # Validate input
        required_streams = ['science', 'commerce', 'arts', 'humanities', 'vocational']
        for stream in required_streams:
            if stream not in scores:
                return jsonify({
                    'success': False,
                    'error': f'Missing score for {stream}'
                }), 400
        
        # Calculate derived features for intelligent prediction
        total_score = sum(scores.values())
        avg_score = total_score / 5
        
        sorted_scores = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        score_gap = sorted_scores[0][1] - sorted_scores[1][1]
        score_consistency = np.std(list(scores.values()))
        
        percentages = {k: (v / total_score * 100) if total_score > 0 else 0 for k, v in scores.items()}
        focus_index = max(percentages.values()) - np.mean(list(percentages.values()))
        
        primary_score = sorted_scores[0][1]
        aptitude_strength = min(100, int((primary_score / 15) * 100))
        
        # Prepare enhanced feature vector
        features = np.array([[
            scores['science'],
            scores['commerce'],
            scores['arts'],
            scores['humanities'],
            scores['vocational'],
            total_score,
            avg_score,
            score_gap,
            score_consistency,
            focus_index,
            aptitude_strength
        ]])
        
        # Scale features
        features_scaled = scaler.transform(features)
        
        # Predict primary stream
        prediction = model.predict(features_scaled)[0]
        predicted_stream = stream_decoding[prediction]
        
        # Get prediction probabilities
        probabilities = model.predict_proba(features_scaled)[0]
        confidence = float(probabilities[prediction])
        
        # Advanced learning style determination
        variance = np.var(list(percentages.values()))
        
        if variance > 200 or score_gap >= 5:
            learning_style = {
                'type': 'Specialist',
                'description': 'You excel in one specific area with deep focus',
                'recommendation': 'Deep dive into your strength for mastery',
                'learning_approach': 'Intensive, focused study in primary stream',
                'pace': 'Fast-paced in core subjects'
            }
        elif variance > 100 or score_gap >= 3:
            learning_style = {
                'type': 'Focused Learner',
                'description': 'You have clear strengths in 2-3 areas',
                'recommendation': 'Balance between primary and complementary streams',
                'learning_approach': 'Structured learning with interdisciplinary connections',
                'pace': 'Moderate with depth'
            }
        else:
            learning_style = {
                'type': 'Versatile Learner',
                'description': 'You have balanced abilities across multiple domains',
                'recommendation': 'Explore diverse subjects to discover your passion',
                'learning_approach': 'Exploratory learning with broad exposure',
                'pace': 'Exploratory and adaptive'
            }
        
        # Add personalized learning tips
        if aptitude_strength >= 80:
            learning_style['tip'] = 'Challenge yourself with advanced topics and real-world projects'
        elif aptitude_strength >= 60:
            learning_style['tip'] = 'Build strong fundamentals while exploring advanced concepts'
        else:
            learning_style['tip'] = 'Focus on building confidence with foundational concepts first'
        
        # Determine difficulty level FIRST
        top_score = max(scores.values())
        if top_score >= 12:
            difficulty = 'advanced'
        elif top_score >= 8:
            difficulty = 'intermediate'
        else:
            difficulty = 'beginner'
        
        # Build comprehensive learning path with detailed roadmap
        learning_path = generate_detailed_learning_path(
            predicted_stream, 
            scores, 
            difficulty, 
            learning_style,
            subject_mapping
        )
        
        # Build comprehensive response
        response = {
            'success': True,
            'prediction': {
                'primaryStream': predicted_stream,
                'confidence': round(confidence * 100, 2),
                'learningStyle': learning_style,
                'difficulty': difficulty,
                'percentages': {k: round(v, 1) for k, v in percentages.items()},
                'topScores': dict(sorted_scores[:3]),
                'aptitudeStrength': aptitude_strength
            },
            'learningPath': learning_path,
            'insights': {
                'strengths': [k for k, v in percentages.items() if v >= 25],
                'weaknesses': [k for k, v in percentages.items() if v < 15],
                'balanced': 'yes' if variance < 100 else 'no',
                'readiness': 'high' if aptitude_strength >= 80 else 'medium' if aptitude_strength >= 60 else 'developing'
            }
        }
        
        return jsonify(response)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/analyze', methods=['POST'])
def analyze_aptitude():
    """
    Detailed analysis of aptitude scores
    """
    try:
        data = request.get_json()
        scores = data.get('scores', {})
        
        total = sum(scores.values())
        if total == 0:
            total = 1
        
        percentages = {k: (v / total) * 100 for k, v in scores.items()}
        sorted_streams = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        
        analysis = {
            'success': True,
            'topStream': sorted_streams[0][0],
            'topScore': sorted_streams[0][1],
            'percentages': {k: round(v, 1) for k, v in percentages.items()},
            'ranking': [{'stream': k, 'score': v} for k, v in sorted_streams],
            'recommendations': []
        }
        
        # Add recommendations based on scores
        for stream, score in sorted_streams[:3]:
            if score >= 10:
                analysis['recommendations'].append({
                    'stream': stream,
                    'message': f'Strong aptitude in {stream}. Consider this as primary focus.',
                    'priority': 'high' if score >= 12 else 'medium'
                })
        
        return jsonify(analysis)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    print("🚀 Starting AI Learning Path Prediction API...")
    print("📊 Endpoints:")
    print("   - GET  /health")
    print("   - POST /predict")
    print("   - POST /analyze")
    app.run(host='0.0.0.0', port=5001, debug=True)
