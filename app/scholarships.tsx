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

interface Scholarship {
  _id?: string;
  title: string;
  eligibility: string;
  benefits: string;
  deadline: string;
  applyLink: string;
  class: string[];
  stream: string[];
  type: string;
  amount: string;
  description: string;
  provider: string;
}

export default function ScholarshipsScreen() {
  const router = useRouter();
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [recommended, setRecommended] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedStream, setSelectedStream] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState({ currentClass: '', stream: '' });

  useEffect(() => {
    loadUserProfile();
    fetchRecommended();
    fetchScholarships();
  }, []);

  useEffect(() => {
    fetchScholarships();
  }, [selectedClass, selectedStream, selectedType, sortBy, searchQuery]);

  const loadUserProfile = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      
      if (userStr) {
        const user = JSON.parse(userStr);
        let stream = 'All';
        
        if (resultStr) {
          const result = JSON.parse(resultStr);
          stream = result.topCategory || 'All';
        }
        
        setUserProfile({
          currentClass: user.currentClass || '',
          stream,
        });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const fetchRecommended = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      
      let params = '';
      if (userStr) {
        const user = JSON.parse(userStr);
        params += `?currentClass=${user.currentClass || '10'}`;
        
        if (resultStr) {
          const result = JSON.parse(resultStr);
          params += `&stream=${result.topCategory || 'All'}`;
        }
      }
      
      const url = `${API_URL}/scholarships/recommended${params}`;
      console.log('Fetching recommended scholarships from:', url);
      
      // Fetch from backend with reasonable timeout
      const fetchPromise = fetch(url);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 5000)
      );
      
      const response = await Promise.race([fetchPromise, timeoutPromise]) as Response;
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setRecommended(data.scholarships);
        console.log('✅ Loaded recommended scholarships from database');
      }
    } catch (error) {
      console.error('Error fetching recommended scholarships:', error);
      // Use fallback data only if backend fails
      setRecommended(getFallbackScholarships().slice(0, 3));
      console.log('⚠️ Using offline recommended scholarships');
    }
  };

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      
      let params = `?sort=${sortBy}`;
      
      if (selectedClass !== 'All') params += `&class=${selectedClass}`;
      if (selectedStream !== 'All') params += `&stream=${selectedStream}`;
      if (selectedType !== 'All') params += `&type=${selectedType}`;
      if (searchQuery) params += `&search=${searchQuery}`;
      
      const url = `${API_URL}/scholarships${params}`;
      console.log('Fetching scholarships from:', url);
      
      // Fetch from backend with reasonable timeout
      const fetchPromise = fetch(url);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 5000)
      );
      
      const response = await Promise.race([fetchPromise, timeoutPromise]) as Response;
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setScholarships(data.scholarships);
        console.log(`✅ Loaded ${data.scholarships.length} real-time scholarships from database`);
      }
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      // Use fallback data only if backend fails
      setScholarships(getFallbackScholarships());
      console.log('⚠️ Using offline scholarship data');
    } finally {
      setLoading(false);
    }
  };

  const getFallbackScholarships = (): Scholarship[] => {
    return [
      {
        title: 'National Means-cum-Merit Scholarship',
        eligibility: 'Class 10-12 students with family income < ₹3.5 lakh/year',
        benefits: '₹12,000 per year',
        deadline: '31st March 2026',
        applyLink: 'https://scholarships.gov.in/',
        class: ['10', '11', '12'],
        stream: ['All'],
        type: 'Merit-based',
        amount: '₹12,000/year',
        description: 'Central government scholarship for meritorious students from economically weaker sections.',
        provider: 'Ministry of Education, Govt. of India'
      },
      {
        title: 'Post Matric Scholarship for SC/ST',
        eligibility: 'SC/ST students pursuing post-matric education',
        benefits: 'Full tuition fees + maintenance allowance',
        deadline: '30th November 2025',
        applyLink: 'https://scholarships.gov.in/',
        class: ['11', '12'],
        stream: ['All'],
        type: 'Need-based',
        amount: 'Full tuition + ₹1,000/month',
        description: 'Financial assistance for SC/ST students for post-matriculation studies.',
        provider: 'Ministry of Social Justice'
      },
      {
        title: 'INSPIRE Scholarship',
        eligibility: 'Top 1% students in Class 12 board exams pursuing Science',
        benefits: '₹80,000 per year',
        deadline: '15th August 2026',
        applyLink: 'https://online-inspire.gov.in/',
        class: ['12'],
        stream: ['Science'],
        type: 'Merit-based',
        amount: '₹80,000/year',
        description: 'Scholarship for talented students pursuing natural and basic sciences.',
        provider: 'Department of Science & Technology'
      },
      {
        title: 'Pre-Matric Scholarship for Minorities',
        eligibility: 'Minority community students in Class 9-10',
        benefits: '₹5,000 per year',
        deadline: '31st December 2025',
        applyLink: 'https://scholarships.gov.in/',
        class: ['9', '10'],
        stream: ['All'],
        type: 'Need-based',
        amount: '₹5,000/year',
        description: 'Financial support for minority students at pre-matric level.',
        provider: 'Ministry of Minority Affairs'
      },
      {
        title: 'Pragati Scholarship for Girls',
        eligibility: 'Girl students pursuing technical education',
        benefits: '₹50,000 per year',
        deadline: '28th February 2026',
        applyLink: 'https://www.aicte-india.org/',
        class: ['12'],
        stream: ['Science', 'Vocational'],
        type: 'Merit-based',
        amount: '₹50,000/year',
        description: 'Scholarship to encourage girls to pursue technical education.',
        provider: 'AICTE'
      },
      {
        title: 'Central Sector Scheme',
        eligibility: 'Students with family income < ₹8 lakh/year',
        benefits: '₹20,000 per year',
        deadline: '31st October 2025',
        applyLink: 'https://scholarships.gov.in/',
        class: ['11', '12'],
        stream: ['All'],
        type: 'Merit-cum-Need',
        amount: '₹20,000/year',
        description: 'Merit-cum-means scholarship for students from economically weaker sections.',
        provider: 'Ministry of Education'
      },
      {
        title: 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
        eligibility: 'Students with aptitude in Science',
        benefits: '₹7,000/month + Annual Grant',
        deadline: '31st July 2026',
        applyLink: 'http://kvpy.iisc.ernet.in/',
        class: ['11', '12'],
        stream: ['Science'],
        type: 'Merit-based',
        amount: '₹84,000/year + grants',
        description: 'Fellowship program for students with research aptitude in basic sciences.',
        provider: 'Indian Institute of Science'
      },
      {
        title: 'Swami Vivekananda Merit-cum-Means Scholarship',
        eligibility: 'Students from West Bengal with good academic record',
        benefits: '₹1,000-2,500/month',
        deadline: '30th September 2025',
        applyLink: 'https://svmcm.wbhed.gov.in/',
        class: ['11', '12'],
        stream: ['All'],
        type: 'Merit-cum-Need',
        amount: '₹12,000-30,000/year',
        description: 'State scholarship for meritorious students from economically weaker sections.',
        provider: 'Govt. of West Bengal'
      }
    ];
  };

  const handleApply = (link: string) => {
    Linking.openURL(link);
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const renderRecommendedCard = (scholarship: Scholarship) => {
    const scholarshipId = scholarship._id || scholarship.title;
    const daysLeft = getDaysLeft(scholarship.deadline);
    
    return (
      <TouchableOpacity 
        key={scholarshipId} 
        style={styles.recommendedCard}
        onPress={() => handleApply(scholarship.applyLink)}
        activeOpacity={0.7}
      >
        <View style={styles.recommendedBadge}>
          <Ionicons name="star" size={12} color="#f59e0b" />
          <Text style={styles.recommendedBadgeText}>Best Match</Text>
        </View>
        
        <View style={styles.recommendedAmountBox}>
          <Ionicons name="cash" size={20} color="#10b981" />
          <Text style={styles.recommendedAmount}>{scholarship.amount}</Text>
        </View>
        
        <Text style={styles.recommendedTitle} numberOfLines={2}>{scholarship.title}</Text>
        <Text style={styles.recommendedProvider} numberOfLines={1}>{scholarship.provider}</Text>
        
        <View style={styles.recommendedDivider} />
        
        <View style={styles.recommendedFooter}>
          <View style={styles.recommendedDeadline}>
            <Ionicons name="time" size={14} color="#ef4444" />
            <Text style={styles.recommendedDeadlineText}>{daysLeft} days</Text>
          </View>
          <View style={styles.recommendedApplyButton}>
            <Text style={styles.recommendedApplyText}>Apply</Text>
            <Ionicons name="arrow-forward" size={14} color="#1392ec" />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderScholarshipCard = (scholarship: Scholarship) => {
    const scholarshipId = scholarship._id || scholarship.title;
    const isExpanded = expandedCard === scholarshipId;
    const daysLeft = getDaysLeft(scholarship.deadline);
    const isUrgent = daysLeft > 0 && daysLeft <= 30;
    
    return (
      <View key={scholarshipId} style={[styles.card, isUrgent && styles.cardUrgent]}>
        {/* Urgent Banner */}
        {isUrgent && (
          <View style={styles.urgentBanner}>
            <Ionicons name="time" size={14} color="#dc2626" />
            <Text style={styles.urgentBannerText}>Only {daysLeft} days left to apply!</Text>
          </View>
        )}
        
        {/* Amount Highlight - Most Important */}
        <View style={styles.amountHighlight}>
          <View style={styles.amountIconContainer}>
            <Ionicons name="cash" size={24} color="#10b981" />
          </View>
          <View style={styles.amountInfo}>
            <Text style={styles.amountLabel}>Scholarship Amount</Text>
            <Text style={styles.amountValue}>{scholarship.amount}</Text>
          </View>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{scholarship.type}</Text>
          </View>
        </View>
        
        {/* Title & Provider */}
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{scholarship.title}</Text>
          <View style={styles.providerRow}>
            <Ionicons name="business" size={14} color="#64748b" />
            <Text style={styles.cardProvider}>{scholarship.provider}</Text>
          </View>
        </View>
        
        {/* Key Info Boxes */}
        <View style={styles.keyInfoContainer}>
          <View style={styles.keyInfoBox}>
            <Ionicons name="calendar" size={18} color="#1392ec" />
            <View style={styles.keyInfoContent}>
              <Text style={styles.keyInfoLabel}>Deadline</Text>
              <Text style={styles.keyInfoValue}>{formatDeadline(scholarship.deadline)}</Text>
            </View>
          </View>
          
          <View style={styles.keyInfoBox}>
            <Ionicons name="school" size={18} color="#8b5cf6" />
            <View style={styles.keyInfoContent}>
              <Text style={styles.keyInfoLabel}>For Classes</Text>
              <Text style={styles.keyInfoValue}>{scholarship.class.join(', ')}</Text>
            </View>
          </View>
        </View>
        
        {/* Eligibility Preview */}
        {!isExpanded && (
          <View style={styles.eligibilityPreview}>
            <View style={styles.eligibilityHeader}>
              <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              <Text style={styles.eligibilityHeaderText}>Who can apply?</Text>
            </View>
            <Text style={styles.eligibilityText} numberOfLines={2}>{scholarship.eligibility}</Text>
          </View>
        )}
        
        {/* Expanded Details */}
        {isExpanded && (
          <View style={styles.expandedContent}>
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="checkmark-circle" size={18} color="#10b981" />
                <Text style={styles.detailTitle}>Eligibility Criteria</Text>
              </View>
              <Text style={styles.detailText}>{scholarship.eligibility}</Text>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="gift" size={18} color="#f59e0b" />
                <Text style={styles.detailTitle}>Benefits You'll Get</Text>
              </View>
              <Text style={styles.detailText}>{scholarship.benefits}</Text>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="information-circle" size={18} color="#1392ec" />
                <Text style={styles.detailTitle}>About This Scholarship</Text>
              </View>
              <Text style={styles.detailText}>{scholarship.description}</Text>
            </View>
            
            <View style={styles.streamsBox}>
              <Text style={styles.streamsLabel}>Eligible Streams:</Text>
              <View style={styles.streamTags}>
                {scholarship.stream.map((stream, idx) => (
                  <View key={idx} style={styles.streamTag}>
                    <Text style={styles.streamTagText}>{stream}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
        
        {/* Action Buttons */}
        <View style={styles.cardActions}>
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => setExpandedCard(isExpanded ? null : scholarshipId)}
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
            style={styles.applyButton}
            onPress={() => handleApply(scholarship.applyLink)}
          >
            <Ionicons name="open-outline" size={18} color="#ffffff" />
            <Text style={styles.applyButtonText}>Apply Now</Text>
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
        <Text style={styles.headerTitle}>Scholarships</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar - Moved to top */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search scholarships..."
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
                <Text style={styles.sectionTitle}>For You</Text>
              </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {recommended.map(scholarship => renderRecommendedCard(scholarship))}
            </ScrollView>
          </View>
        )}

        {/* Compact Filter Chips */}
        <View style={styles.filterChipsSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterChipsContainer}>
            {['All', '10', '12', 'Pass-Out'].map(cls => (
              <TouchableOpacity
                key={cls}
                style={[styles.filterChip, selectedClass === cls && styles.filterChipActive]}
                onPress={() => setSelectedClass(cls)}
              >
                <Text style={[styles.filterChipText, selectedClass === cls && styles.filterChipTextActive]}>
                  {cls === 'All' ? 'All Classes' : `Class ${cls}`}
                </Text>
              </TouchableOpacity>
            ))}
            
            {['Science', 'Commerce', 'Arts'].map(stream => (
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
            
            {['Government', 'Private', 'Merit-Based'].map(type => (
              <TouchableOpacity
                key={type}
                style={[styles.filterChip, selectedType === type && styles.filterChipActive]}
                onPress={() => setSelectedType(type)}
              >
                <Text style={[styles.filterChipText, selectedType === type && styles.filterChipTextActive]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Scholarships List */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>All Scholarships</Text>
            <Text style={styles.listCount}>{scholarships.length}</Text>
          </View>
          
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1392ec" />
              <Text style={styles.loadingText}>Loading scholarships...</Text>
            </View>
          ) : scholarships.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="document-text-outline" size={64} color="#cbd5e1" />
              <Text style={styles.emptyText}>No scholarships found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            </View>
          ) : (
            scholarships.map(scholarship => renderScholarshipCard(scholarship))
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
    marginBottom: 16,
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
  horizontalScroll: {
    paddingLeft: 20,
  },
  recommendedCard: {
    width: 280,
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
  recommendedAmountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    padding: 12,
    borderRadius: 12,
    gap: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  recommendedAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: '#15803d',
  },
  recommendedTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    lineHeight: 22,
  },
  recommendedProvider: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
    fontWeight: '500',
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
  recommendedDeadline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  recommendedDeadlineText: {
    fontSize: 11,
    color: '#dc2626',
    fontWeight: '700',
  },
  recommendedApplyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  recommendedApplyText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1392ec',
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
  cardUrgent: {
    borderColor: '#fecaca',
    borderWidth: 2,
  },
  urgentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fef2f2',
    paddingVertical: 8,
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#fecaca',
  },
  urgentBannerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#dc2626',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  amountHighlight: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    padding: 16,
    gap: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#bbf7d0',
  },
  amountIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountInfo: {
    flex: 1,
  },
  amountLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16a34a',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  amountValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#15803d',
  },
  cardHeader: {
    padding: 16,
    paddingBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
    lineHeight: 26,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardProvider: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  typeBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  typeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  keyInfoContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 16,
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
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  eligibilityPreview: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  eligibilityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  eligibilityHeaderText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10b981',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  eligibilityText: {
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
  streamsBox: {
    backgroundColor: '#faf5ff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e9d5ff',
  },
  streamsLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7c3aed',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  streamTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  streamTag: {
    backgroundColor: '#f3e8ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d8b4fe',
  },
  streamTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7c3aed',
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
  applyButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#1392ec',
    gap: 8,
    shadowColor: '#1392ec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  applyButtonText: {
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
