import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { getTopicContent, TopicContent } from '../services/contentDatabase';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveQuizResultLocally, syncPendingResults } from '../services/quizResultsService';
import activityTracker from '../services/activityTracker';

export default function TopicContentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [content, setContent] = useState<TopicContent | null>(null);
  const [activeTab, setActiveTab] = useState<'lessons' | 'examples' | 'exercises'>('lessons');
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
  const [showTest, setShowTest] = useState(false);
  const [testAnswers, setTestAnswers] = useState<Record<number, string>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [testScore, setTestScore] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSavingResults, setIsSavingResults] = useState(false);
  const [testStartTime, setTestStartTime] = useState<number | null>(null);

  useEffect(() => {
    const topicId = params.topicId as string;
    if (topicId) {
      const topicContent = getTopicContent(topicId);
      if (topicContent) {
        setContent(topicContent);
      } else {
        Alert.alert('Error', 'Content not found for this topic');
        router.back();
      }
    }
  }, [params.topicId]);

  const toggleLessonComplete = (index: number) => {
    const newCompleted = new Set(completedLessons);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedLessons(newCompleted);
  };

  const handleStartTest = () => {
    if (completedLessons.size < content!.lessons.length) {
      Alert.alert('Complete All Lessons First', 'Please read and mark all lessons as complete before taking the test.', [{ text: 'OK' }]);
      return;
    }
    
    // Check if there are enough exercises
    if (!content!.exercises || content!.exercises.length < 10) {
      Alert.alert('Not Enough Questions', `This topic only has ${content!.exercises?.length || 0} questions. At least 10 questions are required for the test.`, [{ text: 'OK' }]);
      return;
    }
    
    setShowTest(true);
    setTestAnswers({});
    setTestSubmitted(false);
    setTestScore(0);
    setCurrentQuestionIndex(0);
    setTestStartTime(Date.now()); // Track when test starts
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < 9) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleAnswerSelect = (questionIndex: number, answer: string) => {
    if (!testSubmitted) {
      setTestAnswers({ ...testAnswers, [questionIndex]: answer });
    }
  };

  const handleSubmitTest = async () => {
    setIsSavingResults(true);
    
    let correct = 0;
    content!.exercises.slice(0, 10).forEach((exercise, index) => {
      if (testAnswers[index] === exercise.correctAnswer) {
        correct++;
      }
    });
    const score = (correct / 10) * 100;
    setTestScore(score);
    setTestSubmitted(true);
    
    // Set a timeout to stop showing "saving" after 5 seconds
    const saveTimeout = setTimeout(() => {
      setIsSavingResults(false);
    }, 5000);

    // Declare variables outside try block for catch block access
    let userId: string = '';
    let subjectId: string = '';
    let topicId: string = '';
    let timeSpent: number = 0;

    // Save test results to backend
    try {
      // Get user ID from stored user object
      const userStr = await AsyncStorage.getItem('user');
      if (!userStr) {
        console.log('⚠️ No user found in storage, skipping save');
        setIsSavingResults(false);
        return;
      }
      const user = JSON.parse(userStr);
      userId = user._id || user.id;
      
      if (!userId) {
        console.log('⚠️ No user ID found, skipping save');
        setIsSavingResults(false);
        return;
      }
      
      topicId = params.topicId as string;
      
      // Map topic IDs to subject IDs
      const subjectMapping: Record<string, string> = {
        'physics': 'physics',
        'chemistry': 'chemistry',
        'math': 'mathematics',
        'biology': 'biology',
        'acc': 'accountancy',
        'econ': 'economics',
        'bus': 'business',
        'lit': 'literature',
        'hist': 'history',
        'psy': 'psychology',
        'soc': 'sociology',
        'elec': 'electrical',
        'plumb': 'plumbing',
        'carp': 'carpentry',
        'comp': 'computer',
        'pol': 'political',
        'phil': 'philosophy',
        'art': 'art',
        'music': 'music',
      };
      
      // Extract subject prefix from topic ID (e.g., 'physics-1' -> 'physics')
      const topicPrefix = topicId.split('-')[0];
      subjectId = subjectMapping[topicPrefix] || topicPrefix;
      
      // Calculate actual time spent in minutes
      const timeSpentMs = testStartTime ? Date.now() - testStartTime : 0;
      timeSpent = Math.max(1, Math.round(timeSpentMs / 60000)); // At least 1 minute
      
      console.log('📊 Saving test results:', { 
        userId, 
        subjectId, 
        topicId, 
        score, 
        timeSpent: `${timeSpent} minutes` 
      });
      
      // Try to update progress
      let response;
      try {
        response = await api.put('/learning/progress/topic', {
          userId,
          subjectId,
          topicId,
          score,
          timeSpent,
        });
      } catch (error: any) {
        // If progress not found (404), initialize it first
        if (error.response?.status === 404) {
          console.log('📝 Learning progress not found, initializing...');
          
          // Get user's stream from stored user object
          const stream = user.stream || 'science'; // Default to science if not set
          
          try {
            await api.post('/learning/initialize', {
              userId,
              stream,
            });
            console.log('✅ Learning progress initialized');
            
            // Now try to update again
            response = await api.put('/learning/progress/topic', {
              userId,
              subjectId,
              topicId,
              score,
              timeSpent,
            });
          } catch (initError) {
            console.error('❌ Failed to initialize learning progress:', initError);
            throw initError;
          }
        } else {
          throw error;
        }
      }
      
      if (response && response.success) {
        console.log('✅ Test results saved to server successfully');
        console.log('📈 Updated progress:', response.progress);
        
        // Update local storage with server response
        await AsyncStorage.setItem('learningProgress', JSON.stringify(response.progress));
        console.log('💾 Progress saved to local storage');
        
        // Save quiz result for gamification
        await saveQuizResultForGamification(userId, subjectId, topicId, score, timeSpent);
        
        // Show success feedback
        if (score >= 60) {
          console.log('🎉 Topic completed! Next topic unlocked');
          
          // Show alert after a short delay
          setTimeout(() => {
            Alert.alert(
              '🎉 Congratulations!',
              `You scored ${score}%! The next topic has been unlocked.`,
              [
                {
                  text: 'Continue Learning',
                  onPress: () => router.back()
                }
              ]
            );
          }, 500);
        }
      }
    } catch (error: any) {
      // Handle errors gracefully
      const errorMsg = error.response?.data?.message || error.message || 'Unknown error';
      console.log('⚠️ Could not save to server:', errorMsg);
      
      // Save locally as fallback
      try {
        // Save to pending results for sync
        await saveQuizResultLocally({
          userId,
          subjectId,
          topicId,
          score,
          timeSpent,
        });
        console.log('💾 Results saved locally - will sync when online');
        
        // Also save for gamification
        await saveQuizResultForGamification(userId, subjectId, topicId, score, timeSpent);
      } catch (localError) {
        console.error('Failed to save locally:', localError);
      }
    } finally {
      clearTimeout(saveTimeout);
      setIsSavingResults(false);
      
      // Update local progress to unlock next topic
      await updateLocalProgress(userId, subjectId, topicId, score);
      
      // Record activity for gamification
      const points = score >= 90 ? 100 : score >= 80 ? 75 : score >= 70 ? 50 : score >= 60 ? 30 : 0;
      await activityTracker.recordActivity('quiz', points);
      
      // Try to sync any pending results in background
      syncPendingResults().catch(err => {
        console.log('Background sync failed:', err);
      });
    }
  };

  // Save quiz result for gamification system
  const saveQuizResultForGamification = async (
    userId: string,
    subjectId: string,
    topicId: string,
    score: number,
    timeSpent: number
  ) => {
    try {
      // Get existing quiz results
      const quizResultsStr = await AsyncStorage.getItem('quizResults');
      const quizResults = quizResultsStr ? JSON.parse(quizResultsStr) : [];
      
      // Add new result
      const newResult = {
        userId,
        subjectId,
        topicId,
        topicName: topicId, // Use topicId as name
        score,
        timeSpent,
        timestamp: new Date().toISOString(),
      };
      
      quizResults.push(newResult);
      
      // Save back to storage
      await AsyncStorage.setItem('quizResults', JSON.stringify(quizResults));
      console.log('🎮 Quiz result saved for gamification:', newResult);
    } catch (error) {
      console.error('Error saving quiz result for gamification:', error);
    }
  };

  // Update local progress after quiz completion
  const updateLocalProgress = async (userId: string, subjectId: string, topicId: string, score: number) => {
    try {
      console.log('📝 Updating local progress...', { userId, subjectId, topicId, score });
      
      const progressStr = await AsyncStorage.getItem('learningProgress');
      if (!progressStr) {
        console.log('⚠️ No local progress found');
        return;
      }
      
      const progress = JSON.parse(progressStr);
      console.log('📊 Current progress loaded:', progress);
      
      // Find the subject
      const subject = progress.subjects?.find((s: any) => s.subjectId === subjectId);
      if (!subject) {
        console.log(`⚠️ Subject not found: ${subjectId}`);
        return;
      }
      
      // Find the topic
      const topicIndex = subject.topics?.findIndex((t: any) => t.topicId === topicId);
      if (topicIndex === -1) {
        console.log(`⚠️ Topic not found: ${topicId}`);
        return;
      }
      
      const topic = subject.topics[topicIndex];
      console.log('📌 Found topic:', topic);
      
      // Update topic status and score
      const oldScore = topic.score || 0;
      topic.score = Math.max(oldScore, score);
      topic.attempts = (topic.attempts || 0) + 1;
      topic.lastAccessed = new Date().toISOString();
      
      console.log(`📈 Score updated: ${oldScore} → ${topic.score}`);
      
      if (score >= 60) {
        const wasCompleted = topic.status === 'completed';
        topic.status = 'completed';
        topic.completedAt = new Date().toISOString();
        
        if (!wasCompleted) {
          subject.completedTopics = (subject.completedTopics || 0) + 1;
          console.log(`✅ Topic marked as completed! Total completed: ${subject.completedTopics}`);
        }
        
        // Unlock next topic
        if (topicIndex + 1 < subject.topics.length) {
          const nextTopic = subject.topics[topicIndex + 1];
          if (nextTopic.status === 'locked') {
            nextTopic.status = 'in-progress';
            console.log(`🔓 Unlocked next topic: ${nextTopic.name || nextTopic.topicId}`);
          }
        } else {
          console.log('ℹ️ This was the last topic in the subject');
        }
      }
      
      // Save updated progress
      await AsyncStorage.setItem('learningProgress', JSON.stringify(progress));
      console.log('✅ Local progress saved successfully');
    } catch (error) {
      console.error('❌ Error updating local progress:', error);
    }
  };

  const renderLessons = () => (
    <View style={styles.tabContent}>
      {content!.lessons.map((lesson, index) => (
        <View key={index} style={styles.lessonCard}>
          <View style={styles.lessonHeader}>
            <View style={styles.lessonTitleRow}>
              <Ionicons name="book-outline" size={20} color="#1392ec" />
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
            </View>
            <TouchableOpacity onPress={() => toggleLessonComplete(index)} style={styles.checkButton}>
              <Ionicons name={completedLessons.has(index) ? 'checkmark-circle' : 'checkmark-circle-outline'} size={24} color={completedLessons.has(index) ? '#10b981' : '#94a3b8'} />
            </TouchableOpacity>
          </View>
          <Text style={styles.lessonContent}>{lesson.content}</Text>
          <View style={styles.lessonFooter}>
            <Ionicons name="time-outline" size={16} color="#64748b" />
            <Text style={styles.lessonDuration}>{lesson.duration} minutes</Text>
          </View>
        </View>
      ))}
    </View>
  );

  const renderExamples = () => (
    <View style={styles.tabContent}>
      {content!.examples.length > 0 ? (
        content!.examples.map((example, index) => (
          <View key={index} style={styles.exampleCard}>
            <View style={styles.exampleHeader}>
              <Ionicons name="bulb" size={20} color="#f59e0b" />
              <Text style={styles.exampleTitle}>{example.title}</Text>
            </View>
            <View style={styles.exampleSection}>
              <Text style={styles.exampleLabel}>Problem:</Text>
              <Text style={styles.exampleText}>{example.problem}</Text>
            </View>
            <View style={styles.exampleSection}>
              <Text style={styles.exampleLabel}>Solution:</Text>
              <Text style={styles.exampleSolution}>{example.solution}</Text>
            </View>
            <View style={styles.exampleSection}>
              <Text style={styles.exampleLabel}>Explanation:</Text>
              <Text style={styles.exampleText}>{example.explanation}</Text>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="document-text-outline" size={48} color="#cbd5e1" />
          <Text style={styles.emptyText}>No examples available yet</Text>
        </View>
      )}
    </View>
  );

  const renderExercises = () => (
    <View style={styles.tabContent}>
      {content!.exercises.length > 0 ? (
        content!.exercises.map((exercise, index) => (
          <View key={index} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <Ionicons name="create" size={20} color="#8b5cf6" />
              <Text style={styles.exerciseTitle}>Question {index + 1}</Text>
            </View>
            <Text style={styles.exerciseQuestion}>{exercise.question}</Text>
            {exercise.options && (
              <View style={styles.optionsContainer}>
                {exercise.options.map((option, optIndex) => (
                  <View key={optIndex} style={[styles.optionItem, option === exercise.correctAnswer && styles.correctOption]}>
                    <Text style={[styles.optionText, option === exercise.correctAnswer && styles.correctOptionText]}>
                      {String.fromCharCode(65 + optIndex)}. {option}
                    </Text>
                    {option === exercise.correctAnswer && <Ionicons name="checkmark-circle" size={20} color="#10b981" />}
                  </View>
                ))}
              </View>
            )}
            <View style={styles.explanationBox}>
              <Text style={styles.explanationLabel}>Explanation:</Text>
              <Text style={styles.explanationText}>{exercise.explanation}</Text>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="clipboard-outline" size={48} color="#cbd5e1" />
          <Text style={styles.emptyText}>No exercises available yet</Text>
        </View>
      )}
    </View>
  );

  if (!content) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading content...</Text>
        </View>
      </>
    );
  }

  const progress = (completedLessons.size / content.lessons.length) * 100;
  const allLessonsComplete = completedLessons.size === content.lessons.length;

  if (showTest) {
    // Ensure we have exercises
    if (!content.exercises || content.exercises.length === 0) {
      setShowTest(false);
      Alert.alert('Error', 'No exercises available for this topic.');
      return null;
    }
    
    const testQuestions = content.exercises.slice(0, 10);
    
    // Ensure currentQuestionIndex is within bounds
    if (currentQuestionIndex < 0 || currentQuestionIndex >= testQuestions.length) {
      console.log('Invalid question index:', currentQuestionIndex, 'Total questions:', testQuestions.length);
      setCurrentQuestionIndex(0);
      return null;
    }
    
    const answeredCount = Object.keys(testAnswers).length;
    const currentQuestion = testQuestions[currentQuestionIndex];
    
    // Safety check - if no question exists, go back
    if (!currentQuestion) {
      console.log('No question at index:', currentQuestionIndex);
      setShowTest(false);
      Alert.alert('Error', 'Question not found.');
      return null;
    }
    
    const userAnswer = testAnswers[currentQuestionIndex];
    const isCorrect = testSubmitted && userAnswer === currentQuestion.correctAnswer;
    const isWrong = testSubmitted && userAnswer && userAnswer !== currentQuestion.correctAnswer;
    
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setShowTest(false)} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#0f172a" />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>Topic Test</Text>
              <Text style={styles.headerSubtitle}>
                {testSubmitted ? `Score: ${testScore}%` : `Question ${currentQuestionIndex + 1} of 10`}
              </Text>
            </View>
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressIndicator}>
            {testQuestions.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index === currentQuestionIndex && styles.progressDotActive,
                  testAnswers[index] && styles.progressDotAnswered,
                ]}
              />
            ))}
          </View>

          {/* Question Content */}
          <View style={styles.questionContainer}>
            <View style={styles.questionCard}>
              <View style={styles.questionHeader}>
                <Text style={styles.questionNumber}>Question {currentQuestionIndex + 1}</Text>
                <Text style={styles.answeredStatus}>
                  {testAnswers[currentQuestionIndex] ? '✓ Answered' : 'Not answered'}
                </Text>
              </View>

              <Text style={styles.questionText}>{currentQuestion.question}</Text>

              {/* Options */}
              {currentQuestion.options && (
                <View style={styles.optionsContainer}>
                  {currentQuestion.options.map((option, optIndex) => {
                    const isSelected = userAnswer === option;
                    const isCorrectOption = testSubmitted && option === currentQuestion.correctAnswer;

                    return (
                      <TouchableOpacity
                        key={optIndex}
                        style={[
                          styles.testOption,
                          isSelected && !testSubmitted && styles.selectedOption,
                          isCorrectOption && styles.correctTestOption,
                          isWrong && isSelected && styles.wrongTestOption,
                        ]}
                        onPress={() => !testSubmitted && handleAnswerSelect(currentQuestionIndex, option)}
                        disabled={testSubmitted}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            isSelected && !testSubmitted && styles.selectedOptionText,
                            isCorrectOption && styles.correctOptionText,
                          ]}
                        >
                          {String.fromCharCode(65 + optIndex)}. {option}
                        </Text>
                        {testSubmitted && isCorrectOption && (
                          <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                        )}
                        {testSubmitted && isWrong && isSelected && (
                          <Ionicons name="close-circle" size={20} color="#ef4444" />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}

              {/* Explanation (shown after submission) */}
              {testSubmitted && (
                <View style={styles.explanationBox}>
                  <Text style={styles.explanationLabel}>
                    {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </Text>
                  <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Navigation Buttons */}
          <View style={styles.navigationContainer}>
            <TouchableOpacity
              style={[
                styles.navButton,
                styles.prevButton,
                currentQuestionIndex === 0 && styles.navButtonDisabled,
              ]}
              onPress={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
            >
              <Ionicons
                name="chevron-back"
                size={24}
                color={currentQuestionIndex === 0 ? '#cbd5e1' : '#1392ec'}
              />
              <Text
                style={[
                  styles.navButtonText,
                  currentQuestionIndex === 0 && styles.navButtonTextDisabled,
                ]}
              >
                Previous
              </Text>
            </TouchableOpacity>

            {currentQuestionIndex < 9 ? (
              <TouchableOpacity
                style={[styles.navButton, styles.nextButton]}
                onPress={handleNextQuestion}
              >
                <Text style={styles.nextButtonText}>Next</Text>
                <Ionicons name="chevron-forward" size={24} color="#ffffff" />
              </TouchableOpacity>
            ) : !testSubmitted ? (
              <TouchableOpacity
                style={[
                  styles.submitTestButton,
                  answeredCount < 10 && styles.submitTestButtonDisabled,
                ]}
                onPress={handleSubmitTest}
                disabled={answeredCount < 10}
              >
                <Text style={styles.submitTestButtonText}>
                  {answeredCount < 10 ? `Answer All (${answeredCount}/10)` : 'Submit Test'}
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.finishButton}
                onPress={() => router.back()}
              >
                <Text style={styles.finishButtonText}>Finish</Text>
                <Ionicons name="checkmark-circle" size={24} color="#ffffff" />
              </TouchableOpacity>
            )}
          </View>

          {/* Result Modal (shown after submission) */}
          {testSubmitted && (
            <View style={styles.resultOverlay}>
              <View style={styles.resultModal}>
                {isSavingResults ? (
                  <View style={styles.savingContainer}>
                    <ActivityIndicator size="large" color="#1392ec" />
                    <Text style={styles.savingText}>Saving your results...</Text>
                  </View>
                ) : (
                  <>
                    {/* Success/Fail Icon with Circle Background */}
                    <View style={[
                      styles.resultIconCircle,
                      { backgroundColor: testScore >= 60 ? '#10b981' : '#ef4444' }
                    ]}>
                      <Ionicons 
                        name={testScore >= 60 ? 'checkmark' : 'close'} 
                        size={60} 
                        color="#ffffff" 
                      />
                    </View>
                    
                    {/* Status Title */}
                    <Text style={styles.resultTitle}>
                      {testScore >= 60 ? 'Test Passed!' : 'Test Not Passed'}
                    </Text>
                    
                    {/* Score Display */}
                    <View style={styles.scoreDisplayContainer}>
                      <Text style={styles.scoreValue}>{testScore}</Text>
                      <Text style={styles.scorePercent}>%</Text>
                    </View>
                    <Text style={styles.scoreSubtext}>
                      {testScore >= 60 ? 'Great job!' : 'You need 60% to pass'}
                    </Text>
                    
                    {/* Divider */}
                    <View style={styles.resultDivider} />
                    
                    {/* Message */}
                    <Text style={styles.resultMessage}>
                      {testScore >= 60 
                        ? 'Congratulations! You have successfully completed this topic. Keep up the excellent work!' 
                        : 'Don\'t worry! Review the lessons and try again. You\'ll do better next time!'}
                    </Text>
                    
                    {testScore >= 60 && (
                      <View style={styles.unlockBadge}>
                        <Ionicons name="lock-open" size={16} color="#10b981" />
                        <Text style={styles.unlockBadgeText}>Next topic unlocked</Text>
                      </View>
                    )}
                    
                    {/* Action Buttons */}
                    <View style={styles.resultButtonsContainer}>
                      {testScore >= 60 ? (
                        <TouchableOpacity 
                          style={[styles.primaryResultButton, { backgroundColor: '#10b981' }]} 
                          onPress={() => router.back()}
                        >
                          <Text style={styles.primaryResultButtonText}>Continue Learning</Text>
                          <Ionicons name="arrow-forward" size={20} color="#ffffff" />
                        </TouchableOpacity>
                      ) : (
                        <>
                          <TouchableOpacity 
                            style={[styles.primaryResultButton, { backgroundColor: '#1392ec' }]} 
                            onPress={() => { 
                              setTestAnswers({}); 
                              setTestSubmitted(false); 
                              setTestScore(0); 
                              setCurrentQuestionIndex(0);
                              setTestStartTime(Date.now());
                            }}
                          >
                            <Ionicons name="refresh" size={20} color="#ffffff" />
                            <Text style={styles.primaryResultButtonText}>Retry Test</Text>
                          </TouchableOpacity>
                          <TouchableOpacity 
                            style={styles.secondaryResultButton} 
                            onPress={() => { 
                              setShowTest(false); 
                              setActiveTab('lessons'); 
                            }}
                          >
                            <Text style={styles.secondaryResultButtonText}>Review Lessons</Text>
                          </TouchableOpacity>
                        </>
                      )}
                    </View>
                  </>
                )}
              </View>
            </View>
          )}
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle} numberOfLines={1}>{content.name}</Text>
            <View style={styles.headerMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="time" size={14} color="#64748b" />
                <Text style={styles.metaText}>{content.duration} min</Text>
              </View>
              <View style={[styles.difficultyBadge, content.difficulty === 'beginner' && styles.difficultybeginner, content.difficulty === 'intermediate' && styles.difficultyintermediate, content.difficulty === 'advanced' && styles.difficultyadvanced]}>
                <Text style={styles.difficultyText}>{content.difficulty}</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.progressContainer}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressLabel}>Your Progress</Text>
            <Text style={styles.progressPercentage}>{Math.round(progress)}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>{content.description}</Text>
        </View>
        <View style={styles.tabsContainer}>
          <TouchableOpacity style={[styles.tab, activeTab === 'lessons' && styles.activeTab]} onPress={() => setActiveTab('lessons')}>
            <Ionicons name="book" size={20} color={activeTab === 'lessons' ? '#1392ec' : '#64748b'} />
            <Text style={[styles.tabText, activeTab === 'lessons' && styles.activeTabText]}>Lessons ({content.lessons.length})</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'examples' && styles.activeTab]} onPress={() => setActiveTab('examples')}>
            <Ionicons name="bulb" size={20} color={activeTab === 'examples' ? '#1392ec' : '#64748b'} />
            <Text style={[styles.tabText, activeTab === 'examples' && styles.activeTabText]}>Examples ({content.examples.length})</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'exercises' && styles.activeTab]} onPress={() => setActiveTab('exercises')}>
            <Ionicons name="create" size={20} color={activeTab === 'exercises' ? '#1392ec' : '#64748b'} />
            <Text style={[styles.tabText, activeTab === 'exercises' && styles.activeTabText]}>Practice ({content.exercises.length})</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {activeTab === 'lessons' && renderLessons()}
          {activeTab === 'examples' && renderExamples()}
          {activeTab === 'exercises' && renderExercises()}

          {activeTab === 'lessons' && (
            <View style={styles.takeawaysContainer}>
              <Text style={styles.takeawaysTitle}>Key Takeaways</Text>
              {content.keyTakeaways.map((takeaway, index) => (
                <View key={index} style={styles.takeawayItem}>
                  <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                  <Text style={styles.takeawayText}>{takeaway}</Text>
                </View>
              ))}
            </View>
          )}
          {activeTab === 'lessons' && (
            <View style={styles.testButtonContainer}>
              <View style={styles.testProgressInfo}>
                <Text style={styles.progressInfoText}>Lessons Completed: {completedLessons.size}/{content.lessons.length}</Text>
                {!allLessonsComplete && <Text style={styles.progressHint}>Mark all lessons complete to unlock the test</Text>}
              </View>
              <TouchableOpacity style={[styles.takeTestButton, !allLessonsComplete && styles.takeTestButtonDisabled]} onPress={handleStartTest}>
                <Ionicons name="clipboard" size={24} color={allLessonsComplete ? '#ffffff' : '#94a3b8'} />
                <Text style={[styles.takeTestButtonText, !allLessonsComplete && styles.takeTestButtonTextDisabled]}>
                  {allLessonsComplete ? '🎯 Take Test to Complete Topic' : '🔒 Complete All Lessons First'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {content.resources.length > 0 && (
            <View style={styles.resourcesContainer}>
              <Text style={styles.resourcesTitle}>Additional Resources</Text>
              {content.resources.map((resource, index) => (
                <View key={index} style={styles.resourceCard}>
                  <Ionicons name={resource.type === 'video' ? 'play-circle' : resource.type === 'article' ? 'document-text' : resource.type === 'practice' ? 'create' : 'link'} size={24} color="#1392ec" />
                  <View style={styles.resourceContent}>
                    <Text style={styles.resourceTitle}>{resource.title}</Text>
                    <Text style={styles.resourceDescription}>{resource.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
          <View style={styles.bottomPadding} />
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' },
  loadingText: { marginTop: 16, fontSize: 16, color: '#64748b', fontWeight: '500' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 50, 
    paddingBottom: 18, 
    backgroundColor: '#ffffff', 
    borderBottomWidth: 2, 
    borderBottomColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  backButton: { 
    width: 44, 
    height: 44, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
  },
  headerContent: { flex: 1 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 6, letterSpacing: 0.3 },
  headerMeta: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 13, color: '#64748b', fontWeight: '500' },
  difficultyBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  difficultybeginner: { backgroundColor: '#dcfce7' },
  difficultyintermediate: { backgroundColor: '#fef3c7' },
  difficultyadvanced: { backgroundColor: '#fee2e2' },
  difficultyText: { fontSize: 12, fontWeight: '700', textTransform: 'capitalize', letterSpacing: 0.5 },
  progressContainer: { 
    padding: 20, 
    backgroundColor: '#ffffff', 
    borderBottomWidth: 2, 
    borderBottomColor: '#e2e8f0',
  },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressLabel: { fontSize: 15, color: '#64748b', fontWeight: '600' },
  progressPercentage: { fontSize: 15, fontWeight: '700', color: '#1392ec' },
  progressBar: { height: 8, backgroundColor: '#e2e8f0', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#1392ec', borderRadius: 4 },
  descriptionContainer: { padding: 20, backgroundColor: '#ffffff', borderBottomWidth: 2, borderBottomColor: '#e2e8f0' },
  description: { fontSize: 15, color: '#475569', lineHeight: 22, fontWeight: '400' },
  tabsContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#ffffff', 
    borderBottomWidth: 2, 
    borderBottomColor: '#e2e8f0',
    paddingHorizontal: 4,
  },
  tab: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingVertical: 14, 
    gap: 8, 
    borderBottomWidth: 3, 
    borderBottomColor: 'transparent',
  },
  activeTab: { borderBottomColor: '#1392ec' },
  tabText: { fontSize: 14, color: '#64748b', fontWeight: '600' },
  activeTabText: { color: '#1392ec', fontWeight: '700' },
  scrollView: { flex: 1 },
  tabContent: { padding: 16 },
  lessonCard: { 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 16, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  lessonHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  lessonTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  lessonTitle: { fontSize: 17, fontWeight: '700', color: '#0f172a', flex: 1, letterSpacing: 0.2 },
  checkButton: { padding: 6 },
  lessonContent: { fontSize: 15, color: '#475569', lineHeight: 24, marginBottom: 14, fontWeight: '400' },
  lessonFooter: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  lessonDuration: { fontSize: 13, color: '#64748b', fontWeight: '600' },
  exampleCard: { 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 16, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  exampleHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  exampleTitle: { fontSize: 17, fontWeight: '700', color: '#0f172a', letterSpacing: 0.2 },
  exampleSection: { marginBottom: 14 },
  exampleLabel: { fontSize: 14, fontWeight: '700', color: '#64748b', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  exampleText: { fontSize: 15, color: '#475569', lineHeight: 22, fontWeight: '400' },
  exampleSolution: { 
    fontSize: 14, 
    color: '#0f172a', 
    lineHeight: 22, 
    fontFamily: 'monospace', 
    backgroundColor: '#f1f5f9', 
    padding: 14, 
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  exerciseCard: { 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 16, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  exerciseHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  exerciseTitle: { fontSize: 17, fontWeight: '700', color: '#0f172a', letterSpacing: 0.2 },
  exerciseQuestion: { fontSize: 16, color: '#0f172a', lineHeight: 24, marginBottom: 18, fontWeight: '600' },
  optionsContainer: { marginBottom: 18 },

  optionItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 14, 
    backgroundColor: '#f8fafc', 
    borderRadius: 10, 
    marginBottom: 10, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
  },
  correctOption: { backgroundColor: '#dcfce7', borderColor: '#10b981', borderWidth: 2 },
  optionText: { fontSize: 15, color: '#475569', flex: 1, fontWeight: '500' },
  correctOptionText: { color: '#0f172a', fontWeight: '700' },
  explanationBox: { 
    backgroundColor: '#eff6ff', 
    padding: 16, 
    borderRadius: 12, 
    borderLeftWidth: 4, 
    borderLeftColor: '#1392ec',
    borderWidth: 2,
    borderColor: '#bfdbfe',
  },
  explanationLabel: { fontSize: 14, fontWeight: '700', color: '#1392ec', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  explanationText: { fontSize: 14, color: '#475569', lineHeight: 20, fontWeight: '400' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 15, color: '#94a3b8', marginTop: 12, fontWeight: '500' },
  takeawaysContainer: { 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 20, 
    margin: 16, 
    marginTop: 0, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  takeawaysTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginBottom: 16, letterSpacing: 0.2 },
  takeawayItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  takeawayText: { fontSize: 15, color: '#475569', lineHeight: 22, flex: 1, fontWeight: '400' },
  resourcesContainer: { 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 20, 
    margin: 16, 
    marginTop: 0, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  resourcesTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginBottom: 16, letterSpacing: 0.2 },
  resourceCard: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    gap: 14, 
    padding: 14, 
    backgroundColor: '#f8fafc', 
    borderRadius: 12, 
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  resourceContent: { flex: 1 },
  resourceTitle: { fontSize: 15, fontWeight: '700', color: '#0f172a', marginBottom: 6, letterSpacing: 0.2 },
  resourceDescription: { fontSize: 14, color: '#64748b', lineHeight: 20, fontWeight: '400' },
  bottomPadding: { height: 80 },
  testButtonContainer: { 
    backgroundColor: '#ffffff', 
    borderRadius: 18, 
    padding: 24, 
    margin: 16, 
    marginTop: 8, 
    borderWidth: 2, 
    borderColor: '#e2e8f0', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 12, 
    elevation: 5,
  },
  testProgressInfo: { marginBottom: 18, alignItems: 'center' },
  progressInfoText: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginBottom: 6, letterSpacing: 0.2 },
  progressHint: { fontSize: 14, color: '#64748b', textAlign: 'center', fontWeight: '500' },
  takeTestButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#1392ec', 
    paddingVertical: 18, 
    paddingHorizontal: 24, 
    borderRadius: 14, 
    gap: 10, 
    shadowColor: '#1392ec', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 10, 
    elevation: 6,
  },
  takeTestButtonDisabled: { backgroundColor: '#e2e8f0', shadowColor: '#000', shadowOpacity: 0.05 },
  takeTestButtonText: { fontSize: 17, fontWeight: '700', color: '#ffffff', letterSpacing: 0.5 },
  takeTestButtonTextDisabled: { color: '#94a3b8' },
  testScrollContent: { padding: 16, paddingBottom: 100 },
  testHeader: { 
    alignItems: 'center', 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 28, 
    marginBottom: 24, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  testTitle: { fontSize: 22, fontWeight: '700', color: '#0f172a', marginTop: 12, marginBottom: 8, letterSpacing: 0.3 },
  testDescription: { fontSize: 15, color: '#64748b', textAlign: 'center', lineHeight: 22, fontWeight: '500' },
  testQuestion: { 
    backgroundColor: '#ffffff', 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 16, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  questionNumber: { fontSize: 13, fontWeight: '700', color: '#1392ec', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 },
  questionText: { fontSize: 16, color: '#0f172a', fontWeight: '600', marginBottom: 18, lineHeight: 24 },
  testOption: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 16, 
    backgroundColor: '#f8fafc', 
    borderRadius: 12, 
    marginBottom: 10, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
  },
  selectedOption: { backgroundColor: '#dbeafe', borderColor: '#1392ec', borderWidth: 2 },
  correctTestOption: { backgroundColor: '#dcfce7', borderColor: '#10b981', borderWidth: 2 },
  wrongTestOption: { backgroundColor: '#fee2e2', borderColor: '#ef4444', borderWidth: 2 },
  selectedOptionText: { color: '#1392ec', fontWeight: '700' },

  submitButton: { 
    backgroundColor: '#1392ec', 
    paddingVertical: 18, 
    borderRadius: 14, 
    alignItems: 'center', 
    marginTop: 8, 
    marginBottom: 24,
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  submitButtonDisabled: { backgroundColor: '#cbd5e1', shadowOpacity: 0.05 },
  submitButtonText: { fontSize: 17, fontWeight: '700', color: '#ffffff', letterSpacing: 0.5 },
  testResultCard: { 
    backgroundColor: '#ffffff', 
    borderRadius: 18, 
    padding: 36, 
    alignItems: 'center', 
    marginTop: 8, 
    marginBottom: 24, 
    borderWidth: 2, 
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  resultScore: { 
    fontSize: 68, 
    fontWeight: 'bold', 
    color: '#0f172a',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 1,
  },
  resultText: { 
    fontSize: 17, 
    color: '#475569', 
    textAlign: 'center', 
    lineHeight: 26,
    paddingHorizontal: 8,
    fontWeight: '500',
  },
  savingText: { 
    fontSize: 17, 
    color: '#1392ec', 
    textAlign: 'center', 
    marginTop: 16, 
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  resultButtons: { flexDirection: 'row', gap: 12, width: '100%' },
  continueButton: { 
    flex: 1, 
    backgroundColor: '#10b981', 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonText: { fontSize: 16, fontWeight: '700', color: '#ffffff', letterSpacing: 0.3 },
  reviewButton: { 
    flex: 1, 
    backgroundColor: '#f59e0b', 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  reviewButtonText: { fontSize: 16, fontWeight: '700', color: '#ffffff', letterSpacing: 0.3 },
  retryButton: { 
    flex: 1, 
    backgroundColor: '#1392ec', 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  retryButtonText: { fontSize: 16, fontWeight: '700', color: '#ffffff', letterSpacing: 0.3 },
  headerSubtitle: { fontSize: 13, color: '#64748b', marginTop: 4, fontWeight: '600' },
  progressIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    backgroundColor: '#ffffff',
    borderBottomWidth: 2,
    borderBottomColor: '#e2e8f0',
    gap: 10,
  },
  progressDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#e2e8f0',
  },
  progressDotActive: {
    backgroundColor: '#1392ec',
    transform: [{ scale: 1.3 }],
  },
  progressDotAnswered: {
    backgroundColor: '#10b981',
  },
  questionContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 28,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  answeredStatus: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: 0.3,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 22,
    backgroundColor: '#ffffff',
    borderTopWidth: 2,
    borderTopColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1392ec',
    gap: 8,
  },
  prevButton: {
    backgroundColor: 'transparent',
  },
  nextButton: {
    backgroundColor: '#1392ec',
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  navButtonDisabled: {
    borderColor: '#e2e8f0',
    backgroundColor: 'transparent',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1392ec',
    letterSpacing: 0.3,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  navButtonTextDisabled: {
    color: '#cbd5e1',
  },
  submitTestButton: {
    backgroundColor: '#10b981',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitTestButtonDisabled: {
    backgroundColor: '#cbd5e1',
    shadowOpacity: 0.05,
  },
  submitTestButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  finishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  finishButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  resultOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    zIndex: 1000,
  },
  resultModal: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 36,
    alignItems: 'center',
    width: '92%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.35,
    shadowRadius: 35,
    elevation: 25,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  savingContainer: {
    alignItems: 'center',
    paddingVertical: 36,
  },
  resultIconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 18,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  scoreDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  scoreValue: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#0f172a',
    lineHeight: 64,
    letterSpacing: 1,
  },
  scorePercent: {
    fontSize: 36,
    fontWeight: '700',
    color: '#64748b',
    marginLeft: 6,
  },
  scoreSubtext: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 22,
    fontWeight: '600',
  },
  resultDivider: {
    width: '100%',
    height: 2,
    backgroundColor: '#e2e8f0',
    marginVertical: 22,
  },
  resultMessage: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 22,
    fontWeight: '500',
  },
  unlockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
    marginBottom: 26,
    gap: 8,
    borderWidth: 2,
    borderColor: '#bbf7d0',
  },
  unlockBadgeText: {
    fontSize: 15,
    color: '#10b981',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  resultButtonsContainer: {
    width: '100%',
    gap: 14,
  },
  primaryResultButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 14,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryResultButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  secondaryResultButton: {
    paddingVertical: 18,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  secondaryResultButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 0.3,
  },
});
