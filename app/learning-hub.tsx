import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { learningService } from '../services/learningService';
import { syncPendingResults, getLocalQuizStats } from '../services/quizResultsService';
import gamificationService from '../services/gamificationService';

// Helper functions for subject icons and colors
const getSubjectIcon = (subjectId: string) => {
  const iconMap: Record<string, any> = {
    'physics': 'planet',
    'chemistry': 'flask',
    'mathematics': 'calculator',
    'biology': 'leaf',
    'accountancy': 'calculator',
    'economics': 'trending-up',
    'business-studies': 'briefcase',
    'literature': 'book',
    'history': 'time',
    'psychology': 'people',
    'sociology': 'people-circle',
    'political-science': 'flag',
    'philosophy': 'bulb',
    'electrical': 'flash',
  };
  return iconMap[subjectId] || 'book';
};

const getSubjectColor = (subjectId: string) => {
  const colorMap: Record<string, string> = {
    'physics': '#3b82f6',
    'chemistry': '#10b981',
    'mathematics': '#f59e0b',
    'biology': '#22c55e',
    'accountancy': '#3b82f6',
    'economics': '#10b981',
    'business-studies': '#8b5cf6',
    'literature': '#ec4899',
    'history': '#f97316',
    'psychology': '#3b82f6',
    'sociology': '#10b981',
    'political-science': '#f59e0b',
    'philosophy': '#8b5cf6',
    'electrical': '#3b82f6',
  };
  return colorMap[subjectId] || '#3b82f6';
};

