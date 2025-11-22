import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Test questions with scoring
const questions = [
  {
    id: 1,
    question: 'Which activity do you enjoy the most?',
    options: [
      { text: 'Solving numerical/logical problems', category: 'science' },
      { text: 'Managing money, planning budgets', category: 'commerce' },
      { text: 'Drawing, music, writing, designing', category: 'arts' },
      { text: 'Understanding people, society, history', category: 'humanities' },
    ],
  },
  {
    id: 2,
    question: 'What type of school subject do you naturally like?',
    options: [
      { text: 'Physics/Math', category: 'science' },
      { text: 'Business/Accounts', category: 'commerce' },
      { text: 'Literature/Arts', category: 'arts' },
      { text: 'Civics/Sociology', category: 'humanities' },
    ],
  },
  {
    id: 3,
    question: 'Which task feels easiest for you?',
    options: [
      { text: 'Understanding how things work', category: 'science' },
      { text: 'Selling/organizing things', category: 'commerce' },
      { text: 'Creating content or visuals', category: 'arts' },
      { text: 'Helping or guiding others', category: 'humanities' },
    ],
  },
  {
    id: 4,
    question: 'Which environment do you prefer?',
    options: [
      { text: 'Labs, experiments, computers', category: 'science' },
      { text: 'Shops, markets, financial places', category: 'commerce' },
      { text: 'Studios, creative spaces', category: 'arts' },
      { text: 'Community, public service areas', category: 'humanities' },
    ],
  },
  {
    id: 5,
    question: 'If you had to choose a weekend activity:',
    options: [
      { text: 'Build or repair something', category: 'vocational' },
      { text: 'Calculate savings / analyse markets', category: 'commerce' },
      { text: 'Paint / design / write', category: 'arts' },
      { text: 'Volunteer / work with people', category: 'humanities' },
    ],
  },
  {
    id: 6,
    question: 'How do you solve a problem?',
    options: [
      { text: 'Analyze data logically', category: 'science' },
      { text: 'Think business-wise', category: 'commerce' },
      { text: 'Think creatively', category: 'arts' },
      { text: 'Think socially', category: 'humanities' },
    ],
  },
  {
    id: 7,
    question: 'What motivates you more?',
    options: [
      { text: 'Innovation & technology', category: 'science' },
      { text: 'Money & business', category: 'commerce' },
      { text: 'Imagination & creativity', category: 'arts' },
      { text: 'Society & people', category: 'humanities' },
    ],
  },
  {
    id: 8,
    question: 'Which skills describe you better?',
    options: [
      { text: 'Analytical', category: 'science' },
      { text: 'Managerial', category: 'commerce' },
      { text: 'Artistic', category: 'arts' },
      { text: 'Empathetic', category: 'humanities' },
    ],
  },
  {
    id: 9,
    question: 'What type of career feels exciting?',
    options: [
      { text: 'Engineer / Scientist / Technician', category: 'science' },
      { text: 'Accountant / Business Owner / Manager', category: 'commerce' },
      { text: 'Designer / Writer / Filmmaker', category: 'arts' },
      { text: 'Teacher / UPSC / Social worker', category: 'humanities' },
    ],
  },
  {
    id: 10,
    question: 'Which type of tasks do you dislike the most?',
    options: [
      { text: 'Abstract artistic work', category: 'science' },
      { text: 'Scientific experiments', category: 'commerce' },
      { text: 'Financial calculations', category: 'arts' },
      { text: 'Sociological/people interactions', category: 'science' },
    ],
  },
  {
    id: 11,
    question: 'Which natural strength do friends say you have?',
    options: [
      { text: 'Logical mind', category: 'science' },
      { text: 'Planning & leadership', category: 'commerce' },
      { text: 'Creative thinking', category: 'arts' },
      { text: 'Helping nature', category: 'humanities' },
    ],
  },
  {
    id: 12,
    question: 'What is more important for your future?',
    options: [
      { text: 'Innovation', category: 'science' },
      { text: 'Stability and money', category: 'commerce' },
      { text: 'Creative freedom', category: 'arts' },
      { text: 'Social impact', category: 'humanities' },
    ],
  },
  {
    id: 13,
    question: 'Which learning style fits you?',
    options: [
      { text: 'Hands-on practical experiments', category: 'vocational' },
      { text: 'Real-world commerce situations', category: 'commerce' },
      { text: 'Visual/creative expressions', category: 'arts' },
      { text: 'Group interaction & discussions', category: 'humanities' },
    ],
  },
  {
    id: 14,
    question: 'What type of higher education feels right?',
    options: [
      { text: 'BSc, BTech, medical, technical', category: 'science' },
      { text: 'BCom, BBA, finance, business', category: 'commerce' },
      { text: 'BA Arts, design, media', category: 'arts' },
      { text: 'BA Social science, psychology, humanities', category: 'humanities' },
    ],
  },
  {
    id: 15,
    question: 'What is your comfort zone while studying?',
    options: [
      { text: 'Formulas, logic, problem-solving', category: 'science' },
      { text: 'Accounts, business cases', category: 'commerce' },
      { text: 'Art projects, writing, creation', category: 'arts' },
      { text: 'Understanding people/society', category: 'humanities' },
    ],
  },
];

