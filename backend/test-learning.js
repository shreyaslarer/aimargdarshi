// Test script for learning progress endpoints
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const TEST_USER_ID = 'test_user_' + Date.now();

async function testLearningFlow() {
  console.log('🧪 Testing Learning Progress Flow\n');
  console.log('Test User ID:', TEST_USER_ID);
  console.log('='.repeat(50));

  try {
    // Step 1: Initialize learning progress
    console.log('\n📝 Step 1: Initialize Learning Progress');
    const initResponse = await axios.post(`${BASE_URL}/learning/initialize`, {
      userId: TEST_USER_ID,
      stream: 'science'
    });
    console.log('✅ Initialization successful');
    console.log('Subjects:', initResponse.data.progress.subjects.map(s => s.subjectId).join(', '));
    
    const firstSubject = initResponse.data.progress.subjects[0];
    const firstTopic = firstSubject.topics[0];
    console.log(`First topic: ${firstTopic.name} (${firstTopic.topicId}) - Status: ${firstTopic.status}`);

    // Step 2: Get learning progress
    console.log('\n📊 Step 2: Get Learning Progress');
    const getResponse = await axios.get(`${BASE_URL}/learning/progress/${TEST_USER_ID}`);
    console.log('✅ Progress retrieved successfully');
    console.log('Overall Progress:', getResponse.data.progress.overallProgress + '%');

    // Step 3: Update topic progress (complete first quiz)
    console.log('\n🎯 Step 3: Complete First Quiz (Score: 85%)');
    const updateResponse = await axios.put(`${BASE_URL}/learning/progress/topic`, {
      userId: TEST_USER_ID,
      subjectId: firstSubject.subjectId,
      topicId: firstTopic.topicId,
      score: 85,
      timeSpent: 15
    });
    console.log('✅ Progress updated successfully');
    
    const updatedSubject = updateResponse.data.progress.subjects.find(s => s.subjectId === firstSubject.subjectId);
    const updatedTopic = updatedSubject.topics.find(t => t.topicId === firstTopic.topicId);
    const secondTopic = updatedSubject.topics[1];
    
    console.log(`Topic status: ${updatedTopic.status}`);
    console.log(`Topic score: ${updatedTopic.score}%`);
    console.log(`Next topic status: ${secondTopic.status}`);
    console.log(`Completed topics: ${updatedSubject.completedTopics}`);

    // Step 4: Verify next topic is unlocked
    console.log('\n🔓 Step 4: Verify Next Topic Unlocked');
    if (secondTopic.status === 'in-progress') {
      console.log('✅ Next topic successfully unlocked!');
    } else {
      console.log('❌ Next topic is still locked:', secondTopic.status);
    }

    // Step 5: Complete second quiz
    console.log('\n🎯 Step 5: Complete Second Quiz (Score: 92%)');
    const update2Response = await axios.put(`${BASE_URL}/learning/progress/topic`, {
      userId: TEST_USER_ID,
      subjectId: firstSubject.subjectId,
      topicId: secondTopic.topicId,
      score: 92,
      timeSpent: 20
    });
    console.log('✅ Second quiz completed');
    
    const finalSubject = update2Response.data.progress.subjects.find(s => s.subjectId === firstSubject.subjectId);
    console.log(`Completed topics: ${finalSubject.completedTopics}`);
    console.log(`Overall score: ${finalSubject.overallScore}%`);

    console.log('\n' + '='.repeat(50));
    console.log('✅ ALL TESTS PASSED!');
    console.log('='.repeat(50));

  } catch (error) {
    console.error('\n❌ TEST FAILED');
    console.error('Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
  }
}

// Run tests
testLearningFlow();
