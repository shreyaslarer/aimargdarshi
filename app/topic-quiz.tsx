import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { getTopicContent } from '../services/contentDatabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TopicQuizScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [content, setContent] = useState<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    const topicId = params.topicId as string;
    if (topicId) {
      const topicContent = getTopicContent(topicId);
      if (topicContent) {
        setContent(topicContent);
      } else {
        Alert.alert('Error', 'Content not found');
        router.back();
      }
    }
  }, [params.topicId]);

  // Timer
  useEffect(() => {
    if (quizStarted && !showResults && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizStarted, showResults, timeLeft]);

  if (!content) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading quiz...</Text>
      </View>
    );
  }

  const questions = content.exercises || [];
  const passingScore = 70; // 70% to pass

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setTimeLeft(600);
  };

  const handleSelectAnswer = (answer: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answer,
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    // Calculate score
    let correct = 0;
    questions.forEach((q: any, index: number) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++;
      }
    });

    const finalScore = Math.round((correct / questions.length) * 100);
    setScore(finalScore);
    setShowResults(true);

    // Save progress if passed
    if (finalScore >= passingScore) {
      try {
        const userStr = await AsyncStorage.getItem('user');
        if (userStr) {
          const user = JSON.parse(userStr);
          
          // Get existing progress
          const progressKey = `progress_${user._id}`;
          const progressStr = await AsyncStorage.getItem(progressKey);
          const progress = progressStr ? JSON.parse(progressStr) : { completedTopics: [] };
          
          // Add this topic to completed
          if (!progress.completedTopics.includes(content.topicId)) {
            progress.completedTopics.push(content.topicId);
            progress[content.topicId] = {
              score: finalScore,
              completedAt: new Date().toISOString(),
              timeSpent: 600 - timeLeft,
            };
            await AsyncStorage.setItem(progressKey, JSON.stringify(progress));
          }
        }
      } catch (error) {
        console.error('Error saving progress:', error);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderStartScreen = () => (
    <View style={styles.startContainer}>
      <View style={styles.startCard}>
        <Ionicons name="school" size={64} color="#1392ec" />
        <Text style={styles.startTitle}>Ready to Test Your Knowledge?</Text>
        <Text style={styles.startSubtitle}>{content.name}</Text>
        
        <View style={styles.quizInfo}>
          <View style={styles.infoItem}>
            <Ionicons name="help-circle" size={24} color="#64748b" />
            <Text style={styles.infoText}>{questions.length} Questions</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time" size={24} color="#64748b" />
            <Text style={styles.infoText}>10 Minutes</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="checkmark-circle" size={24} color="#64748b" />
            <Text style={styles.infoText}>{passingScore}% to Pass</Text>
          </View>
        </View>

        <View style={styles.instructions}>
          <Text style={styles.instructionsTitle}>Instructions:</Text>
          <Text style={styles.instructionText}>• Answer all questions</Text>
          <Text style={styles.instructionText}>• You can navigate between questions</Text>
          <Text style={styles.instructionText}>• Submit when ready or time runs out</Text>
          <Text style={styles.instructionText}>• Score {passingScore}% or higher to unlock next topic</Text>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={handleStartQuiz}>
          <Text style={styles.startButtonText}>Start Quiz</Text>
          <Ionicons name="arrow-forward" size={20} color="#ffffff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to Content</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderQuestion = () => {
    const question = questions[currentQuestion];
    const isAnswered = selectedAnswers[currentQuestion] !== undefined;

    return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.questionNumber}>
              Question {currentQuestion + 1}/{questions.length}
            </Text>
          </View>
          <View style={styles.timerContainer}>
            <Ionicons name="time" size={20} color={timeLeft < 60 ? '#ef4444' : '#1392ec'} />
            <Text style={[styles.timerText, timeLeft < 60 && styles.timerWarning]}>
              {formatTime(timeLeft)}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${((currentQuestion + 1) / questions.length) * 100}%` },
              ]}
            />
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Question */}
          <View style={styles.questionCard}>
            <Text style={styles.questionText}>{question.question}</Text>
          </View>

          {/* Options */}
          {question.options && (
            <View style={styles.optionsContainer}>
              {question.options.map((option: string, index: number) => {
                const isSelected = selectedAnswers[currentQuestion] === option;
                return (
                  <TouchableOpacity
                    key={index}
                    style={[styles.optionButton, isSelected && styles.optionSelected]}
                    onPress={() => handleSelectAnswer(option)}
                  >
                    <View style={[styles.optionRadio, isSelected && styles.optionRadioSelected]}>
                      {isSelected && <View style={styles.optionRadioInner} />}
                    </View>
                    <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                      {String.fromCharCode(65 + index)}. {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Answer Status */}
          <View style={styles.answerStatus}>
            {Object.keys(selectedAnswers).length > 0 && (
              <Text style={styles.answerStatusText}>
                Answered: {Object.keys(selectedAnswers).length}/{questions.length}
              </Text>
            )}
          </View>
        </ScrollView>

        {/* Navigation */}
        <View style={styles.navigation}>
          <TouchableOpacity
            style={[styles.navButton, currentQuestion === 0 && styles.navButtonDisabled]}
            onPress={handlePreviousQuestion}
            disabled={currentQuestion === 0}
          >
            <Ionicons name="chevron-back" size={20} color="#ffffff" />
            <Text style={styles.navButtonText}>Previous</Text>
          </TouchableOpacity>

          {currentQuestion === questions.length - 1 ? (
            <TouchableOpacity
              style={[styles.submitButton, !isAnswered && styles.submitButtonDisabled]}
              onPress={() => {
                if (Object.keys(selectedAnswers).length < questions.length) {
                  Alert.alert(
                    'Incomplete Quiz',
                    `You have answered ${Object.keys(selectedAnswers).length} out of ${questions.length} questions. Submit anyway?`,
                    [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Submit', onPress: handleSubmitQuiz },
                    ]
                  );
                } else {
                  handleSubmitQuiz();
                }
              }}
            >
              <Text style={styles.submitButtonText}>Submit Quiz</Text>
              <Ionicons name="checkmark-circle" size={20} color="#ffffff" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.navButton} onPress={handleNextQuestion}>
              <Text style={styles.navButtonText}>Next</Text>
              <Ionicons name="chevron-forward" size={20} color="#ffffff" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const renderResults = () => {
    const passed = score >= passingScore;
    const correct = Math.round((score / 100) * questions.length);

    return (
      <View style={styles.resultsContainer}>
        <View style={styles.resultsCard}>
          <View style={[styles.resultIcon, passed ? styles.resultIconPass : styles.resultIconFail]}>
            <Ionicons
              name={passed ? 'checkmark-circle' : 'close-circle'}
              size={80}
              color={passed ? '#10b981' : '#ef4444'}
            />
          </View>

          <Text style={styles.resultTitle}>{passed ? 'Congratulations!' : 'Keep Trying!'}</Text>
          <Text style={styles.resultSubtitle}>
            {passed
              ? 'You have successfully completed this topic!'
              : 'You need to score higher to unlock the next topic.'}
          </Text>

          <View style={styles.scoreContainer}>
            <Text style={styles.scoreLabel}>Your Score</Text>
            <Text style={[styles.scoreValue, passed ? styles.scorePass : styles.scoreFail]}>
              {score}%
            </Text>
            <Text style={styles.scoreDetails}>
              {correct} out of {questions.length} correct
            </Text>
          </View>

          <View style={styles.resultStats}>
            <View style={styles.statItem}>
              <Ionicons name="checkmark-circle" size={24} color="#10b981" />
              <Text style={styles.statValue}>{correct}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="close-circle" size={24} color="#ef4444" />
              <Text style={styles.statValue}>{questions.length - correct}</Text>
              <Text style={styles.statLabel}>Wrong</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="time" size={24} color="#1392ec" />
              <Text style={styles.statValue}>{formatTime(600 - timeLeft)}</Text>
              <Text style={styles.statLabel}>Time</Text>
            </View>
          </View>

          {passed ? (
            <TouchableOpacity
              style={styles.continueButton}
              onPress={() => {
                router.back();
              }}
            >
              <Text style={styles.continueButtonText}>Continue Learning</Text>
              <Ionicons name="arrow-forward" size={20} color="#ffffff" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.retryButton} onPress={handleStartQuiz}>
              <Ionicons name="refresh" size={20} color="#ffffff" />
              <Text style={styles.retryButtonText}>Retry Quiz</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.reviewButton}
            onPress={() => {
              setShowResults(false);
              setCurrentQuestion(0);
            }}
          >
            <Text style={styles.reviewButtonText}>Review Answers</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (!quizStarted) {
    return renderStartScreen();
  }

  if (showResults) {
    return renderResults();
  }

  return renderQuestion();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    fontSize: 16,
    color: '#64748b',
  },
  startContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    padding: 20,
  },
  startCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  startTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 16,
    textAlign: 'center',
  },
  startSubtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 8,
    textAlign: 'center',
  },
  quizInfo: {
    width: '100%',
    marginTop: 24,
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
  },
  infoText: {
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '500',
  },
  instructions: {
    width: '100%',
    marginTop: 24,
    padding: 16,
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1392ec',
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 4,
    lineHeight: 20,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1392ec',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 24,
    width: '100%',
    justifyContent: 'center',
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  backButton: {
    marginTop: 12,
    paddingVertical: 12,
  },
  backButtonText: {
    fontSize: 14,
    color: '#64748b',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerLeft: {
    flex: 1,
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  timerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1392ec',
  },
  timerWarning: {
    color: '#ef4444',
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1392ec',
    borderRadius: 3,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  questionText: {
    fontSize: 18,
    color: '#0f172a',
    lineHeight: 28,
    fontWeight: '500',
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  optionSelected: {
    borderColor: '#1392ec',
    backgroundColor: '#eff6ff',
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRadioSelected: {
    borderColor: '#1392ec',
  },
  optionRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1392ec',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  optionTextSelected: {
    color: '#0f172a',
    fontWeight: '500',
  },
  answerStatus: {
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    alignItems: 'center',
  },
  answerStatusText: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1392ec',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    flex: 1,
    justifyContent: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#cbd5e1',
  },
  navButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#10b981',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    flex: 1,
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#cbd5e1',
  },
  submitButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
  resultsContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    padding: 20,
  },
  resultsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  resultIcon: {
    marginBottom: 16,
  },
  resultIconPass: {},
  resultIconFail: {},
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  resultSubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  scoreLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 64,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  scorePass: {
    color: '#10b981',
  },
  scoreFail: {
    color: '#ef4444',
  },
  scoreDetails: {
    fontSize: 14,
    color: '#64748b',
  },
  resultStats: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginBottom: 32,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  statItem: {
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#10b981',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    justifyContent: 'center',
    marginBottom: 12,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1392ec',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    justifyContent: 'center',
    marginBottom: 12,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  reviewButton: {
    paddingVertical: 12,
  },
  reviewButtonText: {
    fontSize: 14,
    color: '#64748b',
  },
});
