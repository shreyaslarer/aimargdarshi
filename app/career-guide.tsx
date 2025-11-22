import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Linking,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../services/api';

interface Career {
  id: string;
  title: string;
  stream: string[];
  sector: string;
  salaryRange: string;
  education: string;
  duration: string;
  entranceExams: string[];
  skills: string[];
  demand: string;
  icon: string;
  color: string;
  description: string;
  dayInLife: string;
  careerPath: string;
  topColleges: string[];
  topCompanies: string[];
  workEnvironment: string;
  isPopular?: boolean;
}

export default function CareerGuideScreen() {
  const router = useRouter();
  const [careers, setCareers] = useState<Career[]>([]);
  const [recommended, setRecommended] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStream, setSelectedStream] = useState('All');
  const [selectedDemand, setSelectedDemand] = useState('All');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState({ stream: '' });

  useEffect(() => {
    loadUserProfile();
    fetchRecommended();
    fetchCareers();
  }, []);

  useEffect(() => {
    fetchCareers();
  }, [selectedStream, selectedDemand, searchQuery]);

  const loadUserProfile = async () => {
    try {
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      
      if (resultStr) {
        const result = JSON.parse(resultStr);
        setUserProfile({
          stream: result.topCategory || 'Science',
        });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const fetchRecommended = async () => {
    try {
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      
      let params = '?stream=Science';
      if (resultStr) {
        const result = JSON.parse(resultStr);
        params = `?stream=${result.topCategory || 'Science'}`;
      }
      
      const url = `${API_URL}/careers/recommended${params}`;
      console.log('Fetching recommended careers from:', url);
      
      // Add timeout using Promise.race
      const fetchPromise = fetch(url);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 2000)
      );
      
      const response = await Promise.race([fetchPromise, timeoutPromise]) as Response;
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setRecommended(data.careers);
      }
    } catch (error) {
      console.error('Error fetching recommended careers:', error);
      // Set empty array to stop loading
      setRecommended([]);
    }
  };

  const fetchCareers = async () => {
    try {
      setLoading(true);
      let params = '?';
      
      if (selectedStream !== 'All') params += `stream=${selectedStream}&`;
      if (selectedDemand !== 'All') params += `demand=${selectedDemand}&`;
      if (searchQuery) params += `search=${searchQuery}&`;
      
      const url = `${API_URL}/careers${params}`;
      console.log('Fetching careers from:', url);
      
      // Add timeout using Promise.race
      const fetchPromise = fetch(url);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 2000)
      );
      
      const response = await Promise.race([fetchPromise, timeoutPromise]) as Response;
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setCareers(data.careers);
        console.log(`✅ Loaded ${data.careers.length} careers`);
      }
    } catch (error) {
      console.error('Error fetching careers:', error);
      // Set empty array to stop loading
      setCareers([]);
    } finally {
      setLoading(false);
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#64748b';
      default: return '#64748b';
    }
  };

  const renderRecommendedCard = (career: Career) => {
    return (
      <TouchableOpacity 
        key={career.id} 
        style={styles.recommendedCard}
        onPress={() => setExpandedCard(expandedCard === career.id ? null : career.id)}
        activeOpacity={0.7}
      >
        <View style={styles.recommendedBadge}>
          <Ionicons name="star" size={12} color="#f59e0b" />
          <Text style={styles.recommendedBadgeText}>Perfect Match</Text>
        </View>
        
        <View style={[styles.recommendedIconBox, { backgroundColor: `${career.color}15` }]}>
          <Ionicons name={career.icon as any} size={28} color={career.color} />
        </View>
        
        <Text style={styles.recommendedTitle} numberOfLines={2}>{career.title}</Text>
        <Text style={styles.recommendedSector} numberOfLines={1}>{career.sector}</Text>
        
        <View style={styles.recommendedSalaryBox}>
          <Ionicons name="cash" size={16} color="#10b981" />
          <Text style={styles.recommendedSalary}>{career.salaryRange}</Text>
        </View>
        
        <View style={styles.recommendedDivider} />
        
        <View style={styles.recommendedFooter}>
          <View style={[styles.demandBadge, { backgroundColor: `${getDemandColor(career.demand)}15` }]}>
            <Text style={[styles.demandText, { color: getDemandColor(career.demand) }]}>
              {career.demand} Demand
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748b" />
        </View>
      </TouchableOpacity>
    );
  };

  const renderCareerCard = (career: Career) => {
    const isExpanded = expandedCard === career.id;
    
    return (
      <View key={career.id} style={styles.card}>
        {/* Career Header with Icon */}
        <View style={[styles.careerHeader, { backgroundColor: `${career.color}08` }]}>
          <View style={[styles.careerIconContainer, { backgroundColor: career.color }]}>
            <Ionicons name={career.icon as any} size={32} color="#ffffff" />
          </View>
          <View style={styles.careerHeaderInfo}>
            <Text style={styles.careerTitle}>{career.title}</Text>
            <Text style={styles.careerSector}>{career.sector}</Text>
          </View>
        </View>
        
        {/* Salary Highlight */}
        <View style={styles.salaryHighlight}>
          <View style={styles.salaryLeft}>
            <Ionicons name="cash" size={20} color="#10b981" />
            <View>
              <Text style={styles.salaryLabel}>Average Salary</Text>
              <Text style={styles.salaryValue}>{career.salaryRange}</Text>
            </View>
          </View>
          <View style={[styles.demandBadge, { backgroundColor: `${getDemandColor(career.demand)}15` }]}>
            <Ionicons name="trending-up" size={14} color={getDemandColor(career.demand)} />
            <Text style={[styles.demandText, { color: getDemandColor(career.demand) }]}>
              {career.demand}
            </Text>
          </View>
        </View>
        
        {/* Key Info Boxes */}
        <View style={styles.keyInfoContainer}>
          <View style={styles.keyInfoBox}>
            <Ionicons name="school" size={18} color="#1392ec" />
            <View style={styles.keyInfoContent}>
              <Text style={styles.keyInfoLabel}>Education</Text>
              <Text style={styles.keyInfoValue} numberOfLines={1}>{career.education}</Text>
            </View>
          </View>
          
          <View style={styles.keyInfoBox}>
            <Ionicons name="time" size={18} color="#8b5cf6" />
            <View style={styles.keyInfoContent}>
              <Text style={styles.keyInfoLabel}>Duration</Text>
              <Text style={styles.keyInfoValue}>{career.duration}</Text>
            </View>
          </View>
        </View>
        
        {/* Entrance Exams */}
        {!isExpanded && career.entranceExams.length > 0 && (
          <View style={styles.examsPreview}>
            <View style={styles.examsHeader}>
              <Ionicons name="document-text" size={16} color="#f59e0b" />
              <Text style={styles.examsHeaderText}>Entrance Exams</Text>
            </View>
            <Text style={styles.examsText} numberOfLines={1}>
              {career.entranceExams.join(', ')}
            </Text>
          </View>
        )}
        
        {/* Expanded Details */}
        {isExpanded && (
          <View style={styles.expandedContent}>
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="information-circle" size={18} color="#1392ec" />
                <Text style={styles.detailTitle}>What You'll Do</Text>
              </View>
              <Text style={styles.detailText}>{career.description}</Text>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="document-text" size={18} color="#f59e0b" />
                <Text style={styles.detailTitle}>Entrance Exams Required</Text>
              </View>
              <View style={styles.examTags}>
                {career.entranceExams.map((exam, idx) => (
                  <View key={idx} style={styles.examTag}>
                    <Text style={styles.examTagText}>{exam}</Text>
                  </View>
                ))}
              </View>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="flash" size={18} color="#ef4444" />
                <Text style={styles.detailTitle}>Skills You Need</Text>
              </View>
              <View style={styles.skillTags}>
                {career.skills.map((skill, idx) => (
                  <View key={idx} style={styles.skillTag}>
                    <Text style={styles.skillTagText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="school" size={18} color="#8b5cf6" />
                <Text style={styles.detailTitle}>Top Colleges</Text>
              </View>
              <Text style={styles.detailText}>{career.topColleges.join(', ')}</Text>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="business" size={18} color="#10b981" />
                <Text style={styles.detailTitle}>Top Companies/Sectors</Text>
              </View>
              <Text style={styles.detailText}>{career.topCompanies.join(', ')}</Text>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="trending-up" size={18} color="#1392ec" />
                <Text style={styles.detailTitle}>Career Path</Text>
              </View>
              <Text style={styles.detailText}>{career.careerPath}</Text>
            </View>
          </View>
        )}
        
        {/* Action Button */}
        <View style={styles.cardActions}>
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => setExpandedCard(isExpanded ? null : career.id)}
          >
            <Ionicons 
              name={isExpanded ? 'chevron-up' : 'information-circle-outline'} 
              size={18} 
              color="#64748b" 
            />
            <Text style={styles.detailsButtonText}>
              {isExpanded ? 'Show Less' : 'Full Details'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.exploreButton, { backgroundColor: career.color }]}
            onPress={() => Linking.openURL(`https://www.google.com/search?q=${encodeURIComponent(career.title + ' career in India')}`)}
          >
            <Ionicons name="search" size={18} color="#ffffff" />
            <Text style={styles.exploreButtonText}>Explore More</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Career Guide</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search careers..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#94a3b8"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#94a3b8" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Recommended Section */}
        {recommended.length > 0 && (
          <View style={styles.recommendedSection}>
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionHeaderLeft}>
                <Ionicons name="star" size={22} color="#f59e0b" />
                <Text style={styles.sectionTitle}>Perfect For You</Text>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>
              Based on your {userProfile.stream} stream
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {recommended.map(career => renderRecommendedCard(career))}
            </ScrollView>
          </View>
        )}

        {/* Filter Chips */}
        <View style={styles.filterChipsSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterChipsContainer}>
            {['All', 'Science', 'Commerce', 'Arts'].map(stream => (
              <TouchableOpacity
                key={stream}
                style={[styles.filterChip, selectedStream === stream && styles.filterChipActive]}
                onPress={() => setSelectedStream(stream)}
              >
                <Text style={[styles.filterChipText, selectedStream === stream && styles.filterChipTextActive]}>
                  {stream}
                </Text>
              </TouchableOpacity>
            ))}
            
            {['High Demand', 'Medium Demand'].map(demand => {
              const demandValue = demand.split(' ')[0];
              return (
                <TouchableOpacity
                  key={demand}
                  style={[styles.filterChip, selectedDemand === demandValue && styles.filterChipActive]}
                  onPress={() => setSelectedDemand(selectedDemand === demandValue ? 'All' : demandValue)}
                >
                  <Text style={[styles.filterChipText, selectedDemand === demandValue && styles.filterChipTextActive]}>
                    {demand}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Careers List */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>All Careers</Text>
            <Text style={styles.listCount}>{careers.length}</Text>
          </View>
          
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1392ec" />
              <Text style={styles.loadingText}>Loading careers...</Text>
            </View>
          ) : careers.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="briefcase-outline" size={64} color="#cbd5e1" />
              <Text style={styles.emptyText}>No careers found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            </View>
          ) : (
            careers.map(career => renderCareerCard(career))
          )}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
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
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '500',
  },
  filterChipsSection: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  filterChipsContainer: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  filterChipActive: {
    backgroundColor: '#1392ec',
    borderColor: '#1392ec',
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  filterChipTextActive: {
    color: '#ffffff',
  },
  recommendedSection: {
    paddingVertical: 24,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#64748b',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  recommendedCard: {
    width: 240,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#fbbf24',
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  recommendedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 4,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  recommendedBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#d97706',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  recommendedIconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  recommendedTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    lineHeight: 22,
  },
  recommendedSector: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
    fontWeight: '500',
  },
  recommendedSalaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    padding: 10,
    borderRadius: 10,
    gap: 6,
    marginBottom: 12,
  },
  recommendedSalary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#15803d',
  },
  recommendedDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 12,
  },
  recommendedFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  demandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 4,
  },
  demandText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listSection: {
    paddingTop: 24,
    paddingHorizontal: 20,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  listCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 0,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: 'hidden',
  },
  careerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  careerIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  careerHeaderInfo: {
    flex: 1,
  },
  careerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  careerSector: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  salaryHighlight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f0fdf4',
    padding: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#bbf7d0',
  },
  salaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  salaryLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16a34a',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  salaryValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#15803d',
  },
  keyInfoContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  keyInfoBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  keyInfoContent: {
    flex: 1,
  },
  keyInfoLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  keyInfoValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
  },
  examsPreview: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  examsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  examsHeaderText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#f59e0b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  examsText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  expandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  detailBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  detailTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  detailText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  examTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  examTag: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  examTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#d97706',
  },
  skillTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillTag: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  skillTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#dc2626',
  },
  cardActions: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    gap: 6,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  detailsButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#475569',
  },
  exploreButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  exploreButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 6,
  },
  bottomPadding: {
    height: 40,
  },
});