// Shuffle function
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function AptitudeTestScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState(questions[0].options);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  // Shuffle options when question changes
  useEffect(() => {
    setShuffledOptions(shuffleArray(questions[currentQuestion].options));
  }, [currentQuestion]);

  const handleNext = () => {
    if (selectedOption === null) {
      Alert.alert(
        'Select an Answer',
        'Please choose one option to continue',
        [{ text: 'OK', style: 'default' }]
      );
      return;
    }

    const answer = shuffledOptions[selectedOption].category;
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      // Test completed - calculate results
      calculateResults(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
      setSelectedOption(null);
    }
  };

  const calculateResults = async (allAnswers: string[]) => {
    const scores = {
      science: 0,
      commerce: 0,
      arts: 0,
      humanities: 0,
      vocational: 0,
    };

    allAnswers.forEach((answer) => {
      if (answer in scores) {
        scores[answer as keyof typeof scores]++;
      }
    });

    // Find top category
    const topCategory = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];

    // Save results
    await AsyncStorage.setItem('aptitudeResult', JSON.stringify({ scores, topCategory }));

    // Navigate to results
    router.replace('/aptitude-results');
  };

  const handleClose = () => {
    Alert.alert(
      'Exit Test?',
      'Your progress will be lost if you exit now.',
      [
        { text: 'Continue Test', style: 'cancel' },
        { text: 'Exit', style: 'destructive', onPress: () => router.back() },
      ]
    );
  };

  const currentQ = questions[currentQuestion];
  const canGoBack = currentQuestion > 0;
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <View style={styles.container}>
      {/* Modern Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Ionicons name="close-circle" size={28} color="#64748b" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Aptitude Test</Text>
          <Text style={styles.headerSubtitle}>Discover Your Stream</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      {/* Progress Section */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <View style={styles.questionCounter}>
            <Text style={styles.questionCounterText}>
              {currentQuestion + 1}/{questions.length}
            </Text>
          </View>
          <Text style={styles.progressLabel}>
            {Math.round(progress)}% Complete
          </Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Question Card */}
        <View style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.questionIconContainer}>
              <Ionicons name="help-circle" size={24} color="#1392ec" />
            </View>
            <Text style={styles.questionLabel}>Question {currentQuestion + 1}</Text>
          </View>
          <Text style={styles.questionText}>{currentQ.question}</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {shuffledOptions.map((option, index) => {
            const isSelected = selectedOption === index;
            const optionLetter = String.fromCharCode(65 + index); // A, B, C, D

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionCardSelected,
                ]}
                onPress={() => setSelectedOption(index)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.optionLetter,
                    isSelected && styles.optionLetterSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionLetterText,
                      isSelected && styles.optionLetterTextSelected,
                    ]}
                  >
                    {optionLetter}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.optionText,
                    isSelected && styles.optionTextSelected,
                  ]}
                >
                  {option.text}
                </Text>
                {isSelected && (
                  <View style={styles.checkmark}>
                    <Ionicons name="checkmark-circle" size={24} color="#1392ec" />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.buttonSecondary,
            !canGoBack && styles.buttonDisabled,
          ]}
          onPress={handlePrevious}
          disabled={!canGoBack}
        >
          <Ionicons
            name="arrow-back"
            size={20}
            color={canGoBack ? '#475569' : '#cbd5e1'}
          />
          <Text
            style={[
              styles.buttonSecondaryText,
              !canGoBack && styles.buttonDisabledText,
            ]}
          >
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={handleNext}
        >
          <Text style={styles.buttonPrimaryText}>
            {isLastQuestion ? 'Finish Test' : 'Next Question'}
          </Text>
          <Ionicons
            name={isLastQuestion ? 'checkmark' : 'arrow-forward'}
            size={20}
            color="#ffffff"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
    marginTop: 2,
  },
  placeholder: {
    width: 40,
  },
  progressSection: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  questionCounter: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  questionCounterText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e40af',
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#1392ec',
    borderRadius: 4,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  questionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1392ec',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  optionCardSelected: {
    borderColor: '#1392ec',
    backgroundColor: '#eff6ff',
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  optionLetter: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  optionLetterSelected: {
    backgroundColor: '#1392ec',
    borderColor: '#1392ec',
  },
  optionLetterText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748b',
  },
  optionLetterTextSelected: {
    color: '#ffffff',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#0f172a',
    fontWeight: '600',
  },
  checkmark: {
    marginLeft: 8,
  },
  bottomPadding: {
    height: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonPrimary: {
    backgroundColor: '#1392ec',
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonPrimaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  buttonSecondary: {
    backgroundColor: '#f8fafc',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  buttonSecondaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#475569',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonDisabledText: {
    color: '#cbd5e1',
  },
});
