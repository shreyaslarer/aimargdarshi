import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const streamInfo = {
  science: {
    name: 'Science',
    icon: 'flask',
    color: '#3b82f6',
    bgColor: '#dbeafe',
    description: 'Your analytical and problem-solving skills are a great fit for scientific exploration.',
    topCareer: 'Engineering / Medical',
    bestStream: 'PCM or PCB',
  },
  commerce: {
    name: 'Commerce',
    icon: 'briefcase',
    color: '#10b981',
    bgColor: '#d1fae5',
    description: 'Strong leadership and analytical abilities are key to success in the world of business.',
    topCareer: 'CA / Business Management',
    bestStream: 'Commerce with Maths',
  },
  arts: {
    name: 'Arts',
    icon: 'color-palette',
    color: '#f97316',
    bgColor: '#ffedd5',
    description: 'Your creative flair and communication skills open up a diverse range of opportunities.',
    topCareer: 'Design / Media',
    bestStream: 'Arts with Computer Science',
  },
  humanities: {
    name: 'Humanities',
    icon: 'people',
    color: '#8b5cf6',
    bgColor: '#ede9fe',
    description: 'Your empathy and social awareness make you perfect for people-oriented careers.',
    topCareer: 'Teaching / Civil Services',
    bestStream: 'Arts with Psychology',
  },
  vocational: {
    name: 'Vocational',
    icon: 'construct',
    color: '#06b6d4',
    bgColor: '#cffafe',
    description: 'Your hands-on approach and practical skills are ideal for skill-based careers.',
    topCareer: 'Hotel Management / ITI',
    bestStream: 'Diploma / Vocational Courses',
  },
};

const strengthIcons = {
  science: [
    { icon: 'analytics', label: 'Analytical' },
    { icon: 'lightbulb', label: 'Problem Solving' },
  ],
  commerce: [
    { icon: 'trending-up', label: 'Business Minded' },
    { icon: 'people', label: 'Leadership' },
  ],
  arts: [
    { icon: 'brush', label: 'Creative' },
    { icon: 'color-palette', label: 'Artistic' },
  ],
  humanities: [
    { icon: 'heart', label: 'Empathetic' },
    { icon: 'people-circle', label: 'Social' },
  ],
  vocational: [
    { icon: 'build', label: 'Hands-on' },
    { icon: 'construct', label: 'Practical' },
  ],
};

