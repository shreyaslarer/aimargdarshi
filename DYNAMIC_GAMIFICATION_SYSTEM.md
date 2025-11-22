# Dynamic Real-Time Gamification System ✨

## Overview
The gamification system is now fully dynamic and real-time, calculating badges, stats, and achievements based on actual user activity.

## 🎯 Dynamic Features

### 1. Real-Time Badge Calculation
Badges are now earned automatically based on actual achievements:

- **First Steps** (Badge 0): Earned when you complete your first lesson or quiz
- **Quick Learner** (Badge 1): Earned after passing 5 quizzes
- **Dedicated** (Badge 2): Earned with a 7-day streak
- **Scholar** (Badge 3): Earned by scoring 90%+ on any test
- **Consistent** (Badge 4): Earned with a 30-day streak
- **Expert** (Badge 5): Earned by reaching Level 10
- **Century** (Badge 6): Earned after completing 100 lessons
- **Perfectionist** (Badge 7): Earned with 10 perfect scores (90%+)
- **Marathon** (Badge 8): Earned with a 100-day streak
- **Master** (Badge 9): Earned by reaching Level 25
- **Legend** (Badge 10): Earned with 1000 total points
- **Champion** (Badge 11): Reserved for top 10 leaderboard (backend required)

### 2. Dynamic Stats Calculation

#### Points System
- **90%+ score**: 100 points
- **80-89% score**: 75 points
- **70-79% score**: 50 points
- **60-69% score**: 30 points

#### Level Calculation
```
Level = floor(sqrt(totalPoints / 100)) + 1
```

#### Coins
```
Coins = totalPoints / 2
```

#### Experience to Next Level
```
XP Needed = (currentLevel^2 * 100) - currentXP
```

### 3. Streak Tracking

#### Current Streak
- Tracks consecutive days of activity
- Updates automatically when you complete quizzes
- Resets if you miss a day

#### Longest Streak
- Tracks your best streak ever
- Persists across sessions
- Used for milestone badges

### 4. Daily Activity Chart
- Shows last 7 days of activity
- Displays actual points earned each day
- Counts quizzes taken per day
- Real-time updates

### 5. Recent Activities
- Shows last 10 quiz completions
- Displays actual scores and points earned
- Shows topic names
- Sorted by timestamp

## 📊 Data Sources

### Local Storage Keys
1. **quizResults**: Array of all quiz attempts with scores
2. **learningProgress**: Completed lessons and topics
3. **activityHistory**: Daily activity records
4. **lastActiveDate**: Last day user was active

### Calculated in Real-Time
- Total points from quiz scores
- Level based on points
- Coins from points
- Badges from achievements
- Streaks from activity history
- Daily activity from quiz timestamps

## 🔄 How It Works

### When You Complete a Quiz:
1. Quiz result saved to AsyncStorage
2. Activity history updated with today's date
3. Points calculated based on score
4. Stats recalculated (level, coins, XP)
5. Badges checked and awarded automatically
6. Streak updated if applicable
7. Daily activity chart updated

### When You Open Gamification Stats:
1. Loads all quiz results from storage
2. Loads learning progress
3. Loads activity history
4. Calculates current stats
5. Determines earned badges
6. Calculates streaks
7. Generates daily activity chart
8. Displays everything in real-time

## 🎮 Activity Tracker Service

New service (`activityTracker.ts`) provides:

### Methods
- `recordActivity(type, points)`: Records quiz/lesson completion
- `getActivityHistory()`: Gets all activity records
- `getCurrentStreak()`: Calculates current streak
- `getLongestStreak()`: Calculates best streak

### Usage Example
```typescript
import activityTracker from '../services/activityTracker';

// After completing a quiz
await activityTracker.recordActivity('quiz', 100);

// After completing a lesson
await activityTracker.recordActivity('lesson', 50);

// Get current streak
const streak = await activityTracker.getCurrentStreak();
```

## 🏆 Badge Logic