export default function LearningHubScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [userId, setUserId] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());
  const [gamificationData, setGamificationData] = useState<any>(null);

  useEffect(() => {
    initializeLearning();
    
    // Sync pending quiz results in background
    syncPendingResults().then(result => {
      if (result.synced > 0) {
        console.log(`🔄 Auto-synced ${result.synced} quiz results`);
      }
    }).catch(err => {
      console.log('Auto-sync skipped:', err.message);
    });
  }, []);

  // Reload progress when screen comes into focus (after completing a quiz)
  useFocusEffect(
    React.useCallback(() => {
      // Reload progress from AsyncStorage
      reloadProgress();
    }, [])
  );

  const reloadProgress = async () => {
    try {
      const progressStr = await AsyncStorage.getItem('learningProgress');
      if (progressStr) {
        const savedProgress = JSON.parse(progressStr);
        setProgress(savedProgress);
        console.log('✅ Progress reloaded from storage');
      }
    } catch (error) {
      console.error('Error reloading progress:', error);
    }
  };

  const initializeLearning = async () => {
    try {
      setLoading(true);

      // Get user data
      const userStr = await AsyncStorage.getItem('user');
      if (!userStr) {
        Alert.alert('Error', 'Please login first');
        router.replace('/login');
        return;
      }

      const user = JSON.parse(userStr);
      const uid = user._id || user.id;
      setUserId(uid);
      
      // Load gamification data (non-blocking)
      loadGamificationData(uid);

      // Get aptitude result for stream and scores
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      let stream = 'science'; // default
      let scores = null;

      if (resultStr) {
        const result = JSON.parse(resultStr);
        stream = result.topCategory;
        scores = result.scores;
        console.log('✅ Loaded stream from aptitude result:', stream);
        console.log('📊 Aptitude scores:', scores);
        
        // Use ML Engine directly in the app!
        if (scores) {
          try {
            console.log('🤖 Generating ML-powered learning path...');
            console.log('📊 Input scores:', JSON.stringify(scores));
            
            const mlEngine = require('../services/mlEngine').default;
            console.log('✅ ML Engine loaded');
            
            const mlPath = mlEngine.generateLearningPath(scores);
            console.log('✅ ML Path generated:', mlPath);
            
            console.log(`✅ ML Learning Path Generated!`);
            console.log(`🎯 Confidence: ${mlPath.confidence}%`);
            console.log(`📚 ${mlPath.totalSubjects} subjects with ${mlPath.totalTopics} topics`);
            console.log(`⏱️  Estimated: ${mlPath.estimatedTotalHours.toFixed(1)} hours`);
          
          // Convert ML path to progress format
          const mlProgress = {
            userId: user._id,
            stream: mlPath.stream,
            subjects: mlPath.subjects.map((subject: any) => ({
              subjectId: subject.subjectId,
              name: subject.name,
              icon: getSubjectIcon(subject.subjectId),
              color: getSubjectColor(subject.subjectId),
              totalTopics: subject.totalTopics,
              completedTopics: 0,
              overallScore: 0,
              topics: subject.topics.map((topic: any) => ({
                topicId: topic.topicId,
                name: topic.name,
                status: topic.status,
                score: 0,
                attempts: 0,
                timeSpent: 0,
              })),
            })),
            overallProgress: 0,
            strengths: [],
            weaknesses: [],
            studyStreak: 0,
            totalTimeSpent: 0,
            achievements: [],
            mlPrediction: {
              confidence: mlPath.confidence,
              learningStyle: mlPath.learningStyle,
              difficulty: mlPath.difficulty,
            },
          };
          
          setProgress(mlProgress);
          setRecommendations([]);
          setLoading(false);
          
          console.log('✅ ML Progress set successfully!');
          console.log('📱 App now showing ML-generated learning path');
          return;
          } catch (mlError) {
            console.error('❌ ML Engine error:', mlError);
            console.log('⚠️ Falling back to simple path');
          }
        }
      } else {
        console.log('⚠️ No aptitude result found, using default: science');
      }

      console.log('🎓 Generating personalized learning path...');

      // Try to get real data from backend FIRST
      try {
        console.log('📡 Fetching learning progress from backend...');
        const progressData = await Promise.race([
          learningService.getLearningProgress(user._id),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000))
        ]);
        
        console.log('✅ Loaded learning progress from backend database!');
        setProgress((progressData as any).progress);
        setLoading(false);
        
        // Also try to get recommendations
        try {
          const recsData = await Promise.race([
            learningService.getRecommendations(user._id),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 3000))
          ]);
          console.log('✅ Loaded recommendations from backend');
          setRecommendations((recsData as any).recommendations || []);
        } catch (recError) {
          console.log('⚠️ Using fallback recommendations');
          setRecommendations(createFallbackRecommendations(stream));
        }
        
        return; // Exit early if backend works
      } catch (error: any) {
        console.log('⚠️ Backend unavailable, using local data');
      }

      // Fallback if backend unavailable
      const fallbackProgress = createFallbackProgress(user._id, stream);
      const fallbackRecs = createFallbackRecommendations(stream);
      
      console.log(`✅ Learning path generated for ${stream.toUpperCase()}!`);
      console.log(`📚 ${fallbackProgress.subjects.length} subjects created`);
      console.log(`📖 Total topics: ${fallbackProgress.subjects.reduce((sum: number, s: any) => sum + s.totalTopics, 0)}`);
      
      setProgress(fallbackProgress);
      setRecommendations(fallbackRecs);
      setLoading(false);


    } catch (error: any) {
      console.error('❌ Initialize learning error:', error);
      // Don't show alert, just use fallback
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      let stream = 'science';
      if (resultStr) {
        const result = JSON.parse(resultStr);
        stream = result.topCategory;
      }
      const fallbackProgress = createFallbackProgress('local-user', stream);
      setProgress(fallbackProgress);
      setRecommendations(createFallbackRecommendations(stream));
      setLoading(false);
    }
  };

  const loadGamificationData = async (uid: string) => {
    try {
      // Try to load with timeout
      const data = await Promise.race([
        gamificationService.getUserGamification(uid),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 2000))
      ]) as any;
      
      setGamificationData(data);
      
      // Update streak silently
      gamificationService.updateStreak(uid).catch(() => {});
    } catch (error) {
      // Silent fallback - no console logs
      setGamificationData({ totalPoints: 0, level: 1, currentStreak: 0, coins: 0 });
    }
  };

  // Create fallback progress when backend is unavailable
  const createFallbackProgress = (userId: string, stream: string) => {
    const streamSubjects: any = {
      science: [
        { subjectId: 'physics', name: 'Physics', icon: 'planet', color: '#3b82f6', topics: [] },
        { subjectId: 'chemistry', name: 'Chemistry', icon: 'flask', color: '#10b981', topics: [] },
        { subjectId: 'mathematics', name: 'Mathematics', icon: 'calculator', color: '#f59e0b', topics: [] },
        { subjectId: 'biology', name: 'Biology', icon: 'leaf', color: '#22c55e', topics: [] },
      ],
      commerce: [
        { subjectId: 'accountancy', name: 'Accountancy', icon: 'calculator', color: '#3b82f6', topics: [] },
        { subjectId: 'business', name: 'Business Studies', icon: 'briefcase', color: '#10b981', topics: [] },
        { subjectId: 'economics', name: 'Economics', icon: 'trending-up', color: '#f59e0b', topics: [] },
        { subjectId: 'mathematics', name: 'Mathematics', icon: 'calculator', color: '#8b5cf6', topics: [] },
      ],
      arts: [
        { subjectId: 'literature', name: 'Literature', icon: 'book', color: '#3b82f6', topics: [] },
        { subjectId: 'history', name: 'History', icon: 'time', color: '#10b981', topics: [] },
        { subjectId: 'geography', name: 'Geography', icon: 'globe', color: '#f59e0b', topics: [] },
        { subjectId: 'art', name: 'Fine Arts', icon: 'color-palette', color: '#ec4899', topics: [] },
      ],
      humanities: [
        { subjectId: 'psychology', name: 'Psychology', icon: 'people', color: '#3b82f6', topics: [] },
        { subjectId: 'sociology', name: 'Sociology', icon: 'people-circle', color: '#10b981', topics: [] },
        { subjectId: 'political', name: 'Political Science', icon: 'flag', color: '#f59e0b', topics: [] },
        { subjectId: 'philosophy', name: 'Philosophy', icon: 'bulb', color: '#8b5cf6', topics: [] },
      ],
      vocational: [
        { subjectId: 'electrical', name: 'Electrical', icon: 'flash', color: '#3b82f6', topics: [] },
        { subjectId: 'mechanical', name: 'Mechanical', icon: 'construct', color: '#10b981', topics: [] },
        { subjectId: 'computer', name: 'Computer Skills', icon: 'laptop', color: '#f59e0b', topics: [] },
        { subjectId: 'hospitality', name: 'Hospitality', icon: 'restaurant', color: '#ec4899', topics: [] },
      ],
    };

    const subjects = streamSubjects[stream] || streamSubjects.science;
    console.log(`📚 Creating ${stream.toUpperCase()} learning path with subjects:`, subjects.map((s: any) => s.name).join(', '));
    
    // Add sample topics to each subject
    const subjectsWithTopics = subjects.map((subject: any) => ({
      ...subject,
      topics: [
        { topicId: `${subject.subjectId}-1`, name: 'Introduction', status: 'in-progress', score: 0, timeSpent: 0, attempts: 0 },
        { topicId: `${subject.subjectId}-2`, name: 'Fundamentals', status: 'locked', score: 0, timeSpent: 0, attempts: 0 },
        { topicId: `${subject.subjectId}-3`, name: 'Advanced Concepts', status: 'locked', score: 0, timeSpent: 0, attempts: 0 },
      ],
      totalTopics: 3,
      completedTopics: 0,
      overallScore: 0,
    }));

    return {
      userId,
      stream,
      subjects: subjectsWithTopics,
      overallProgress: 0,
      strengths: [],
      weaknesses: [],
      studyStreak: 0,
      totalTimeSpent: 0,
      achievements: [],
    };
  };

  // Create fallback recommendations
  const createFallbackRecommendations = (stream: string) => {
    const recommendations: any = {
      science: [
        { subjectId: 'physics', subjectName: 'Physics', topicId: 'physics-1', topicName: 'Mechanics Fundamentals', reason: 'Start with the basics', priority: 'high' },
        { subjectId: 'chemistry', subjectName: 'Chemistry', topicId: 'chemistry-1', topicName: 'Atomic Structure', reason: 'Build strong foundation', priority: 'high' },
      ],
      commerce: [
        { subjectId: 'accountancy', subjectName: 'Accountancy', topicId: 'accountancy-1', topicName: 'Introduction to Accounting', reason: 'Start with the basics', priority: 'high' },
        { subjectId: 'business', subjectName: 'Business Studies', topicId: 'business-1', topicName: 'Business Fundamentals', reason: 'Build strong foundation', priority: 'high' },
      ],
      arts: [
        { subjectId: 'literature', subjectName: 'Literature', topicId: 'literature-1', topicName: 'Introduction to Poetry', reason: 'Start with the basics', priority: 'high' },
        { subjectId: 'history', subjectName: 'History', topicId: 'history-1', topicName: 'Ancient Civilizations', reason: 'Build strong foundation', priority: 'high' },
      ],
      humanities: [
        { subjectId: 'psychology', subjectName: 'Psychology', topicId: 'psychology-1', topicName: 'Introduction to Psychology', reason: 'Start with the basics', priority: 'high' },
        { subjectId: 'sociology', subjectName: 'Sociology', topicId: 'sociology-1', topicName: 'Social Structures', reason: 'Build strong foundation', priority: 'high' },
      ],
      vocational: [
        { subjectId: 'electrical', subjectName: 'Electrical', topicId: 'electrical-1', topicName: 'Electrical Fundamentals', reason: 'Start with the basics', priority: 'high' },
        { subjectId: 'mechanical', subjectName: 'Mechanical', topicId: 'mechanical-1', topicName: 'Mechanical Basics', reason: 'Build strong foundation', priority: 'high' },
      ],
    };

    return recommendations[stream] || recommendations.science;
  };

  const getStreamInfo = () => {
    const streamData: any = {
      science: {
        name: 'Science',
        icon: 'flask',
        color: '#3b82f6',
        bgColor: '#dbeafe',
      },
      commerce: {
        name: 'Commerce',
        icon: 'briefcase',
        color: '#10b981',
        bgColor: '#d1fae5',
      },
      arts: {
        name: 'Arts',
        icon: 'color-palette',
        color: '#f97316',
        bgColor: '#ffedd5',
      },
      humanities: {
        name: 'Humanities',
        icon: 'people',
        color: '#8b5cf6',
        bgColor: '#ede9fe',
      },
      vocational: {
        name: 'Vocational',
        icon: 'construct',
        color: '#06b6d4',
        bgColor: '#cffafe',
      },
    };

    return streamData[progress?.stream] || streamData.science;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1392ec" />
        <Text style={styles.loadingText}>Loading your learning path...</Text>
      </View>
    );
  }

  if (!progress) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={64} color="#ef4444" />
        <Text style={styles.errorText}>Failed to load learning data</Text>
        <TouchableOpacity style={styles.retryButton} onPress={initializeLearning}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const streamInfo = getStreamInfo();

  return (
    <View style={styles.container}>
      {/* Modern Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Learning Hub</Text>
          <Text style={styles.headerSubtitle}>Your Personalized Path</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Gamification Stats Bar */}
        {gamificationData && (
          <TouchableOpacity 
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#ffffff',
              marginHorizontal: 16,
              marginTop: 16,
              marginBottom: 8,
              padding: 14,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: '#e2e8f0',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.06,
              shadowRadius: 8,
              elevation: 3,
            }}
            onPress={() => router.push('/gamification-stats')}
            activeOpacity={0.8}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Ionicons name="star" size={16} color="#f59e0b" />
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a' }}>{gamificationData.totalPoints}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Ionicons name="trophy" size={16} color="#1392ec" />
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a' }}>Lv {gamificationData.level}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Ionicons name="flame" size={16} color="#ef4444" />
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a' }}>{gamificationData.currentStreak}d</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Ionicons name="diamond" size={16} color="#1392ec" />
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a' }}>{gamificationData.coins}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
          </TouchableOpacity>
        )}
        
        {/* Stream Badge - Modern Design */}
        <View style={[styles.streamBadge, { backgroundColor: streamInfo.bgColor, borderColor: streamInfo.color }]}>
          <View style={[styles.streamIconContainer, { backgroundColor: streamInfo.color }]}>
            <Ionicons name={streamInfo.icon} size={20} color="#ffffff" />
          </View>
          <Text style={[styles.streamText, { color: streamInfo.color }]}>
            {streamInfo.name} Stream
          </Text>
          <View style={[styles.streamDot, { backgroundColor: streamInfo.color }]} />
        </View>

        {/* Progress Overview - Enhanced Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.progressTitle}>Your Progress</Text>
              <Text style={styles.progressSubtitle}>Keep learning every day!</Text>
            </View>
            <View style={styles.progressPercentageContainer}>
              <Text style={styles.progressPercentage}>{progress.overallProgress}%</Text>
            </View>
          </View>
          <View style={styles.progressBarContainer}>
            <View
              style={[styles.progressBarFill, { width: `${progress.overallProgress}%` }]}
            />
          </View>
          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <View style={styles.statIconContainer}>
                <Ionicons name="time" size={18} color="#1392ec" />
              </View>
              <View>
                <Text style={styles.statValue}>{progress.totalTimeSpent}</Text>
                <Text style={styles.statLabel}>Minutes</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: '#fef3c7' }]}>
                <Ionicons name="flame" size={18} color="#f59e0b" />
              </View>
              <View>
                <Text style={styles.statValue}>{progress.studyStreak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recommendations - Modern Cards */}
        {recommendations.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="star" size={20} color="#f59e0b" />
              <Text style={styles.sectionTitle}>Recommended for You</Text>
            </View>
            {recommendations.map((rec, index) => (
              <TouchableOpacity
                key={index}
                style={styles.recommendationCard}
                onPress={() => {
                  // Navigate to topic content if topicId exists
                  if (rec.topicId) {
                    router.push({
                      pathname: '/topic-content',
                      params: { topicId: rec.topicId }
                    });
                  } else {
                    Alert.alert(
                      '💡 ' + rec.topicName,
                      `Subject: ${rec.subjectName}\n\n${rec.reason}`,
                      [{ text: 'OK' }]
                    );
                  }
                }}
              >
                <View style={styles.recIconContainer}>
                  <Ionicons name="bulb" size={22} color="#f59e0b" />
                </View>
                <View style={styles.recContent}>
                  <Text style={styles.recTitle}>{rec.topicName}</Text>
                  <Text style={styles.recSubject}>{rec.subjectName}</Text>
                  <Text style={styles.recReason} numberOfLines={2}>{rec.reason}</Text>
                </View>
                <View style={styles.recArrow}>
                  <Ionicons name="arrow-forward" size={20} color="#1392ec" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Subjects - Modern Design */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="book" size={20} color="#1392ec" />
            <Text style={styles.sectionTitle}>Your Subjects</Text>
          </View>
          {progress.subjects.map((subject: any, index: number) => {
            const isExpanded = expandedSubjects.has(subject.subjectId);
            const completionPercentage = subject.totalTopics > 0
              ? (subject.completedTopics / subject.totalTopics) * 100
              : 0;
            
            return (
              <View key={index} style={styles.subjectContainer}>
                <TouchableOpacity
                  style={[styles.subjectCard, isExpanded && styles.subjectCardExpanded]}
                  onPress={() => {
                    const newExpanded = new Set(expandedSubjects);
                    if (isExpanded) {
                      newExpanded.delete(subject.subjectId);
                    } else {
                      newExpanded.add(subject.subjectId);
                    }
                    setExpandedSubjects(newExpanded);
                  }}
                >
                  <View style={[styles.subjectIconContainer, { backgroundColor: `${subject.color}15` }]}>
                    <Ionicons name={subject.icon} size={32} color={subject.color} />
                  </View>
                  <View style={styles.subjectContent}>
                    <View style={styles.subjectHeader}>
                      <Text style={styles.subjectName}>{subject.name}</Text>
                      <Text style={styles.subjectPercentage}>{Math.round(completionPercentage)}%</Text>
                    </View>
                    <View style={styles.subjectProgressContainer}>
                      <View style={styles.subjectProgressBar}>
                        <View
                          style={[
                            styles.subjectProgressFill,
                            {
                              width: `${completionPercentage}%`,
                              backgroundColor: subject.color,
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.subjectProgressText}>
                        {subject.completedTopics}/{subject.totalTopics} topics
                      </Text>
                    </View>
                  </View>
                  <View style={styles.expandIcon}>
                    <Ionicons 
                      name={isExpanded ? "chevron-up" : "chevron-down"} 
                      size={22} 
                      color="#64748b" 
                    />
                  </View>
                </TouchableOpacity>

                {/* Expanded Topics List */}
                {isExpanded && subject.topics && subject.topics.length > 0 && (
                  <View style={styles.topicsContainer}>
                    {subject.topics.map((topic: any, topicIndex: number) => (
                      <TouchableOpacity
                        key={topicIndex}
                        style={styles.topicCard}
                        onPress={() => {
                          if (topic.status === 'locked') {
                            Alert.alert(
                              'Topic Locked 🔒',
                              'Complete previous topics to unlock this one'
                            );
                          } else {
                            // Navigate to topic content screen
                            router.push({
                              pathname: '/topic-content',
                              params: { topicId: topic.topicId }
                            });
                          }
                        }}
                      >
                        <View style={styles.topicLeft}>
                          <View
                            style={[
                              styles.topicStatusIcon,
                              {
                                backgroundColor:
                                  topic.status === 'completed'
                                    ? '#10b98120'
                                    : topic.status === 'in-progress'
                                    ? '#f59e0b20'
                                    : '#94a3b820',
                              },
                            ]}
                          >
                            <Ionicons
                              name={
                                topic.status === 'completed'
                                  ? 'checkmark-circle'
                                  : topic.status === 'in-progress'
                                  ? 'play-circle'
                                  : 'lock-closed'
                              }
                              size={20}
                              color={
                                topic.status === 'completed'
                                  ? '#10b981'
                                  : topic.status === 'in-progress'
                                  ? '#f59e0b'
                                  : '#94a3b8'
                              }
                            />
                          </View>
                          <View style={styles.topicInfo}>
                            <Text
                              style={[
                                styles.topicName,
                                topic.status === 'locked' && styles.topicNameLocked,
                              ]}
                            >
                              {topic.name}
                            </Text>
                            {topic.score > 0 && (
                              <Text style={styles.topicScore}>Score: {topic.score}%</Text>
                            )}
                          </View>
                        </View>
                        {topic.status !== 'locked' && (
                          <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {/* Achievements */}
        {progress.achievements && progress.achievements.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Achievements</Text>
            <View style={styles.achievementsGrid}>
              {progress.achievements.slice(0, 4).map((achievement: any, index: number) => (
                <View key={index} style={styles.achievementCard}>
                  <Ionicons name={achievement.icon} size={32} color="#f59e0b" />
                  <Text style={styles.achievementName}>{achievement.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7f8',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748b',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#f6f7f8',
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#1392ec',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
    marginTop: 2,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  streamIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streamDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: 8,
  },
  streamBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 8,
    marginBottom: 16,
    borderWidth: 2,
  },
  streamText: {
    fontSize: 16,
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1392ec',
  },
  progressSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  progressPercentageContainer: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1392ec',
    borderRadius: 4,
  },
  progressStats: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e2e8f0',
  },
  statText: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  recommendationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  recIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fef3c7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recContent: {
    flex: 1,
  },
  recTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 2,
  },
  recSubject: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  recReason: {
    fontSize: 12,
    color: '#94a3b8',
  },
  subjectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  subjectCardExpanded: {
    borderColor: '#1392ec',
    backgroundColor: '#eff6ff',
  },
  subjectIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  subjectIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subjectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  subjectPercentage: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1392ec',
  },
  subjectProgressContainer: {
    gap: 8,
  },
  expandIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subjectContent: {
    flex: 1,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 8,
  },
  subjectProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subjectProgressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  subjectProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  subjectProgressText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 8,
    textAlign: 'center',
  },
  subjectContainer: {
    marginBottom: 12,
  },
  topicsContainer: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    gap: 8,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  topicLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  topicStatusIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  topicInfo: {
    flex: 1,
  },
  topicName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 2,
  },
  topicNameLocked: {
    color: '#94a3b8',
  },
  topicScore: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '500',
  },
});

// Gamification Bar Styles
const gamificationStyles = StyleSheet.create({
  gamificationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  gamificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  gamificationValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: 0.2,
  },
});

// Merge styles
Object.assign(styles, gamificationStyles);
