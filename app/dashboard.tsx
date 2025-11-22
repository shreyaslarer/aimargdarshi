import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from '../hooks/useTranslation';
import LanguageSelector from '../components/LanguageSelector';
import DraggableChatbot from '../components/DraggableChatbot';
import { i18n } from '../services/i18n';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const [userName, setUserName] = useState('Student');
  const [currentClass, setCurrentClass] = useState('Class 10');
  const [lessonsCompleted, setLessonsCompleted] = useState(0);
  const [averageScore, setAverageScore] = useState(0);
  const [streakDays, setStreakDays] = useState(0);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    i18n.init(); // Initialize language
    loadUserData();
    startAnimations();
    startFloatingAnimation();
    updateLastActive();
    
    // Start auto-scroll and cleanup on unmount
    const cleanup = startAutoScroll();
    return cleanup;
  }, []);

  const startAutoScroll = () => {
    let scrollPosition = 0;
    const cardWidth = 196; // 180 + 16 margin
    const halfLength = 10; // Half of total courses (we duplicated them)
    const maxScroll = cardWidth * halfLength;
    
    const autoScrollInterval = setInterval(() => {
      scrollPosition += 0.5; // Slower, smoother scroll
      
      // Reset to beginning when we reach halfway point
      if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
        scrollViewRef.current?.scrollTo({ x: 0, animated: false });
      } else {
        scrollViewRef.current?.scrollTo({ x: scrollPosition, animated: false });
      }
    }, 20);

    // Cleanup function
    return () => {
      if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
      }
    };
  };

  const updateLastActive = async () => {
    try {
      const today = new Date().toISOString();
      await AsyncStorage.setItem('lastActiveDate', today);
    } catch (error) {
      console.error('Error updating last active:', error);
    }
  };

  const startAnimations = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const startFloatingAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const loadUserData = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        setUserName(user.fullName || 'Student');
        setCurrentClass(user.currentClass || 'Class 10');
      }

      // Load dynamic progress data
      const completedLessons = await AsyncStorage.getItem('completedLessons');
      const quizResults = await AsyncStorage.getItem('quizResults');
      const lastActive = await AsyncStorage.getItem('lastActiveDate');

      if (completedLessons) {
        const lessons = JSON.parse(completedLessons);
        setLessonsCompleted(lessons.length || 0);
      }

      if (quizResults) {
        const results = JSON.parse(quizResults);
        if (results.length > 0) {
          const totalScore = results.reduce((sum: number, r: any) => sum + (r.score || 0), 0);
          setAverageScore(Math.round(totalScore / results.length));
        }
      }

      // Calculate streak
      if (lastActive) {
        const lastDate = new Date(lastActive);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setStreakDays(diffDays <= 1 ? diffDays : 0);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const getAllCourses = () => {
    const allCourses = [
      { title: 'Science Stream', subtitle: 'PCM/PCB Options', icon: 'flask' },
      { title: 'Commerce', subtitle: 'Business & Accounts', icon: 'calculator' },
      { title: 'Arts', subtitle: 'Creative Fields', icon: 'color-palette' },
      { title: 'Engineering', subtitle: 'JEE/CET Guidance', icon: 'construct' },
      { title: 'Medical', subtitle: 'NEET Preparation', icon: 'medical' },
      { title: 'Law', subtitle: 'Legal Studies', icon: 'briefcase' },
      { title: 'Design', subtitle: 'Creative Design', icon: 'brush' },
      { title: 'Management', subtitle: 'Business Management', icon: 'business' },
      { title: 'Technology', subtitle: 'IT & Software', icon: 'code-slash' },
      { title: 'Data Science', subtitle: 'Analytics & AI', icon: 'analytics' },
    ];
    // Duplicate for infinite scroll effect
    return [...allCourses, ...allCourses];
  };

  const quickActions = [
    { title: t('quickActions.colleges'), icon: 'school', color: '#1392ec', route: '/colleges' },
    { title: t('quickActions.scholarships'), icon: 'trophy', color: '#10b981', route: '/scholarships' },
    { title: t('quickActions.careerGuide'), icon: 'map', color: '#1392ec', route: '/career-guide' },
    { title: t('quickActions.resources'), icon: 'library', color: '#10b981', route: '/resources' },
    { title: 'Rewards & Stats', icon: 'medal', color: '#f59e0b', route: '/gamification-stats' },
    { title: 'AI Assistant', icon: 'chatbubble-ellipses', color: '#8b5cf6', route: '/chatbot' },
  ];

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('isLoggedIn');
          router.replace('/login');
        },
      },
    ]);
  };

  const courses = getAllCourses();

  return (
    <View style={styles.container}>
      {/* Floating Circles Background */}
      <Animated.View style={[styles.floatingCircle, styles.circle1, { transform: [{ translateY: floatAnim }] }]} />
      <Animated.View style={[styles.floatingCircle, styles.circle2, { transform: [{ translateY: floatAnim }] }]} />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <TouchableOpacity 
          style={styles.logoContainer}
          onPress={() => router.push('/profile')}
        >
          <Ionicons name="person" size={28} color="#1392ec" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Animated.Text style={[styles.greeting, { opacity: fadeAnim }]}>
            {t('dashboard.hello')}, <Text style={styles.userName}>{userName}</Text> 👋
          </Animated.Text>
          <Animated.Text style={[styles.subGreeting, { opacity: fadeAnim }]}>
            {t('dashboard.readyToExplore')}
          </Animated.Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => setShowLanguageSelector(true)}
          >
            <Ionicons name="language" size={24} color="#1392ec" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/notifications')}
          >
            <Ionicons name="notifications-outline" size={24} color="#1392ec" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Language Selector Modal */}
      <LanguageSelector 
        visible={showLanguageSelector}
        onClose={() => setShowLanguageSelector(false)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Action Cards */}
        <Animated.View style={[styles.mainCardsContainer, { 
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }]
        }]}>
          {/* Aptitude Test Card */}
          <TouchableOpacity
            style={[styles.mainCard, { backgroundColor: '#1392ec' }]}
            activeOpacity={0.8}
            onPress={() => router.push('/aptitude-test')}
          >
            <View style={styles.mainCardContent}>
              <View style={styles.mainCardIcon}>
                <Ionicons name="clipboard" size={32} color="#ffffff" />
              </View>
              <View style={styles.mainCardText}>
                <Text style={styles.mainCardTitle}>{t('dashboard.aptitudeTest')}</Text>
                <Text style={styles.mainCardSubtitle}>{t('dashboard.discoverStrengths')}</Text>
              </View>
              <View style={styles.mainCardArrow}>
                <Ionicons name="arrow-forward" size={24} color="#ffffff" />
              </View>
            </View>
          </TouchableOpacity>

          {/* Learning Hub Card */}
          <TouchableOpacity
            style={[styles.mainCard, { backgroundColor: '#10b981' }]}
            activeOpacity={0.8}
            onPress={() => router.push('/learning-hub')}
          >
            <View style={styles.mainCardContent}>
              <View style={styles.mainCardIcon}>
                <Ionicons name="book" size={32} color="#ffffff" />
              </View>
              <View style={styles.mainCardText}>
                <Text style={styles.mainCardTitle}>{t('dashboard.learningHub')}</Text>
                <Text style={styles.mainCardSubtitle}>{t('dashboard.personalizedLessons')}</Text>
              </View>
              <View style={styles.mainCardArrow}>
                <Ionicons name="arrow-forward" size={24} color="#ffffff" />
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>{t('dashboard.quickActions')}</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickActionCard}
                activeOpacity={0.7}
                onPress={() => action.route && router.push(action.route as any)}
              >
                <View style={[styles.quickActionGradient, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon as any} size={28} color="#ffffff" />
                </View>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Recommended Courses */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('dashboard.recommendedForYou')}</Text>
            <TouchableOpacity onPress={() => router.push('/courses')}>
              <Text style={styles.seeAllText}>{t('dashboard.seeAll')}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.coursesScroll}
            scrollEventThrottle={16}
          >
            {courses.map((course, index) => (
              <TouchableOpacity 
                key={`course-${index}`} 
                style={[styles.courseCard, { backgroundColor: index % 2 === 0 ? '#1392ec' : '#10b981' }]} 
                activeOpacity={0.8}
              >
                <View style={styles.courseCardIcon}>
                  <Ionicons name={course.icon as any} size={32} color="#ffffff" />
                </View>
                <Text style={styles.courseCardTitle}>{course.title}</Text>
                <Text style={styles.courseCardSubtitle}>{course.subtitle}</Text>
                <View style={styles.courseCardArrow}>
                  <Ionicons name="arrow-forward" size={20} color="#ffffff" />
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Stats Card */}
        <Animated.View style={[styles.statsCard, { opacity: fadeAnim }]}>
          <Text style={styles.statsTitle}>{t('dashboard.yourProgress')}</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{lessonsCompleted}</Text>
              <Text style={styles.statLabel}>{t('dashboard.lessons')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{averageScore}%</Text>
              <Text style={styles.statLabel}>{t('dashboard.average')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{streakDays}</Text>
              <Text style={styles.statLabel}>{t('dashboard.streak')}</Text>
            </View>
          </View>
        </Animated.View>

        <View style={styles.bottomPadding} />
      </ScrollView>
      
      {/* Draggable Chatbot Button */}
      <DraggableChatbot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  floatingCircle: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: 'rgba(19, 146, 236, 0.03)',
  },
  circle1: {
    width: 300,
    height: 300,
    top: -100,
    right: -100,
  },
  circle2: {
    width: 200,
    height: 200,
    bottom: 100,
    left: -50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0f2fe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
    marginLeft: 8,
  },
  greeting: {
    fontSize: 20,
    color: '#1e293b',
    fontWeight: '600',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1392ec',
  },
  subGreeting: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  mainCardsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  mainCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    padding: 20,
  },
  mainCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mainCardIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainCardText: {
    flex: 1,
    marginLeft: 16,
  },
  mainCardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  mainCardSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  mainCardArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  seeAllText: {
    fontSize: 14,
    color: '#1392ec',
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: (width - 52) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  quickActionGradient: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
  },
  coursesScroll: {
    paddingRight: 20,
  },
  courseCard: {
    width: 180,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
    padding: 20,
    height: 200,
    justifyContent: 'space-between',
  },
  courseCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  courseCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  courseCardSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  courseCardArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1392ec',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#64748b',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e2e8f0',
  },
  bottomPadding: {
    height: 20,
  },
});