### Achievement Badges (0-5)
- **0**: First activity (1 lesson OR 1 quiz)
- **1**: 5 quizzes passed
- **2**: 7-day streak (current OR longest)
- **3**: 1 perfect score (90%+)
- **4**: 30-day streak (current OR longest)
- **5**: Level 10 reached

### Milestone Badges (6-11)
- **6**: 100 lessons completed
- **7**: 10 perfect scores
- **8**: 100-day streak
- **9**: Level 25 reached
- **10**: 1000 total points
- **11**: Top 10 leaderboard (backend only)

## 📈 Stats Display

### Level Card
- Current level (dynamic)
- Total XP (from all quizzes)
- Progress bar to next level
- Global rank (when backend available)

### Stats Grid (6 cards)
1. **Total Points**: Sum of all quiz points
2. **Coins**: Half of total points
3. **Day Streak**: Current consecutive days
4. **Lessons**: Completed topics count
5. **Tests Passed**: Total quizzes taken
6. **Badges**: Number of earned badges

### Activity Chart
- 7-day bar chart
- Shows actual points per day
- Height based on relative points
- Day labels (M, T, W, T, F, S, S)

### Recent Activities
- Last 10 quiz completions
- Shows score percentage
- Displays points earned
- Shows date completed
- Color-coded by activity type

## 🎨 Visual Feedback

### Earned Badges
- Full-color icons
- Blue border highlight
- Light blue background
- Green "Earned" tag with checkmark
- Bold text

### Locked Badges
- Grayscale icons
- Gray background
- Lock icon
- "Locked" text
- Muted colors

## 🔧 Technical Details

### Helper Functions
1. `calculateStreaks()`: Computes current and longest streaks
2. `updateActivityHistory()`: Records today's activity
3. `calculateDailyActivity()`: Generates 7-day chart data
4. `calculateEarnedBadges()`: Determines which badges are earned
5. `getBadgesList()`: Returns all 12 badge definitions

### Performance
- All calculations done client-side
- No API calls required
- Instant updates
- Efficient AsyncStorage usage
- Minimal re-renders

### Data Persistence
- All data stored locally
- Survives app restarts
- No data loss
- Automatic backups via AsyncStorage

## 🚀 Future Enhancements

### Possible Additions
1. Badge notifications when earned
2. Level-up animations
3. Streak reminders
4. Weekly/monthly reports
5. Achievement sharing
6. Custom badge icons
7. Seasonal badges
8. Team challenges
9. Friend comparisons
10. Reward redemption

## 📱 User Experience

### Immediate Feedback
- Complete a quiz → See points added
- Reach milestone → Badge unlocked
- Daily activity → Streak increases
- Level up → New level displayed

### Motivation
- Clear goals (badge requirements)
- Visual progress (charts, bars)
- Achievements (badges, levels)
- Competition (leaderboard)
- Rewards (coins, points)

## ✅ Testing

### To Test Dynamic Features:

1. **Complete Quizzes**:
   - Take a quiz and score 90%+ → Scholar badge earned
   - Take 5 quizzes → Quick Learner badge earned
   - Check stats → Points, level, coins updated

2. **Build Streaks**:
   - Use app daily → Current streak increases
   - Reach 7 days → Dedicated badge earned
   - Check activity chart → See daily points

3. **Earn Badges**:
   - Complete lessons → First Steps badge
   - Score high → Scholar badge
   - Keep streak → Dedicated badge
   - Reach level 10 → Expert badge

4. **View Progress**:
   - Open gamification stats
   - See real-time calculations
   - Check earned badges (colored)
   - View locked badges (gray)

## 🎯 Key Benefits

1. **Real-Time**: Everything updates instantly
2. **Accurate**: Based on actual user data
3. **Motivating**: Clear goals and rewards
4. **Offline**: Works without backend
5. **Fast**: Client-side calculations
6. **Reliable**: Persistent local storage
7. **Engaging**: Visual feedback
8. **Professional**: Polished UI

## Status: ✅ FULLY DYNAMIC

The gamification system is now:
- Calculating badges in real-time
- Tracking actual user activity
- Updating stats automatically
- Displaying accurate data
- Providing instant feedback
- Working 100% offline
- Production ready!
