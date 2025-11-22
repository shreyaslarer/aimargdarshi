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

interface Resource {
  id: string;
  title: string;
  category: string;
  class: string[];
  subject: string;
  type: string;
  description: string;
  link: string;
  provider: string;
  icon: string;
  color: string;
  size: string;
  language: string;
  isPopular?: boolean;
  isFree: boolean;
}

export default function ResourcesScreen() {
  const router = useRouter();
  const [resources, setResources] = useState<Resource[]>([]);
  const [popular, setPopular] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedClass, setSelectedClass] = useState('All');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [userClass, setUserClass] = useState('10');

  useEffect(() => {
    loadUserProfile();
    fetchPopular();
    fetchResources();
  }, []);

  useEffect(() => {
    fetchResources();
  }, [selectedCategory, selectedClass, showFreeOnly, searchQuery]);

  const loadUserProfile = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        const classNum = user.currentClass?.replace('Class ', '') || '10';
        setUserClass(classNum);
        setSelectedClass(classNum);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const fetchPopular = async () => {
    try {
      const url = `${API_URL}/resources/popular`;
      console.log('Fetching popular resources from:', url);
      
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
        setPopular(data.resources);
      }
    } catch (error) {
      console.error('Error fetching popular resources:', error);
      // Set empty array to stop loading
      setPopular([]);
    }
  };

  const fetchResources = async () => {
    try {
      setLoading(true);
      let params = '?';
      
      if (selectedCategory !== 'All') params += `category=${selectedCategory}&`;
      if (selectedClass !== 'All') params += `class=${selectedClass}&`;
      if (showFreeOnly) params += `isFree=true&`;
      if (searchQuery) params += `search=${searchQuery}&`;
      
      const url = `${API_URL}/resources${params}`;
      console.log('Fetching resources from:', url);
      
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
        setResources(data.resources);
        console.log(`✅ Loaded ${data.resources.length} resources`);
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
      // Set empty array to stop loading
      setResources([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenResource = (link: string) => {
    Linking.openURL(link);
  };

  const renderPopularCard = (resource: Resource) => {
    return (
      <TouchableOpacity 
        key={resource.id} 
        style={styles.popularCard}
        onPress={() => handleOpenResource(resource.link)}
        activeOpacity={0.7}
      >
        <View style={styles.popularBadge}>
          <Ionicons name="star" size={12} color="#f59e0b" />
          <Text style={styles.popularBadgeText}>Popular</Text>
        </View>
        
        <View style={[styles.popularIconBox, { backgroundColor: `${resource.color}15` }]}>
          <Ionicons name={resource.icon as any} size={28} color={resource.color} />
        </View>
        
        <Text style={styles.popularTitle} numberOfLines={2}>{resource.title}</Text>
        <Text style={styles.popularProvider} numberOfLines={1}>{resource.provider}</Text>
        
        <View style={styles.popularTypeBox}>
          <Ionicons name="document-text" size={14} color="#64748b" />
          <Text style={styles.popularType}>{resource.type}</Text>
        </View>
        
        <View style={styles.popularDivider} />
        
        <View style={styles.popularFooter}>
          {resource.isFree && (
            <View style={styles.freeBadge}>
              <Text style={styles.freeText}>FREE</Text>
            </View>
          )}
          <Ionicons name="open-outline" size={16} color="#1392ec" />
        </View>
      </TouchableOpacity>
    );
  };

  const renderResourceCard = (resource: Resource) => {
    const isExpanded = expandedCard === resource.id;
    
    return (
      <View key={resource.id} style={styles.card}>
        {/* Resource Header */}
        <View style={[styles.resourceHeader, { backgroundColor: `${resource.color}08` }]}>
          <View style={[styles.resourceIconContainer, { backgroundColor: resource.color }]}>
            <Ionicons name={resource.icon as any} size={32} color="#ffffff" />
          </View>
          <View style={styles.resourceHeaderInfo}>
            <Text style={styles.resourceTitle}>{resource.title}</Text>
            <Text style={styles.resourceProvider}>{resource.provider}</Text>
          </View>
          {resource.isFree && (
            <View style={styles.freeBadgeLarge}>
              <Text style={styles.freeTextLarge}>FREE</Text>
            </View>
          )}
        </View>
        
        {/* Resource Info */}
        <View style={styles.resourceInfo}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="folder" size={16} color="#1392ec" />
              <Text style={styles.infoText}>{resource.category}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="document" size={16} color="#8b5cf6" />
              <Text style={styles.infoText}>{resource.type}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="resize" size={16} color="#f59e0b" />
              <Text style={styles.infoText}>{resource.size}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="language" size={16} color="#10b981" />
              <Text style={styles.infoText}>{resource.language}</Text>
            </View>
          </View>
        </View>
        
        {/* Description Preview */}
        {!isExpanded && (
          <View style={styles.descriptionPreview}>
            <Text style={styles.descriptionText} numberOfLines={2}>
              {resource.description}
            </Text>
          </View>
        )}
        
        {/* Expanded Details */}
        {isExpanded && (
          <View style={styles.expandedContent}>
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="information-circle" size={18} color="#1392ec" />
                <Text style={styles.detailTitle}>About This Resource</Text>
              </View>
              <Text style={styles.detailText}>{resource.description}</Text>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="school" size={18} color="#8b5cf6" />
                <Text style={styles.detailTitle}>For Classes</Text>
              </View>
              <View style={styles.classTags}>
                {resource.class.map((cls, idx) => (
                  <View key={idx} style={styles.classTag}>
                    <Text style={styles.classTagText}>Class {cls}</Text>
                  </View>
                ))}
              </View>
            </View>
            
            <View style={styles.detailBox}>
              <View style={styles.detailHeader}>
                <Ionicons name="book" size={18} color="#10b981" />
                <Text style={styles.detailTitle}>Subject</Text>
              </View>
              <Text style={styles.detailText}>{resource.subject}</Text>
            </View>
          </View>
        )}
        
        {/* Action Buttons */}
        <View style={styles.cardActions}>
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => setExpandedCard(isExpanded ? null : resource.id)}
          >
            <Ionicons 
              name={isExpanded ? 'chevron-up' : 'information-circle-outline'} 
              size={18} 
              color="#64748b" 
            />
            <Text style={styles.detailsButtonText}>
              {isExpanded ? 'Show Less' : 'More Info'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.openButton, { backgroundColor: resource.color }]}
            onPress={() => handleOpenResource(resource.link)}
          >
            <Ionicons name="open-outline" size={18} color="#ffffff" />
            <Text style={styles.openButtonText}>Open Resource</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const categories = [
    'All',
    'Textbooks',
    'Video Lectures',
    'Practice Tests',
    'Reference Books',
    'Apps & Websites',
    'Government Resources',
    'Exam Preparation',
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Study Resources</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search resources..."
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

        {/* Popular Section */}
        {popular.length > 0 && (
          <View style={styles.popularSection}>
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionHeaderLeft}>
                <Ionicons name="star" size={22} color="#f59e0b" />
                <Text style={styles.sectionTitle}>Popular Resources</Text>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>
              Most accessed study materials
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {popular.map(resource => renderPopularCard(resource))}
            </ScrollView>
          </View>
        )}

        {/* Filter Chips */}
        <View style={styles.filterChipsSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterChipsContainer}>
            {['All', '10', '12'].map(cls => (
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
            
            <TouchableOpacity
              style={[styles.filterChip, showFreeOnly && styles.filterChipActive]}
              onPress={() => setShowFreeOnly(!showFreeOnly)}
            >
              <Ionicons 
                name={showFreeOnly ? "checkmark-circle" : "checkmark-circle-outline"} 
                size={14} 
                color={showFreeOnly ? "#ffffff" : "#64748b"} 
              />
              <Text style={[styles.filterChipText, showFreeOnly && styles.filterChipTextActive]}>
                Free Only
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Category Tabs */}
        <View style={styles.categorySection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryContainer}>
            {categories.map(category => (
              <TouchableOpacity
                key={category}
                style={[styles.categoryTab, selectedCategory === category && styles.categoryTabActive]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[styles.categoryTabText, selectedCategory === category && styles.categoryTabTextActive]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Resources List */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>All Resources</Text>
            <Text style={styles.listCount}>{resources.length}</Text>
          </View>
          
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1392ec" />
              <Text style={styles.loadingText}>Loading resources...</Text>
            </View>
          ) : resources.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="folder-open-outline" size={64} color="#cbd5e1" />
              <Text style={styles.emptyText}>No resources found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            </View>
          ) : (
            resources.map(resource => renderResourceCard(resource))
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
  popularSection: {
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
  popularCard: {
    width: 220,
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
  popularBadge: {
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
  popularBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#d97706',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  popularIconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  popularTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    lineHeight: 20,
  },
  popularProvider: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 10,
    fontWeight: '500',
  },
  popularTypeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    padding: 8,
    borderRadius: 8,
    gap: 6,
    marginBottom: 12,
  },
  popularType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  popularDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 12,
  },
  popularFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  freeBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  freeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#16a34a',
    letterSpacing: 0.5,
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 4,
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
  categorySection: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  categoryContainer: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  categoryTabActive: {
    backgroundColor: '#dbeafe',
    borderColor: '#1392ec',
  },
  categoryTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  categoryTabTextActive: {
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
  resourceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  resourceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resourceHeaderInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  resourceProvider: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  freeBadgeLarge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  freeTextLarge: {
    fontSize: 11,
    fontWeight: '800',
    color: '#16a34a',
    letterSpacing: 0.5,
  },
  resourceInfo: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8fafc',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 16,
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  descriptionPreview: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  descriptionText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  expandedContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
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
  classTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  classTag: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#93c5fd',
  },
  classTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e40af',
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
  openButton: {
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
  openButtonText: {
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
