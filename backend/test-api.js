/**
 * API Test Script for Learning Progress Endpoints
 * Run with: node test-api.js
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const TEST_USER_ID = '691fec6b522a2365a4806515'; // Real user ID from database

console.log('🧪 Testing Learning Progress API Endpoints\n');
console.log('Test User ID:', TEST_USER_ID);
console.log('='.repeat(60));

async function testHealthCheck() {
  console.log('\n1️⃣  Testing Health Check...');
  try {
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health Check:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Health Check Failed:', error.message);
    return false;
  }
}

async function testInitializeLearning() {
  console.log('\n2️⃣  Testing Initialize Learning...');
  try {
    const response = await axios.post(`${BASE_URL}/learning/initialize`, {
      userId: TEST_USER_ID,
      stream: 'science'
    });
    console.log('✅ Initialize Learning Success');
    console.log('   - Subjects:', response.data.progress.subjects.length);
    console.log('   - Stream:', response.data.progress.stream);
    return response.data.progress;
  } catch (error) {
    console.error('❌ Initialize Learning Failed:', error.response?.data || error.message);
    return null;
  }
}

async function testGetProgress() {
  console.log('\n3️⃣  Testing Get Progress...');
  try {
    const response = await axios.get(`${BASE_URL}/learning/progress/${TEST_USER_ID}`);
    console.log('✅ Get Progress Success');
    console.log('   - Overall Progress:', response.data.progress.overallProgress + '%');
    console.log('   - Total Time:', response.data.progress.totalTimeSpent, 'minutes');
    return response.data.progress;
  } catch (error) {
    console.error('❌ Get Progress Failed:', error.response?.data || error.message);
    return null;
  }
}

async function testUpdateTopicProgress() {
  console.log('\n4️⃣  Testing Update Topic Progress...');
  try {
    const response = await axios.put(`${BASE_URL}/learning/progress/topic`, {
      userId: TEST_USER_ID,
      subjectId: 'physics',
      topicId: 'physics-mechanics', // Use actual topic ID from database
      score: 85,
      timeSpent: 7
    });
    console.log('✅ Update Topic Progress Success');
    console.log('   - Message:', response.data.message);
    
    // Find the updated topic
    const subject = response.data.progress.subjects.find(s => s.subjectId === 'physics');
    if (subject) {
      const topic = subject.topics.find(t => t.topicId === 'physics-1');
      if (topic) {
        console.log('   - Topic Status:', topic.status);
        console.log('   - Topic Score:', topic.score);
        console.log('   - Attempts:', topic.attempts);
      }
    }
    return response.data.progress;
  } catch (error) {
    console.error('❌ Update Topic Progress Failed:', error.response?.data || error.message);
    return null;
  }
}

async function testMultipleUpdates() {
  console.log('\n5️⃣  Testing Multiple Updates (Retry Scenario)...');
  try {
    // First attempt - low score
    await axios.put(`${BASE_URL}/learning/progress/topic`, {
      userId: TEST_USER_ID,
      subjectId: 'physics',
      topicId: 'physics-mechanics', // Use actual topic ID
      score: 50,
      timeSpent: 5
    });
    console.log('   ✓ First attempt (50%) recorded');

    // Second attempt - better score
    const response = await axios.put(`${BASE_URL}/learning/progress/topic`, {
      userId: TEST_USER_ID,
      subjectId: 'physics',
      topicId: 'physics-mechanics', // Use actual topic ID
      score: 90,
      timeSpent: 6
    });
    console.log('   ✓ Second attempt (90%) recorded');

    const subject = response.data.progress.subjects.find(s => s.subjectId === 'physics');
    const topic = subject.topics.find(t => t.topicId === 'physics-mechanics');
    
    console.log('✅ Multiple Updates Success');
    console.log('   - Best Score Kept:', topic.score, '(should be 90)');
    console.log('   - Total Attempts:', topic.attempts);
    console.log('   - Total Time:', topic.timeSpent, 'minutes');
    return true;
  } catch (error) {
    console.error('❌ Multiple Updates Failed:', error.response?.data || error.message);
    return false;
  }
}

async function runAllTests() {
  console.log('\n🚀 Starting API Tests...\n');
  
  const healthOk = await testHealthCheck();
  if (!healthOk) {
    console.log('\n❌ Server not responding. Make sure backend is running!');
    return;
  }

  const progress = await testInitializeLearning();
  if (!progress) {
    console.log('\n❌ Could not initialize learning progress');
    return;
  }

  await testGetProgress();
  await testUpdateTopicProgress();
  await testMultipleUpdates();

  console.log('\n' + '='.repeat(60));
  console.log('✅ All tests completed!');
  console.log('='.repeat(60));
}

// Run tests
runAllTests().catch(error => {
  console.error('\n💥 Test suite failed:', error);
  process.exit(1);
});
