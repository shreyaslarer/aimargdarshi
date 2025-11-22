import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from '../hooks/useTranslation';

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  currentClass: string;
  interests: string[];
  selectedStream: string;
  photo?: string;
}

export default function ProfileScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const [profile, setProfile] = useState<UserProfile>({
    fullName: 'Student',
    email: 'student@example.com',
    phone: '+91 1234567890',
    currentClass: 'Class 10',
    interests: [],
    selectedStream: 'Not Selected',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      // Load user data
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        setProfile(prev => ({
          ...prev,
          fullName: user.fullName || 'Student',
          email: user.email || 'student@example.com',
          phone: user.phone || '+91 1234567890',
          currentClass: user.currentClass || 'Class 10',
        }));
      }

      // Load interests
      const interestsStr = await AsyncStorage.getItem('selectedInterests');
      if (interestsStr) {
        const interests = JSON.parse(interestsStr);
        setProfile(prev => ({ ...prev, interests }));
      }

      // Load stream from aptitude test
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      if (resultStr) {
        const result = JSON.parse(resultStr);
        setProfile(prev => ({ ...prev, selectedStream: result.topCategory || 'Not Selected' }));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing feature coming soon!');
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('isLoggedIn');
          router.replace('/login');
        },
      },
    ]);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getStreamIcon = (stream: string) => {
    const streamLower = stream.toLowerCase();
    if (streamLower.includes('science')) return 'flask';
    if (streamLower.includes('commerce')) return 'calculator';
    if (streamLower.includes('arts') || streamLower.includes('humanities')) return 'color-palette';
    if (streamLower.includes('vocational')) return 'construct';
    return 'school';
  };

  const getStreamColor = (stream: string) => {
    const streamLower = stream.toLowerCase();
    if (streamLower.includes('science')) return '#10b981';
    if (streamLower.includes('commerce')) return '#1392ec';
    if (streamLower.includes('arts') || streamLower.includes('humanities')) return '#8b5cf6';
    if (streamLower.includes('vocational')) return '#f59e0b';
    return '#64748b';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#ef4444" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header Card */}
        <View style={styles.profileCard}>
          {/* Profile Photo */}
          <View style={styles.photoContainer}>
            {profile.photo ? (
              <Image source={{ uri: profile.photo }} style={styles.photo} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.initials}>{getInitials(profile.fullName)}</Text>
              </View>
            )}
            <TouchableOpacity style={styles.cameraButton}>
              <Ionicons name="camera" size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {/* Name and Class */}
          <Text style={styles.name}>{profile.fullName}</Text>
          <View style={styles.classTag}>
            <Ionicons name="school-outline" size={16} color="#1392ec" />
            <Text style={styles.classText}>{profile.currentClass}</Text>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons name="mail" size={20} color="#1392ec" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{profile.email}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons name="call" size={20} color="#10b981" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>{profile.phone}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Selected Stream */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Selected Stream</Text>
          
          <View style={[styles.streamCard, { backgroundColor: `${getStreamColor(profile.selectedStream)}15` }]}>
            <View style={[styles.streamIcon, { backgroundColor: getStreamColor(profile.selectedStream) }]}>
              <Ionicons name={getStreamIcon(profile.selectedStream) as any} size={28} color="#ffffff" />
            </View>
            <View style={styles.streamInfo}>
              <Text style={styles.streamName}>{profile.selectedStream}</Text>
              <Text style={styles.streamSubtext}>Based on aptitude test results</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color={getStreamColor(profile.selectedStream)} />
          </View>
        </View>

        {/* Interests */}
        {profile.interests.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>My Interests</Text>
            
            <View style={styles.interestsContainer}>
              {profile.interests.map((interest, index) => (
                <View key={index} style={styles.interestChip}>
                  <Ionicons name="heart" size={14} color="#ef4444" />
                  <Text style={styles.interestText}>{interest}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personalized Recommendations</Text>
          
          <TouchableOpacity style={styles.recommendationCard} onPress={() => router.push('/colleges')}>
            <View style={styles.recommendationIcon}>
              <Ionicons name="school" size={24} color="#1392ec" />
            </View>
            <View style={styles.recommendationContent}>
              <Text style={styles.recommendationTitle}>Explore Colleges</Text>
              <Text style={styles.recommendationSubtext}>Find colleges matching your stream</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.recommendationCard} onPress={() => router.push('/scholarships')}>
            <View style={styles.recommendationIcon}>
              <Ionicons name="trophy" size={24} color="#10b981" />
            </View>
            <View style={styles.recommendationContent}>
              <Text style={styles.recommendationTitle}>Scholarships</Text>
              <Text style={styles.recommendationSubtext}>Apply for financial aid</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.recommendationCard} onPress={() => router.push('/career-guide')}>
            <View style={styles.recommendationIcon}>
              <Ionicons name="briefcase" size={24} color="#8b5cf6" />
            </View>
            <View style={styles.recommendationContent}>
              <Text style={styles.recommendationTitle}>Career Guidance</Text>
              <Text style={styles.recommendationSubtext}>Explore career paths</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        {/* Edit Profile Button */}
        <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
          <Ionicons name="create-outline" size={20} color="#ffffff" />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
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
  logoutButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  content: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  photoContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1392ec',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  classTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  classText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1392ec',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 16,
  },
  streamCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  streamIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  streamInfo: {
    flex: 1,
  },
  streamName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  streamSubtext: {
    fontSize: 13,
    color: '#64748b',
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  interestText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  recommendationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  recommendationIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  recommendationSubtext: {
    fontSize: 13,
    color: '#64748b',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1392ec',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  bottomPadding: {
    height: 32,
  },
});
