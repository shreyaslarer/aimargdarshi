import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Stack, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import gamificationService, {
  Analytics,
  LeaderboardEntry,
} from "../services/gamificationService";

const { width } = Dimensions.get("window");

export default function GamificationStatsScreen() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userRank, setUserRank] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "stats" | "badges" | "leaderboard"
  >("stats");

  useEffect(() => {
    loadData();
  }, []);

  // Reload data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      const userStr = await AsyncStorage.getItem("user");
      if (!userStr) {
        setLoading(false);
        return;
      }

      const user = JSON.parse(userStr);
      const userId = user._id || user.id;

      // Try to load from backend with reasonable timeout
      try {
        console.log('📊 Fetching gamification data from backend...');
        
        const [analyticsData, leaderboardData, rank] = (await Promise.race([
          Promise.all([
            gamificationService.getAnalytics(userId),
            gamificationService.getLeaderboard("all", 10),
            gamificationService.getUserRank(userId),
          ]),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout")), 5000),
          ),
        ])) as any;

        console.log('✅ Loaded gamification data from backend');
        setAnalytics(analyticsData);
        setLeaderboard(leaderboardData);
        setUserRank(rank);
      } catch (backendError) {
        console.log('⚠️ Backend unavailable, using local data');
        // Fallback to local data
        const localStats = await loadLocalStats();
        setAnalytics(localStats);
        setLeaderboard([]);
        setUserRank(1);
      }
    } catch (error) {
      // Silent error handling - set default values
      setAnalytics(getDefaultAnalytics());
      setLeaderboard([]);
      setUserRank(1);
    } finally {
      setLoading(false);
    }
  };

  const loadLocalStats = async () => {
    try {
      // Get local quiz results
      const quizResultsStr = await AsyncStorage.getItem("quizResults");
      const quizResults = quizResultsStr ? JSON.parse(quizResultsStr) : [];
      
      console.log('📊 Loading gamification stats...');
      console.log(`📝 Found ${quizResults.length} quiz results in storage`);
      if (quizResults.length > 0) {
        console.log('Latest quiz:', quizResults[quizResults.length - 1]);
      }

      // Get learning progress
      const progressStr = await AsyncStorage.getItem("learningProgress");
      const progress = progressStr ? JSON.parse(progressStr) : null;

      // Calculate completed lessons
      let totalLessons = 0;
      if (progress && progress.subjects) {
        totalLessons = progress.subjects.reduce((sum: number, subject: any) => {
          return sum + (subject.completedTopics || 0);
        }, 0);
      }

      // Calculate stats from local data
      const totalTests = quizResults.length;
      const totalPoints = quizResults.reduce((sum: number, r: any) => {
        const score = r.score || 0;
        if (score >= 90) return sum + 100;
        if (score >= 80) return sum + 75;
        if (score >= 70) return sum + 50;
        if (score >= 60) return sum + 30;
        return sum;
      }, 0);

      const level = Math.floor(Math.sqrt(totalPoints / 100)) + 1;
      const coins = Math.floor(totalPoints / 2);

      // Calculate perfect scores (90%+)
      const perfectScores = quizResults.filter((r: any) => r.score >= 90).length;

      // Calculate streak from activity history
      const activityHistoryStr = await AsyncStorage.getItem("activityHistory");
      const activityHistory = activityHistoryStr ? JSON.parse(activityHistoryStr) : [];
      
      const { currentStreak, longestStreak } = calculateStreaks(activityHistory);

      // Update activity history with today
      await updateActivityHistory();

      // Calculate daily activity (last 7 days) from actual data
      const dailyActivity = calculateDailyActivity(quizResults, activityHistory);

      // Calculate earned badges dynamically
      const earnedBadges = calculateEarnedBadges({
        totalLessons,
        totalTests,
        currentStreak,
        longestStreak,
        perfectScores,
        level,
        totalPoints,
      });

      return {
        totalPoints,
        coins,
        level,
        experience: totalPoints,
        experienceToNextLevel: level * level * 100 - totalPoints,
        currentStreak,
        longestStreak,
        totalLessons,
        totalTests,
        badgesEarned: earnedBadges.length,
        earnedBadgeIds: earnedBadges,
        perfectScores,
        recentActivities: quizResults.slice(0, 10).map((r: any) => ({
          type: "test_passed",
          points: r.score >= 90 ? 100 : r.score >= 80 ? 75 : 50,
          coins: r.score >= 90 ? 50 : r.score >= 80 ? 35 : 25,
          description: `Scored ${r.score}% in ${r.topicName || 'test'}`,
          timestamp: r.timestamp || new Date(),
        })),
        dailyActivity,
      };
    } catch (error) {
      console.error("Load local stats error:", error);
      return getDefaultAnalytics();
    }
  };

  const getDefaultAnalytics = () => ({
    totalPoints: 0,
    coins: 0,
    level: 1,
    experience: 0,
    experienceToNextLevel: 100,
    currentStreak: 0,
    longestStreak: 0,
    totalLessons: 0,
    totalTests: 0,
    badgesEarned: 0,
    recentActivities: [],
    dailyActivity: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      points: 0,
    })),
  });

  if (loading || !analytics) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1392ec" />
          <Text style={styles.loadingText}>Loading your stats...</Text>
        </View>
      </>
    );
  }

  const experiencePercent =
    (analytics.experience /
      (analytics.experience + analytics.experienceToNextLevel)) *
    100;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Your Progress</Text>
            <Text style={styles.headerSubtitle}>
              Keep learning, keep growing!
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "stats" && styles.activeTab]}
            onPress={() => setActiveTab("stats")}
          >
            <Ionicons
              name="stats-chart"
              size={20}
              color={activeTab === "stats" ? "#1392ec" : "#64748b"}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "stats" && styles.activeTabText,
              ]}
            >
              Stats
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === "badges" && styles.activeTab]}
            onPress={() => setActiveTab("badges")}
          >
            <Ionicons
              name="medal"
              size={20}
              color={activeTab === "badges" ? "#1392ec" : "#64748b"}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "badges" && styles.activeTabText,
              ]}
            >
              Badges
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === "leaderboard" && styles.activeTab,
            ]}
            onPress={() => setActiveTab("leaderboard")}
          >
            <Ionicons
              name="trophy"
              size={20}
              color={activeTab === "leaderboard" ? "#1392ec" : "#64748b"}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "leaderboard" && styles.activeTabText,
              ]}
            >
              Rank
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === "stats" && (
            <View style={styles.content}>
              {/* Level Card */}
              <View style={styles.levelCard}>
                <View style={styles.levelHeader}>
                  <View style={styles.levelIconContainer}>
                    <Ionicons name="trophy" size={32} color="#f59e0b" />
                  </View>
                  <View style={styles.levelInfo}>
                    <Text style={styles.levelTitle}>
                      Level {analytics.level}
                    </Text>
                    <Text style={styles.levelSubtitle}>
                      {analytics.experience} XP
                    </Text>
                  </View>
                  <View style={styles.rankBadge}>
                    <Text style={styles.rankText}>#{userRank}</Text>
                  </View>
                </View>
                <View style={styles.progressBarContainer}>
                  <View
                    style={[
                      styles.progressBar,
                      { width: `${experiencePercent}%` },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>
                  {analytics.experienceToNextLevel} XP to Level{" "}
                  {analytics.level + 1}
                </Text>
              </View>

              {/* Stats Grid */}
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <View
                    style={[styles.statIcon, { backgroundColor: "#fef3c7" }]}
                  >
                    <Ionicons name="star" size={24} color="#f59e0b" />
                  </View>
                  <Text style={styles.statValue}>{analytics.totalPoints}</Text>
                  <Text style={styles.statLabel}>Total Points</Text>
                </View>

                <View style={styles.statCard}>
                  <View
                    style={[styles.statIcon, { backgroundColor: "#dbeafe" }]}
                  >
                    <Ionicons name="diamond" size={24} color="#1392ec" />
                  </View>
                  <Text style={styles.statValue}>{analytics.coins}</Text>
                  <Text style={styles.statLabel}>Coins</Text>
                </View>

                <View style={styles.statCard}>
                  <View
                    style={[styles.statIcon, { backgroundColor: "#fee2e2" }]}
                  >
                    <Ionicons name="flame" size={24} color="#ef4444" />
                  </View>
                  <Text style={styles.statValue}>
                    {analytics.currentStreak}
                  </Text>
                  <Text style={styles.statLabel}>Day Streak</Text>
                </View>

                <View style={styles.statCard}>
                  <View
                    style={[styles.statIcon, { backgroundColor: "#dcfce7" }]}
                  >
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color="#10b981"
                    />
                  </View>
                  <Text style={styles.statValue}>{analytics.totalLessons}</Text>
                  <Text style={styles.statLabel}>Lessons</Text>
                </View>

                <View style={styles.statCard}>
                  <View
                    style={[styles.statIcon, { backgroundColor: "#e0e7ff" }]}
                  >
                    <Ionicons name="clipboard" size={24} color="#6366f1" />
                  </View>
                  <Text style={styles.statValue}>{analytics.totalTests}</Text>
                  <Text style={styles.statLabel}>Tests Passed</Text>
                </View>

                <View style={styles.statCard}>
                  <View
                    style={[styles.statIcon, { backgroundColor: "#fce7f3" }]}
                  >
                    <Ionicons name="medal" size={24} color="#ec4899" />
                  </View>
                  <Text style={styles.statValue}>{analytics.badgesEarned}</Text>
                  <Text style={styles.statLabel}>Badges</Text>
                </View>
              </View>

              {/* Activity Chart */}
              <View style={styles.chartCard}>
                <Text style={styles.chartTitle}>Last 7 Days Activity</Text>
                <View style={styles.chart}>
                  {analytics.dailyActivity.map((day, index) => {
                    const maxPoints = Math.max(
                      ...analytics.dailyActivity.map((d) => d.points),
                      1,
                    );
                    const height = (day.points / maxPoints) * 100;

                    return (
                      <View key={index} style={styles.chartBar}>
                        <View style={styles.chartBarContainer}>
                          <View
                            style={[
                              styles.chartBarFill,
                              { height: `${height}%` },
                            ]}
                          />
                        </View>
                        <Text style={styles.chartLabel}>
                          {
                            new Date(day.date).toLocaleDateString("en-US", {
                              weekday: "short",
                            })[0]
                          }
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>

              {/* Recent Activities */}
              <View style={styles.activitiesCard}>
                <Text style={styles.activitiesTitle}>Recent Activities</Text>
                {analytics.recentActivities
                  .slice(0, 5)
                  .map((activity, index) => (
                    <View key={index} style={styles.activityItem}>
                      <View
                        style={[
                          styles.activityIcon,
                          getActivityColor(activity.type),
                        ]}
                      >
                        <Ionicons
                          name={getActivityIcon(activity.type)}
                          size={18}
                          color="#ffffff"
                        />
                      </View>
                      <View style={styles.activityContent}>
                        <Text style={styles.activityDescription}>
                          {activity.description}
                        </Text>
                        <Text style={styles.activityTime}>
                          {new Date(activity.timestamp).toLocaleDateString()}
                        </Text>
                      </View>
                      <View style={styles.activityReward}>
                        <Text style={styles.activityPoints}>
                          +{activity.points}
                        </Text>
                        <Ionicons name="star" size={14} color="#f59e0b" />
                      </View>
                    </View>
                  ))}
              </View>
            </View>
          )}

          {activeTab === "badges" && (
            <View style={styles.content}>
              {/* Badge Progress Summary */}
              <View style={styles.badgeProgressCard}>
                <View style={styles.badgeProgressHeader}>
                  <View style={styles.badgeProgressIcon}>
                    <Ionicons name="trophy" size={28} color="#f59e0b" />
                  </View>
                  <View style={styles.badgeProgressInfo}>
                    <Text style={styles.badgeProgressTitle}>
                      Badge Collection
                    </Text>
                    <Text style={styles.badgeProgressSubtitle}>
                      {analytics.badgesEarned} of 12 earned
                    </Text>
                  </View>
                  <View style={styles.badgeProgressPercent}>
                    <Text style={styles.badgeProgressPercentText}>
                      {Math.round((analytics.badgesEarned / 12) * 100)}%
                    </Text>
                  </View>
                </View>
                <View style={styles.badgeProgressBarContainer}>
                  <View
                    style={[
                      styles.badgeProgressBar,
                      { width: `${(analytics.badgesEarned / 12) * 100}%` },
                    ]}
                  />
                </View>
              </View>

              {/* Achievement Badges */}
              <Text style={styles.categoryTitle}>🏆 Achievement Badges</Text>
              <View style={styles.badgesGrid}>
                {getBadgesList()
                  .slice(0, 6)
                  .map((badge, index) => {
                    const isEarned = analytics.earnedBadgeIds?.includes(badge.id) || false;
                    return (
                      <View
                        key={index}
                        style={[
                          styles.badgeCard,
                          isEarned && styles.badgeCardEarned,
                        ]}
                      >
                        <View
                          style={[
                            styles.badgeIconContainer,
                            isEarned && styles.badgeIconEarned,
                          ]}
                        >
                          <Ionicons
                            name={badge.icon}
                            size={36}
                            color={isEarned ? badge.color : "#cbd5e1"}
                          />
                        </View>
                        <Text
                          style={[
                            styles.badgeName,
                            isEarned && styles.badgeNameEarned,
                          ]}
                        >
                          {badge.name}
                        </Text>
                        <Text
                          style={[
                            styles.badgeDescription,
                            isEarned && styles.badgeDescriptionEarned,
                          ]}
                        >
                          {badge.description}
                        </Text>
                        {isEarned ? (
                          <View style={styles.badgeEarnedTag}>
                            <Ionicons
                              name="checkmark-circle"
                              size={14}
                              color="#10b981"
                            />
                            <Text style={styles.badgeEarnedText}>Earned</Text>
                          </View>
                        ) : (
                          <View style={styles.badgeLockedTag}>
                            <Ionicons
                              name="lock-closed"
                              size={12}
                              color="#94a3b8"
                            />
                            <Text style={styles.badgeLockedText}>Locked</Text>
                          </View>
                        )}
                      </View>
                    );
                  })}
              </View>

              {/* Milestone Badges */}
              <Text style={styles.categoryTitle}>🎯 Milestone Badges</Text>
              <View style={styles.badgesGrid}>
                {getBadgesList()
                  .slice(6, 12)
                  .map((badge, index) => {
                    const isEarned = analytics.earnedBadgeIds?.includes(badge.id) || false;
                    return (
                      <View
                        key={index + 6}
                        style={[
                          styles.badgeCard,
                          isEarned && styles.badgeCardEarned,
                        ]}
                      >
                        <View
                          style={[
                            styles.badgeIconContainer,
                            isEarned && styles.badgeIconEarned,
                          ]}
                        >
                          <Ionicons
                            name={badge.icon}
                            size={36}
                            color={isEarned ? badge.color : "#cbd5e1"}
                          />
                        </View>
                        <Text
                          style={[
                            styles.badgeName,
                            isEarned && styles.badgeNameEarned,
                          ]}
                        >
                          {badge.name}
                        </Text>
                        <Text
                          style={[
                            styles.badgeDescription,
                            isEarned && styles.badgeDescriptionEarned,
                          ]}
                        >
                          {badge.description}
                        </Text>
                        {isEarned ? (
                          <View style={styles.badgeEarnedTag}>
                            <Ionicons
                              name="checkmark-circle"
                              size={14}
                              color="#10b981"
                            />
                            <Text style={styles.badgeEarnedText}>Earned</Text>
                          </View>
                        ) : (
                          <View style={styles.badgeLockedTag}>
                            <Ionicons
                              name="lock-closed"
                              size={12}
                              color="#94a3b8"
                            />
                            <Text style={styles.badgeLockedText}>Locked</Text>
                          </View>
                        )}
                      </View>
                    );
                  })}
              </View>
            </View>
          )}

          {activeTab === "leaderboard" && (
            <View style={styles.content}>
              {/* Your Rank Card - Enhanced */}
              <View style={styles.yourRankCard}>
                <View style={styles.yourRankHeader}>
                  <View style={styles.yourRankIconContainer}>
                    <Ionicons name="trophy" size={32} color="#f59e0b" />
                  </View>
                  <View style={styles.yourRankInfo}>
                    <Text style={styles.yourRankLabel}>Your Global Rank</Text>
                    <Text style={styles.yourRankValue}>#{userRank}</Text>
                  </View>
                </View>
                <View style={styles.yourRankStats}>
                  <View style={styles.yourRankStatItem}>
                    <Ionicons name="star" size={18} color="#f59e0b" />
                    <Text style={styles.yourRankStatValue}>
                      {analytics.totalPoints}
                    </Text>
                    <Text style={styles.yourRankStatLabel}>Points</Text>
                  </View>
                  <View style={styles.yourRankDivider} />
                  <View style={styles.yourRankStatItem}>
                    <Ionicons name="trending-up" size={18} color="#1392ec" />
                    <Text style={styles.yourRankStatValue}>
                      Lv {analytics.level}
                    </Text>
                    <Text style={styles.yourRankStatLabel}>Level</Text>
                  </View>
                  <View style={styles.yourRankDivider} />
                  <View style={styles.yourRankStatItem}>
                    <Ionicons name="flame" size={18} color="#ef4444" />
                    <Text style={styles.yourRankStatValue}>
                      {analytics.currentStreak}
                    </Text>
                    <Text style={styles.yourRankStatLabel}>Streak</Text>
                  </View>
                </View>
                <View style={styles.yourRankFooter}>
                  <Ionicons name="arrow-up" size={16} color="#10b981" />
                  <Text style={styles.yourRankFooterText}>
                    Keep learning to climb the leaderboard!
                  </Text>
                </View>
              </View>

              {/* Top 3 Podium */}
              {leaderboard.length >= 3 && (
                <View style={styles.podiumContainer}>
                  <Text style={styles.podiumTitle}>🏆 Top Performers</Text>
                  <View style={styles.podium}>
                    {/* 2nd Place */}
                    <View style={styles.podiumPlace}>
                      <View style={[styles.podiumAvatar, styles.podiumAvatar2]}>
                        <Ionicons name="person" size={28} color="#ffffff" />
                      </View>
                      <View style={[styles.podiumRank, styles.podiumRank2]}>
                        <Ionicons name="trophy" size={20} color="#94a3b8" />
                        <Text style={styles.podiumRankText}>2</Text>
                      </View>
                      <Text style={styles.podiumName}>Student 2</Text>
                      <Text style={styles.podiumPoints}>
                        {leaderboard[1]?.totalPoints || 0} pts
                      </Text>
                      <View style={[styles.podiumBar, styles.podiumBar2]} />
                    </View>

                    {/* 1st Place */}
                    <View style={[styles.podiumPlace, styles.podiumPlace1]}>
                      <View style={[styles.podiumAvatar, styles.podiumAvatar1]}>
                        <Ionicons name="person" size={32} color="#ffffff" />
                        <View style={styles.crownIcon}>
                          <Ionicons name="star" size={16} color="#f59e0b" />
                        </View>
                      </View>
                      <View style={[styles.podiumRank, styles.podiumRank1]}>
                        <Ionicons name="trophy" size={24} color="#f59e0b" />
                        <Text style={styles.podiumRankText}>1</Text>
                      </View>
                      <Text style={styles.podiumName}>Student 1</Text>
                      <Text style={styles.podiumPoints}>
                        {leaderboard[0]?.totalPoints || 0} pts
                      </Text>
                      <View style={[styles.podiumBar, styles.podiumBar1]} />
                    </View>

                    {/* 3rd Place */}
                    <View style={styles.podiumPlace}>
                      <View style={[styles.podiumAvatar, styles.podiumAvatar3]}>
                        <Ionicons name="person" size={28} color="#ffffff" />
                      </View>
                      <View style={[styles.podiumRank, styles.podiumRank3]}>
                        <Ionicons name="trophy" size={20} color="#cd7f32" />
                        <Text style={styles.podiumRankText}>3</Text>
                      </View>
                      <Text style={styles.podiumName}>Student 3</Text>
                      <Text style={styles.podiumPoints}>
                        {leaderboard[2]?.totalPoints || 0} pts
                      </Text>
                      <View style={[styles.podiumBar, styles.podiumBar3]} />
                    </View>
                  </View>
                </View>
              )}

              {/* Rest of Leaderboard */}
              {leaderboard.length > 3 && (
                <>
                  <Text style={styles.categoryTitle}>📊 Full Rankings</Text>
                  {leaderboard.slice(3).map((entry, index) => (
                    <View key={index + 3} style={styles.leaderboardItem}>
                      <View style={styles.leaderboardRank}>
                        <Text style={styles.leaderboardRankText}>
                          #{index + 4}
                        </Text>
                      </View>
                      <View style={styles.leaderboardAvatar}>
                        <Ionicons name="person" size={20} color="#64748b" />
                      </View>
                      <View style={styles.leaderboardContent}>
                        <Text style={styles.leaderboardName}>
                          Student {index + 4}
                        </Text>
                        <View style={styles.leaderboardStats}>
                          <Ionicons name="star" size={14} color="#f59e0b" />
                          <Text style={styles.leaderboardPoints}>
                            {entry.totalPoints} pts
                          </Text>
                          <Text style={styles.leaderboardDivider}>•</Text>
                          <Text style={styles.leaderboardLevel}>
                            Lv {entry.level}
                          </Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </>
              )}

              {/* Empty State */}
              {leaderboard.length === 0 && (
                <View style={styles.emptyState}>
                  <Ionicons name="people-outline" size={64} color="#cbd5e1" />
                  <Text style={styles.emptyStateTitle}>No Rankings Yet</Text>
                  <Text style={styles.emptyStateText}>
                    Complete quizzes and lessons to appear on the leaderboard!
                  </Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.bottomPadding} />
        </ScrollView>
      </View>
    </>
  );
}

// Helper function to calculate streaks
function calculateStreaks(activityHistory: any[]) {
  if (!activityHistory || activityHistory.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const sorted = [...activityHistory].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < sorted.length; i++) {
    const activityDate = new Date(sorted[i].date);
    activityDate.setHours(0, 0, 0, 0);
    
    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);
    
    if (activityDate.getTime() === expectedDate.getTime()) {
      currentStreak++;
    } else {
      break;
    }
  }

  for (let i = 0; i < sorted.length; i++) {
    if (i === 0) {
      tempStreak = 1;
    } else {
      const prevDate = new Date(sorted[i - 1].date);
      const currDate = new Date(sorted[i].date);
      const diffDays = Math.floor((prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        tempStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak);

  return { currentStreak, longestStreak };
}

async function updateActivityHistory() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const activityHistoryStr = await AsyncStorage.getItem("activityHistory");
    const activityHistory = activityHistoryStr ? JSON.parse(activityHistoryStr) : [];
    
    const todayExists = activityHistory.some((a: any) => a.date === today);
    
    if (!todayExists) {
      activityHistory.push({ date: today, active: true });
      await AsyncStorage.setItem("activityHistory", JSON.stringify(activityHistory));
    }
  } catch (error) {
    // Silent error
  }
}

function calculateDailyActivity(quizResults: any[], activityHistory: any[]) {
  const dailyActivity = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const quizzesOnDay = quizResults.filter((r: any) => {
      const quizDate = new Date(r.timestamp).toISOString().split('T')[0];
      return quizDate === dateStr;
    });
    
    const points = quizzesOnDay.reduce((sum: number, r: any) => {
      const score = r.score || 0;
      if (score >= 90) return sum + 100;
      if (score >= 80) return sum + 75;
      if (score >= 70) return sum + 50;
      if (score >= 60) return sum + 30;
      return sum;
    }, 0);
    
    dailyActivity.push({
      date: dateStr,
      points,
      quizzes: quizzesOnDay.length,
    });
  }
  
  return dailyActivity;
}

function calculateEarnedBadges(stats: {
  totalLessons: number;
  totalTests: number;
  currentStreak: number;
  longestStreak: number;
  perfectScores: number;
  level: number;
  totalPoints: number;
}) {
  const earnedBadges = [];
  
  if (stats.totalLessons >= 1 || stats.totalTests >= 1) earnedBadges.push(0);
  if (stats.totalTests >= 5) earnedBadges.push(1);
  if (stats.currentStreak >= 7 || stats.longestStreak >= 7) earnedBadges.push(2);
  if (stats.perfectScores >= 1) earnedBadges.push(3);
  if (stats.currentStreak >= 30 || stats.longestStreak >= 30) earnedBadges.push(4);
  if (stats.level >= 10) earnedBadges.push(5);
  if (stats.totalLessons >= 100) earnedBadges.push(6);
  if (stats.perfectScores >= 10) earnedBadges.push(7);
  if (stats.currentStreak >= 100 || stats.longestStreak >= 100) earnedBadges.push(8);
  if (stats.level >= 25) earnedBadges.push(9);
  if (stats.totalPoints >= 1000) earnedBadges.push(10);
  
  return earnedBadges;
}

function getBadgesList() {
  return [
    { id: 0, name: "First Steps", description: "Complete first lesson", icon: "footsteps", color: "#1392ec" },
    { id: 1, name: "Quick Learner", description: "Pass 5 quizzes", icon: "flash", color: "#f59e0b" },
    { id: 2, name: "Dedicated", description: "7 day streak", icon: "flame", color: "#ef4444" },
    { id: 3, name: "Scholar", description: "Score 90%+ on test", icon: "school", color: "#8b5cf6" },
    { id: 4, name: "Consistent", description: "30 day streak", icon: "calendar", color: "#10b981" },
    { id: 5, name: "Expert", description: "Reach Level 10", icon: "star", color: "#f59e0b" },
    { id: 6, name: "Century", description: "100 lessons completed", icon: "book", color: "#1392ec" },
    { id: 7, name: "Perfectionist", description: "10 perfect scores", icon: "checkmark-circle", color: "#10b981" },
    { id: 8, name: "Marathon", description: "100 day streak", icon: "trophy", color: "#ef4444" },
    { id: 9, name: "Master", description: "Reach Level 25", icon: "ribbon", color: "#8b5cf6" },
    { id: 10, name: "Legend", description: "1000 total points", icon: "diamond", color: "#ec4899" },
    { id: 11, name: "Champion", description: "Top 10 leaderboard", icon: "medal", color: "#f59e0b" },
  ];
}

function getActivityIcon(type: string): any {
  switch (type) {
    case "lesson_completed":
      return "book";
    case "test_passed":
      return "checkmark-circle";
    case "badge_earned":
      return "medal";
    case "streak_milestone":
      return "flame";
    default:
      return "star";
  }
}

function getActivityColor(type: string) {
  switch (type) {
    case "lesson_completed":
      return { backgroundColor: "#1392ec" };
    case "test_passed":
      return { backgroundColor: "#10b981" };
    case "badge_earned":
      return { backgroundColor: "#f59e0b" };
    case "streak_milestone":
      return { backgroundColor: "#ef4444" };
    default:
      return { backgroundColor: "#64748b" };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#64748b",
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#64748b",
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#1392ec",
  },
  tabText: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#1392ec",
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  levelCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  levelHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  levelIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#fef3c7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  levelInfo: {
    flex: 1,
  },
  levelTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    letterSpacing: 0.3,
  },
  levelSubtitle: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "600",
    marginTop: 2,
  },
  rankBadge: {
    backgroundColor: "#1392ec",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  rankText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: 0.5,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#1392ec",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
    textAlign: "center",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  statCard: {
    width: (width - 48) / 3,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "600",
    textAlign: "center",
  },
  chartCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 16,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 120,
  },
  chartBar: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  chartBarContainer: {
    width: "70%",
    height: 100,
    backgroundColor: "#f1f5f9",
    borderRadius: 4,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  chartBarFill: {
    width: "100%",
    backgroundColor: "#1392ec",
    borderRadius: 4,
  },
  chartLabel: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "600",
    marginTop: 8,
  },
  activitiesCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  activitiesTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityDescription: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: "#64748b",
  },
  activityReward: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  activityPoints: {
    fontSize: 14,
    fontWeight: "700",
    color: "#f59e0b",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 16,
  },
  badgesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  badgeCard: {
    width: (width - 48) / 3,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  badgeIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  badgeName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 4,
  },
  badgeStatus: {
    fontSize: 10,
    color: "#94a3b8",
    fontWeight: "600",
  },
  rankCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  rankTitle: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "600",
    marginBottom: 8,
  },
  rankValue: {
    fontSize: 48,
    fontWeight: "700",
    color: "#1392ec",
    marginBottom: 8,
  },
  rankSubtitle: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
  },
  leaderboardItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  leaderboardRank: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  leaderboardRankText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
  leaderboardContent: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  leaderboardStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  leaderboardPoints: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
  },
  leaderboardDivider: {
    fontSize: 13,
    color: "#cbd5e1",
  },
  leaderboardLevel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
  },
  bottomPadding: {
    height: 40,
  },
  // Badge Progress Card
  badgeProgressCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  badgeProgressHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  badgeProgressIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fef3c7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  badgeProgressInfo: {
    flex: 1,
  },
  badgeProgressTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 2,
  },
  badgeProgressSubtitle: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
  },
  badgeProgressPercent: {
    backgroundColor: "#1392ec",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeProgressPercentText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffffff",
  },
  badgeProgressBarContainer: {
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    overflow: "hidden",
  },
  badgeProgressBar: {
    height: "100%",
    backgroundColor: "#1392ec",
    borderRadius: 4,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 12,
    marginTop: 8,
  },
  badgeCardEarned: {
    borderColor: "#1392ec",
    borderWidth: 2,
    backgroundColor: "#f0f9ff",
  },
  badgeIconEarned: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#e2e8f0",
  },
  badgeNameEarned: {
    color: "#0f172a",
    fontWeight: "700",
  },
  badgeDescription: {
    fontSize: 11,
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 8,
  },
  badgeDescriptionEarned: {
    color: "#64748b",
  },
  badgeEarnedTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#dcfce7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeEarnedText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#10b981",
  },
  badgeLockedTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeLockedText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#94a3b8",
  },
  // Your Rank Card
  yourRankCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#1392ec",
  },
  yourRankHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  yourRankIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#fef3c7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  yourRankInfo: {
    flex: 1,
  },
  yourRankLabel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
    marginBottom: 4,
  },
  yourRankValue: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1392ec",
    letterSpacing: 0.5,
  },
  yourRankStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 12,
  },
  yourRankStatItem: {
    alignItems: "center",
    gap: 4,
  },
  yourRankStatValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
  yourRankStatLabel: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "600",
  },
  yourRankDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#e2e8f0",
  },
  yourRankFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "center",
  },
  yourRankFooterText: {
    fontSize: 13,
    color: "#10b981",
    fontWeight: "600",
  },
  // Podium
  podiumContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  podiumTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 20,
    textAlign: "center",
  },
  podium: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 8,
    paddingBottom: 16,
  },
  podiumPlace: {
    alignItems: "center",
    flex: 1,
  },
  podiumPlace1: {
    marginBottom: 20,
  },
  podiumAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#64748b",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  podiumAvatar1: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#f59e0b",
  },
  podiumAvatar2: {
    backgroundColor: "#94a3b8",
  },
  podiumAvatar3: {
    backgroundColor: "#cd7f32",
  },
  crownIcon: {
    position: "absolute",
    top: -8,
    right: -4,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 2,
  },
  podiumRank: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
  },
  podiumRank1: {
    transform: [{ scale: 1.2 }],
  },
  podiumRank2: {
    transform: [{ scale: 1.1 }],
  },
  podiumRank3: {
    transform: [{ scale: 1.1 }],
  },
  podiumRankText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
  podiumName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 2,
  },
  podiumPoints: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
    marginBottom: 8,
  },
  podiumBar: {
    width: "100%",
    backgroundColor: "#e2e8f0",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  podiumBar1: {
    height: 100,
    backgroundColor: "#fef3c7",
  },
  podiumBar2: {
    height: 80,
    backgroundColor: "#f1f5f9",
  },
  podiumBar3: {
    height: 60,
    backgroundColor: "#fef3c7",
  },
  // Leaderboard Updates
  leaderboardAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  // Empty State
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    paddingHorizontal: 32,
  },
});
