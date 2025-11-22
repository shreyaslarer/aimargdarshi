import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const interests = [
  { id: 'science', name: 'Science', description: 'Discover & experiment', icon: 'flask', color: '#22c55e' },
  { id: 'maths', name: 'Maths', description: 'Numbers & logic', icon: 'calculator', color: '#3b82f6' },
  { id: 'creativity', name: 'Creativity', description: 'Imagine & innovate', icon: 'bulb', color: '#eab308' },
  { id: 'management', name: 'Management', description: 'Lead & organize', icon: 'trending-up', color: '#6366f1' },
  { id: 'social', name: 'Social Work', description: 'Help & support', icon: 'heart', color: '#ef4444' },
  { id: 'technology', name: 'Technology', description: 'Build & code', icon: 'code-slash', color: '#f97316' },
  { id: 'arts', name: 'Arts', description: 'Express & perform', icon: 'musical-notes', color: '#a855f7' },
  { id: 'business', name: 'Business', description: 'Strategize & grow', icon: 'briefcase', color: '#06b6d4' },
  { id: 'problem', name: 'Problem-Solving', description: 'Analyze & solve', icon: 'extension-puzzle', color: '#ec4899' },
];

export default function OnboardingInterestsScreen() {
  const router = useRouter();
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['maths', 'social']);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    console.log('Selected interests:', selectedInterests);
    router.push('/dashboard');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>

        <View style={styles.progressContainer}>
          <View style={styles.progressDot} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
        </View>

        <Text style={styles.title}>What Sparks Your Interest?</Text>
        <Text style={styles.subtitle}>Select all that apply</Text>

        <View style={styles.grid}>
          {interests.map((interest, index) => {
            const isSelected = selectedInterests.includes(interest.id);
            const isFullWidth = index === interests.length - 1;

            return (
              <TouchableOpacity
                key={interest.id}
                style={[
                  styles.card,
                  isSelected && styles.cardSelected,
                  isFullWidth && styles.cardFullWidth,
                ]}
                onPress={() => toggleInterest(interest.id)}
                activeOpacity={0.7}
              >
                <Ionicons name={interest.icon as any} size={32} color={interest.color} />
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{interest.name}</Text>
                  <Text style={styles.cardDescription}>{interest.description}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1392ec30',
  },
  progressDotActive: {
    backgroundColor: '#1392ec',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    width: '47%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    padding: 16,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardSelected: {
    backgroundColor: '#1392ec10',
    borderColor: '#1392ec',
    borderWidth: 2,
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardFullWidth: {
    width: '100%',
  },
  cardContent: {
    alignItems: 'center',
    gap: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
  },
  cardDescription: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f6f7f8',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    padding: 16,
  },
  nextButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#1392ec',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
