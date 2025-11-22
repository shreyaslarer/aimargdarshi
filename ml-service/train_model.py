"""
Advanced AI Learning Path Prediction Model - Professional Training Script
Trains sophisticated ML model with comprehensive dataset for next-level predictions
Similar to ChatGPT/Claude intelligence for educational recommendations
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import classification_report, confusion_matrix
import joblib
import json

# Generate comprehensive professional training data
def generate_training_data(n_samples=5000):
    """
    Generate comprehensive professional training dataset with realistic patterns
    Includes multiple features beyond just aptitude scores for intelligent predictions
    """
    np.random.seed(42)
    
    data = []
    
    # Define realistic student profiles with correlations (weights must sum to 1.0)
    student_profiles = [
        # Science-oriented students (40%)
        {'type': 'science_strong', 'weight': 0.25, 'science_range': (10, 15), 'commerce_range': (5, 10), 'arts_range': (3, 8), 'humanities_range': (4, 9), 'vocational_range': (2, 7)},
        {'type': 'science_moderate', 'weight': 0.15, 'science_range': (7, 12), 'commerce_range': (6, 11), 'arts_range': (4, 9), 'humanities_range': (5, 10), 'vocational_range': (3, 8)},
        
        # Commerce-oriented students (30%)
        {'type': 'commerce_strong', 'weight': 0.18, 'science_range': (4, 9), 'commerce_range': (10, 15), 'arts_range': (3, 8), 'humanities_range': (5, 10), 'vocational_range': (2, 7)},
        {'type': 'commerce_moderate', 'weight': 0.12, 'science_range': (5, 10), 'commerce_range': (7, 12), 'arts_range': (4, 9), 'humanities_range': (6, 11), 'vocational_range': (3, 8)},
        
        # Arts-oriented students (12%)
        {'type': 'arts_strong', 'weight': 0.12, 'science_range': (3, 8), 'commerce_range': (4, 9), 'arts_range': (10, 15), 'humanities_range': (7, 12), 'vocational_range': (2, 7)},
        
        # Humanities-oriented students (10%)
        {'type': 'humanities_strong', 'weight': 0.10, 'science_range': (3, 8), 'commerce_range': (5, 10), 'arts_range': (6, 11), 'humanities_range': (10, 15), 'vocational_range': (2, 7)},
        
        # Vocational-oriented students (8%)
        {'type': 'vocational_strong', 'weight': 0.08, 'science_range': (3, 8), 'commerce_range': (4, 9), 'arts_range': (3, 8), 'humanities_range': (3, 8), 'vocational_range': (10, 15)},
    ]
    # Total: 1.00
    
    for i in range(n_samples):
        # Select profile based on weights
        profile = np.random.choice(student_profiles, p=[p['weight'] for p in student_profiles])
        
        # Generate scores based on profile with realistic distributions
        science = np.random.randint(profile['science_range'][0], profile['science_range'][1] + 1)
        commerce = np.random.randint(profile['commerce_range'][0], profile['commerce_range'][1] + 1)
        arts = np.random.randint(profile['arts_range'][0], profile['arts_range'][1] + 1)
        humanities = np.random.randint(profile['humanities_range'][0], profile['humanities_range'][1] + 1)
        vocational = np.random.randint(profile['vocational_range'][0], profile['vocational_range'][1] + 1)
        
        # Add some noise for realism
        science = max(0, min(15, science + np.random.randint(-1, 2)))
        commerce = max(0, min(15, commerce + np.random.randint(-1, 2)))
        arts = max(0, min(15, arts + np.random.randint(-1, 2)))
        humanities = max(0, min(15, humanities + np.random.randint(-1, 2)))
        vocational = max(0, min(15, vocational + np.random.randint(-1, 2)))
        
        scores = {
            'science': science,
            'commerce': commerce,
            'arts': arts,
            'humanities': humanities,
            'vocational': vocational
        }
        
        # Calculate total and percentages
        total = sum(scores.values())
        if total == 0:
            total = 1
        
        percentages = {k: (v / total) * 100 for k, v in scores.items()}
        
        # Determine primary stream with intelligent logic
        sorted_scores = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        primary_stream = sorted_scores[0][0]
        primary_score = sorted_scores[0][1]
        secondary_stream = sorted_scores[1][0]
        secondary_score = sorted_scores[1][1]
        
        # Calculate score gap (important feature)
        score_gap = primary_score - secondary_score
        
        # Calculate consistency (standard deviation of scores)
        score_consistency = np.std(list(scores.values()))
        
        # Calculate focus index (how concentrated scores are)
        focus_index = max(percentages.values()) - np.mean(list(percentages.values()))
        
        # Determine learning style with advanced logic
        variance = np.var(list(percentages.values()))
        if variance > 200 or score_gap >= 5:
            learning_style = 'specialist'
            learning_pace = 'fast' if primary_score >= 12 else 'moderate'
        elif variance > 100 or score_gap >= 3:
            learning_style = 'focused'
            learning_pace = 'moderate'
        else:
            learning_style = 'generalist'
            learning_pace = 'exploratory'
        
        # Determine difficulty with nuanced logic
        if primary_score >= 13:
            difficulty = 'advanced'
            confidence_level = 'high'
        elif primary_score >= 10:
            difficulty = 'intermediate-advanced'
            confidence_level = 'high'
        elif primary_score >= 8:
            difficulty = 'intermediate'
            confidence_level = 'medium'
        elif primary_score >= 5:
            difficulty = 'beginner-intermediate'
            confidence_level = 'medium'
        else:
            difficulty = 'beginner'
            confidence_level = 'low'
        
        # Determine motivation level based on overall performance
        avg_score = np.mean(list(scores.values()))
        if avg_score >= 10:
            motivation = 'high'
        elif avg_score >= 7:
            motivation = 'medium'
        else:
            motivation = 'needs_support'
        
        # Intelligent subject recommendation logic
        stream_subject_map = {
            'science': [0, 1, 2, 3],      # Physics, Chemistry, Math, Biology
            'commerce': [4, 5, 6, 7],     # Accountancy, Economics, Business, Math
            'arts': [8, 9, 10, 11],       # Literature, History, Fine Arts, Music
            'humanities': [12, 13, 14, 15], # Psychology, Sociology, Political, Philosophy
            'vocational': [16, 17, 18, 19]  # Electrical, Plumbing, Carpentry, Computer
        }
        
        recommended_subjects = stream_subject_map[primary_stream].copy()
        
        # Add interdisciplinary subjects based on secondary strength
        if secondary_score >= 8 and score_gap <= 4:
            secondary_subjects = stream_subject_map[secondary_stream]
            # Add 1-2 subjects from secondary stream
            num_secondary = 2 if secondary_score >= 10 else 1
            recommended_subjects.extend(secondary_subjects[:num_secondary])
        
        # Determine career readiness
        if primary_score >= 12 and avg_score >= 8:
            career_readiness = 'high'
        elif primary_score >= 9 and avg_score >= 6:
            career_readiness = 'medium'
        else:
            career_readiness = 'developing'
        
        # Calculate aptitude strength score (0-100)
        aptitude_strength = min(100, int((primary_score / 15) * 100))
        
        data.append({
            # Core features
            'science_score': science,
            'commerce_score': commerce,
            'arts_score': arts,
            'humanities_score': humanities,
            'vocational_score': vocational,
            
            # Derived features (for better predictions)
            'total_score': total,
            'avg_score': round(avg_score, 2),
            'score_gap': score_gap,
            'score_consistency': round(score_consistency, 2),
            'focus_index': round(focus_index, 2),
            'aptitude_strength': aptitude_strength,
            
            # Target variables
            'primary_stream': primary_stream,
            'secondary_stream': secondary_stream if secondary_score >= 7 else 'none',
            'learning_style': learning_style,
            'learning_pace': learning_pace,
            'difficulty': difficulty,
            'confidence_level': confidence_level,
            'motivation': motivation,
            'career_readiness': career_readiness,
            'recommended_subjects': recommended_subjects[:6]  # Max 6 subjects
        })
    
    return pd.DataFrame(data)

# Train advanced model with comprehensive features
def train_model():
    print("=" * 60)
    print("PROFESSIONAL AI LEARNING PATH PREDICTION MODEL")
    print("=" * 60)
    print("\nGenerating comprehensive training dataset...")
    df = generate_training_data(5000)  # 5x more data
    print(f"✅ Generated {len(df)} training samples")
    print(f"📈 Dataset shape: {df.shape}")
    
    # Enhanced features including derived metrics
    feature_columns = [
        'science_score', 'commerce_score', 'arts_score', 'humanities_score', 'vocational_score',
        'total_score', 'avg_score', 'score_gap', 'score_consistency', 'focus_index', 'aptitude_strength'
    ]
    X = df[feature_columns]
    
    print(f"\n🎯 Features used: {len(feature_columns)}")
    print("   - 5 aptitude scores")
    print("   - 6 derived intelligence metrics")
    
    # Target: primary stream (encoded)
    stream_encoding = {
        'science': 0,
        'commerce': 1,
        'arts': 2,
        'humanities': 3,
        'vocational': 4
    }
    y = df['primary_stream'].map(stream_encoding)
    
    # Split data with stratification
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"\n📂 Data split:")
    print(f"   - Training: {len(X_train)} samples")
    print(f"   - Testing: {len(X_test)} samples")
    
    # Scale features
    print("\n⚙️  Scaling features...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train Gradient Boosting model (more powerful than Random Forest)
    print("\n🚀 Training Gradient Boosting Classifier...")
    print("   (More advanced than Random Forest)")
    model = GradientBoostingClassifier(
        n_estimators=200,
        +
        learning_rate=0.1,
        max_depth=5,
        min_samples_split=10,
        min_samples_leaf=5,
        subsample=0.8,
        random_state=42,
        verbose=0
    )
    
    print("   Training in progress...")
    model.fit(X_train_scaled, y_train)
    
    # Evaluate with multiple metrics
    print("\n📊 Model Evaluation:")
    train_score = model.score(X_train_scaled, y_train)
    test_score = model.score(X_test_scaled, y_test)
    
    print(f"   ✅ Training accuracy: {train_score:.2%}")
    print(f"   ✅ Testing accuracy: {test_score:.2%}")
    
    # Cross-validation for robustness
    print("\n🔄 Cross-validation (5-fold)...")
    cv_scores = cross_val_score(model, X_train_scaled, y_train, cv=5)
    print(f"   ✅ CV Mean: {cv_scores.mean():.2%}")
    print(f"   ✅ CV Std: {cv_scores.std():.2%}")
    
    # Feature importance
    print("\n🎯 Top 5 Most Important Features:")
    feature_importance = sorted(
        zip(feature_columns, model.feature_importances_),
        key=lambda x: x[1],
        reverse=True
    )
    for i, (feature, importance) in enumerate(feature_importance[:5], 1):
        print(f"   {i}. {feature}: {importance:.3f}")
    
    # Detailed classification report
    y_pred = model.predict(X_test_scaled)
    print("\n📋 Classification Report:")
    stream_names = ['Science', 'Commerce', 'Arts', 'Humanities', 'Vocational']
    print(classification_report(y_test, y_pred, target_names=stream_names, zero_division=0))
    
    # Save model and preprocessing objects
    print("\n💾 Saving model and artifacts...")
    joblib.dump(model, 'learning_path_model.pkl')
    joblib.dump(scaler, 'scaler.pkl')
    print("   ✅ Model saved: learning_path_model.pkl")
    print("   ✅ Scaler saved: scaler.pkl")
    
    # Save encodings and mappings
    with open('stream_encoding.json', 'w') as f:
        json.dump(stream_encoding, f, indent=2)
    
    # Save feature columns for prediction
    with open('feature_columns.json', 'w') as f:
        json.dump(feature_columns, f, indent=2)
    
    # Save comprehensive subject mapping with topics
    subject_mapping = {
        0: {'id': 'physics', 'name': 'Physics', 'stream': 'science'},
        1: {'id': 'chemistry', 'name': 'Chemistry', 'stream': 'science'},
        2: {'id': 'mathematics', 'name': 'Mathematics', 'stream': 'science'},
        3: {'id': 'biology', 'name': 'Biology', 'stream': 'science'},
        4: {'id': 'accountancy', 'name': 'Accountancy', 'stream': 'commerce'},
        5: {'id': 'economics', 'name': 'Economics', 'stream': 'commerce'},
        6: {'id': 'business-studies', 'name': 'Business Studies', 'stream': 'commerce'},
        7: {'id': 'mathematics', 'name': 'Mathematics', 'stream': 'commerce'},
        8: {'id': 'literature', 'name': 'Literature', 'stream': 'arts'},
        9: {'id': 'history', 'name': 'History', 'stream': 'arts'},
        10: {'id': 'fine-arts', 'name': 'Fine Arts', 'stream': 'arts'},
        11: {'id': 'music', 'name': 'Music', 'stream': 'arts'},
        12: {'id': 'psychology', 'name': 'Psychology', 'stream': 'humanities'},
        13: {'id': 'sociology', 'name': 'Sociology', 'stream': 'humanities'},
        14: {'id': 'political-science', 'name': 'Political Science', 'stream': 'humanities'},
        15: {'id': 'philosophy', 'name': 'Philosophy', 'stream': 'humanities'},
        16: {'id': 'electrical', 'name': 'Electrical Work', 'stream': 'vocational'},
        17: {'id': 'plumbing', 'name': 'Plumbing', 'stream': 'vocational'},
        18: {'id': 'carpentry', 'name': 'Carpentry', 'stream': 'vocational'},
        19: {'id': 'computer-repair', 'name': 'Computer Repair', 'stream': 'vocational'},
    }
    
    with open('subject_mapping.json', 'w') as f:
        json.dump(subject_mapping, f, indent=2)
    
    # Save model metadata
    metadata = {
        'model_type': 'GradientBoostingClassifier',
        'n_samples': len(df),
        'n_features': len(feature_columns),
        'train_accuracy': float(train_score),
        'test_accuracy': float(test_score),
        'cv_mean': float(cv_scores.mean()),
        'cv_std': float(cv_scores.std()),
        'feature_importance': {f: float(imp) for f, imp in feature_importance},
        'streams': list(stream_encoding.keys()),
        'trained_date': pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')
    }
    
    with open('model_metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print("\n" + "=" * 60)
    print("✅ PROFESSIONAL MODEL TRAINING COMPLETE!")
    print("=" * 60)
    print("\n📁 Saved artifacts:")
    print("   ✅ learning_path_model.pkl (Gradient Boosting)")
    print("   ✅ scaler.pkl (Feature scaler)")
    print("   ✅ stream_encoding.json (Stream labels)")
    print("   ✅ subject_mapping.json (Subject database)")
    print("   ✅ feature_columns.json (Feature list)")
    print("   ✅ model_metadata.json (Model info)")
    
    print("\n🎯 Model Performance Summary:")
    print(f"   - Training Accuracy: {train_score:.2%}")
    print(f"   - Testing Accuracy: {test_score:.2%}")
    print(f"   - Cross-Validation: {cv_scores.mean():.2%} (±{cv_scores.std():.2%})")
    print(f"   - Training Samples: {len(df):,}")
    print(f"   - Features Used: {len(feature_columns)}")
    
    print("\n🚀 Ready for production deployment!")
    print("   Run: python app.py")

if __name__ == '__main__':
    train_model()
