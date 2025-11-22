import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface Course {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  lessons: number;
  duration: string;
  level: string;
}

export default function CoursesScreen() {
  const router = useRouter();

  const allCourses: Course[] = [
    {
      id: '1',
      title: 'Science Stream',
      subtitle: 'PCM/PCB Options',
      icon: 'flask',
      color: '#1392ec',
      lessons: 45,
      duration: '6 months',
      level: 'Intermediate',
    },
    {
      id: '2',
      title: 'Commerce',
      subtitle: 'Business & Accounts',
      icon: 'calculator',
      color: '#10b981',
      lessons: 38,
      duration: '5 months',
      level: 'Beginner',
    },
    {
      id: '3',
      title: 'Arts',
      subtitle: 'Creative Fields',
      icon: 'color-palette',
      color: '#1392ec',
      lessons: 32,
      duration: '4 months',
      level: 'Beginner',
    },
    {
      id: '4',
      title: 'Engineering',
      subtitle: 'JEE/CET Guidance',
      icon: 'construct',
      color: '#10b981',
      lessons: 52,
      duration: '8 months',
      level: 'Advanced',
    },
    {
      id: '5',
      title: 'Medical',
      subtitle: 'NEET Preparation',
      icon: 'medical',
      color: '#1392ec',
      lessons: 48,
      duration: '7 months',
      level: 'Advanced',
    },
    {
      id: '6',
      title: 'Professional Skills',
      subtitle: 'Soft Skills & Communication',
      icon: 'people',
      color: '#10b981',
      lessons: 24,
      duration: '3 months',
      level: 'Beginner',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Courses</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {allCourses.map((course, index) => (
          <TouchableOpacity
            key={course.id}
            style={[styles.card, { borderLeftColor: course.color }]}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: `${course.color}15` }]}>
              <Ionicons name={course.icon as any} size={28} color={course.color} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseSubtitle}>{course.subtitle}</Text>
              
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="book-outline" size={16} color="#64748b" />
                  <Text style={styles.infoText}>{course.lessons} lessons</Text>
                </View>
                <View style={styles.infoItem}>
                  <Ionicons name="time-outline" size={16} color="#64748b" />
                  <Text style={styles.infoText}>{course.duration}</Text>
                </View>
              </View>

              <View style={styles.levelTag}>
                <Text style={styles.levelText}>{course.level}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748b" />
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  courseSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#64748b',
  },
  levelTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  levelText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
  },
});