export default function AptitudeResultsScreen() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [userName, setUserName] = useState('Student');

  useEffect(() => {
    loadResults();
    loadUserName();
  }, []);

  const loadUserName = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        setUserName(user.fullName?.split(' ')[0] || 'Student');
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const loadResults = async () => {
    try {
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      if (resultStr) {
        setResult(JSON.parse(resultStr));
      }
    } catch (error) {
      console.error('Error loading results:', error);
    }
  };

  if (!result) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const scores = result.scores;
  const total = 15;

  // Calculate percentages and sort
  const sortedStreams = Object.entries(scores)
    .map(([key, value]) => ({
      key,
      score: value as number,
      percentage: Math.round(((value as number) / total) * 100),
    }))
    .sort((a, b) => b.score - a.score);

  const topStream = sortedStreams[0];
  const topStreamInfo = streamInfo[topStream.key as keyof typeof streamInfo];
  const strengths = strengthIcons[topStream.key as keyof typeof strengthIcons];

  // Get relevant career options based on their top category
  const getOtherCareers = (category: string) => {
    const careerOptions = {
      science: [
        { name: 'Data Science', icon: 'analytics', color: '#3b82f6' },
        { name: 'Biotechnology', icon: 'flask', color: '#10b981' },
        { name: 'Robotics', icon: 'hardware-chip', color: '#8b5cf6' },
        { name: 'Research', icon: 'search', color: '#06b6d4' },
        { name: 'Pharmacy', icon: 'medical', color: '#ef4444' },
        { name: 'Architecture', icon: 'business', color: '#f59e0b' },
      ],
      commerce: [
        { name: 'Stock Market', icon: 'trending-up', color: '#10b981' },
        { name: 'Digital Marketing', icon: 'megaphone', color: '#ec4899' },
        { name: 'Banking', icon: 'card', color: '#3b82f6' },
        { name: 'Entrepreneurship', icon: 'bulb', color: '#f59e0b' },
        { name: 'Event Management', icon: 'calendar', color: '#8b5cf6' },
        { name: 'Retail Management', icon: 'storefront', color: '#06b6d4' },
      ],
      arts: [
        { name: 'Photography', icon: 'camera', color: '#ec4899' },
        { name: 'Fashion Design', icon: 'shirt', color: '#8b5cf6' },
        { name: 'Animation', icon: 'game-controller', color: '#10b981' },
        { name: 'Film Making', icon: 'videocam', color: '#ef4444' },
        { name: 'Graphic Design', icon: 'color-palette', color: '#f59e0b' },
        { name: 'Interior Design', icon: 'home', color: '#06b6d4' },
      ],
      humanities: [
        { name: 'Psychology', icon: 'happy', color: '#8b5cf6' },
        { name: 'Law', icon: 'gavel', color: '#3b82f6' },
        { name: 'Journalism', icon: 'newspaper', color: '#ef4444' },
        { name: 'Social Work', icon: 'heart', color: '#ec4899' },
        { name: 'Public Relations', icon: 'people', color: '#10b981' },
        { name: 'Teaching', icon: 'school', color: '#f59e0b' },
      ],
      vocational: [
        { name: 'Hotel Management', icon: 'restaurant', color: '#f59e0b' },
        { name: 'Culinary Arts', icon: 'restaurant', color: '#ef4444' },
        { name: 'Aviation', icon: 'airplane', color: '#06b6d4' },
        { name: 'Beauty & Spa', icon: 'cut', color: '#ec4899' },
        { name: 'Automobile', icon: 'car', color: '#3b82f6' },
        { name: 'Travel & Tourism', icon: 'earth', color: '#10b981' },
      ],
    };
    return careerOptions[category as keyof typeof careerOptions] || careerOptions.science;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Aptitude Test Results</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Congratulations Card */}
        <View style={styles.congratsCard}>
          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />
          <View style={styles.congratsContent}>
            <Text style={styles.congratsTitle}>Congratulations, {userName}!</Text>
            <Text style={styles.congratsSubtitle}>
              Here's what we discovered about your strengths.
            </Text>
          </View>
        </View>

        {/* Key Strengths */}
        <Text style={styles.sectionTitle}>Your Key Strengths</Text>
        <View style={styles.strengthsContainer}>
          {strengths.map((strength, index) => (
            <View key={index} style={styles.strengthChip}>
              <Ionicons name={strength.icon as any} size={18} color={topStreamInfo.color} />
              <Text style={[styles.strengthText, { color: topStreamInfo.color }]}>
                {strength.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Best Fit Stream - Only ONE */}
        <Text style={styles.sectionTitle}>Your Best Fit Stream</Text>
        <View style={styles.streamCard}>
          <View style={styles.streamHeader}>
            <View style={styles.streamLeft}>
              <View style={[styles.streamIconContainer, { backgroundColor: topStreamInfo.bgColor }]}>
                <Ionicons name={topStreamInfo.icon as any} size={24} color={topStreamInfo.color} />
              </View>
              <Text style={styles.streamName}>{topStreamInfo.name}</Text>
            </View>
            <Text style={[styles.streamPercentage, { color: topStreamInfo.color }]}>
              {topStream.percentage}% Match
            </Text>
          </View>
          <Text style={styles.streamDescription}>{topStreamInfo.description}</Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${topStream.percentage}%`, backgroundColor: topStreamInfo.color },
              ]}
            />
          </View>
          
          <View style={styles.bestFitContainer}>
            <View style={styles.bestFitBadge}>
              <Ionicons name="star" size={16} color="#f59e0b" />
              <Text style={styles.bestFitText}>Recommended For You</Text>
            </View>
            <Text style={styles.careerText}>→ Career: {topStreamInfo.topCareer}</Text>
            <Text style={styles.streamText}>→ Stream: {topStreamInfo.bestStream}</Text>
          </View>
        </View>

        {/* Other Career Options - Based on their category */}
        <Text style={styles.sectionTitle}>Other Career Paths to Explore</Text>
        <View style={styles.otherCareersContainer}>
          {getOtherCareers(topStream.key).map((career, index) => (
            <View key={index} style={styles.careerChip}>
              <Ionicons name={career.icon as any} size={20} color={career.color} />
              <Text style={styles.careerChipText}>{career.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* CTA Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.ctaButton, { backgroundColor: topStreamInfo.color }]}
          onPress={() => router.push('/colleges')}
        >
          <Ionicons name="school" size={20} color="#ffffff" />
          <Text style={styles.ctaButtonText}>Find Colleges</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.learningButton}
          onPress={() => {
            console.log('🎯 Start Learning button pressed');
            console.log('📊 Aptitude scores:', scores);
            
            // Navigate to learning hub immediately
            // The learning hub will generate the path on load
            router.push('/learning-hub');
          }}
        >
          <Ionicons name="book" size={20} color="#10b981" />
          <Text style={styles.learningButtonText}>Start Learning</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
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
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  congratsCard: {
    position: 'relative',
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    overflow: 'hidden',
  },
  decorCircle1: {
    position: 'absolute',
    top: -48,
    right: -48,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#1392ec20',
  },
  decorCircle2: {
    position: 'absolute',
    bottom: -64,
    left: -32,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#1392ec20',
  },
  congratsContent: {
    zIndex: 1,
  },
  congratsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  congratsSubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 16,
    marginTop: 8,
  },
  strengthsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  strengthChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1392ec20',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  strengthText: {
    fontSize: 14,
    fontWeight: '500',
  },
  streamsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  streamCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  streamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  streamLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  streamIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  streamName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
  streamPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  streamDescription: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
    lineHeight: 20,
  },
  progressBar: {
    height: 10,
    backgroundColor: '#e2e8f0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  bestFitContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  bestFitBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  bestFitText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#f59e0b',
  },
  careerText: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '500',
    marginBottom: 4,
  },
  streamText: {
    fontSize: 14,
    color: '#64748b',
  },
  otherCareersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  careerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  careerChipText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  ctaButton: {
    flexDirection: 'row',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  learningButton: {
    flexDirection: 'row',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#10b981',
  },
  learningButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10b981',
  },
});
