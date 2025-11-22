import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CollegeDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [isFavourite, setIsFavourite] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  // Parse college data from params
  const college = params.college ? JSON.parse(params.college as string) : null;

  useEffect(() => {
    if (college) {
      console.log('📋 College Details Loaded:');
      console.log('Name:', college.name);
      console.log('Type:', college.type);
      console.log('Stream:', college.stream);
      console.log('Distance:', college.distance);
      console.log('Location:', college.location);
      console.log('Courses:', college.courses);
      console.log('Contact:', college.contact);
      console.log('Rating:', college.rating);
    }
    checkIfFavourite();
  }, []);

  const checkIfFavourite = async () => {
    try {
      const favouritesStr = await AsyncStorage.getItem('favouriteColleges');
      if (favouritesStr) {
        const favourites = JSON.parse(favouritesStr);
        const isFav = favourites.some((fav: any) => fav.id === college?.id);
        setIsFavourite(isFav);
      }
    } catch (error) {
      console.error('Error checking favourites:', error);
    }
  };

  if (!college) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color="#ef4444" />
          <Text style={styles.errorText}>No college data available</Text>
          <TouchableOpacity style={styles.backButtonError} onPress={() => router.back()}>
            <Text style={styles.backButtonErrorText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleCall = () => {
    const phone = college.contact?.phone || college.contact;
    if (phone && phone !== 'Contact for details' && phone !== 'N/A') {
      Linking.openURL(`tel:${phone}`);
    } else {
      Alert.alert('Not Available', 'Phone number is not available for this college');
    }
  };

  const handleEmail = () => {
    const email = college.contact?.email;
    if (email && email !== 'N/A') {
      Linking.openURL(`mailto:${email}`);
    } else {
      Alert.alert('Not Available', 'Email is not available for this college');
    }
  };

  const handleWebsite = () => {
    const website = college.contact?.website;
    if (website && website !== 'N/A') {
      Linking.openURL(website);
    } else {
      Alert.alert('Not Available', 'Website is not available for this college');
    }
  };

  const handleDirections = () => {
    const lat = college.location?.coordinates?.latitude;
    const lng = college.location?.coordinates?.longitude;
    if (lat && lng) {
      Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`);
    } else {
      Alert.alert('Not Available', 'Location coordinates are not available');
    }
  };

  const handleAddToFavourites = async () => {
    try {
      const favouritesStr = await AsyncStorage.getItem('favouriteColleges');
      const favourites = favouritesStr ? JSON.parse(favouritesStr) : [];
      
      const isAlreadyFavourite = favourites.some((fav: any) => fav.id === college.id);
      
      if (isAlreadyFavourite) {
        // Remove from favourites
        const updated = favourites.filter((fav: any) => fav.id !== college.id);
        await AsyncStorage.setItem('favouriteColleges', JSON.stringify(updated));
        setIsFavourite(false);
        Alert.alert('Removed', 'College removed from favourites');
      } else {
        // Add to favourites
        favourites.push(college);
        await AsyncStorage.setItem('favouriteColleges', JSON.stringify(favourites));
        setIsFavourite(true);
        Alert.alert('Added', 'College added to favourites');
      }
    } catch (error) {
      console.error('Error managing favourites:', error);
      Alert.alert('Error', 'Failed to update favourites');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>College Details</Text>
        <TouchableOpacity onPress={handleAddToFavourites} style={styles.favouriteButton}>
          <Ionicons 
            name={isFavourite ? "heart" : "heart-outline"} 
            size={24} 
            color={isFavourite ? "#ef4444" : "#0f172a"} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Debug Info - Tap college name 3 times to toggle */}
        {showDebug && (
          <View style={styles.debugContainer}>
            <Text style={styles.debugTitle}>🔍 Debug Info</Text>
            <Text style={styles.debugText}>ID: {college.id}</Text>
            <Text style={styles.debugText}>Name: {college.name}</Text>
            <Text style={styles.debugText}>Type: {college.type || 'N/A'}</Text>
            <Text style={styles.debugText}>Stream: {college.stream || 'N/A'}</Text>
            <Text style={styles.debugText}>Distance: {JSON.stringify(college.distance)}</Text>
            <Text style={styles.debugText}>Rating: {JSON.stringify(college.rating)}</Text>
            <Text style={styles.debugText}>Courses: {JSON.stringify(college.courses)}</Text>
            <Text style={styles.debugText}>Contact: {JSON.stringify(college.contact)}</Text>
            <Text style={styles.debugText}>Location: {JSON.stringify(college.location)}</Text>
          </View>
        )}

        {/* College Image - ALWAYS SHOW */}
        <Image 
          source={{ 
            uri: college.image || 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400' 
          }} 
          style={styles.collegeImage} 
          resizeMode="cover" 
        />

        {/* College Name & Type */}
        <View style={styles.mainInfo}>
          <TouchableOpacity 
            onPress={() => setShowDebug(!showDebug)}
            activeOpacity={0.7}
          >
            <Text style={styles.collegeName}>{college.name || 'College Name Not Available'}</Text>
          </TouchableOpacity>
          
          {college.type && college.type !== 'N/A' && college.type.trim() !== '' ? (
            <View style={styles.typeContainer}>
              <Ionicons name="shield-checkmark" size={18} color="#10b981" />
              <Text style={styles.typeText}>{college.type} College</Text>
            </View>
          ) : (
            <View style={styles.typeContainer}>
              <Ionicons name="school" size={18} color="#64748b" />
              <Text style={styles.typeTextGray}>Government College</Text>
            </View>
          )}
          
          {college.distance ? (
            <View style={styles.distanceContainer}>
              <Ionicons name="location" size={18} color="#1392ec" />
              <Text style={styles.distanceText}>
                {typeof college.distance === 'number' 
                  ? `${college.distance.toFixed(1)} km away` 
                  : college.distance.includes('km') 
                    ? college.distance + ' away'
                    : college.distance}
              </Text>
            </View>
          ) : college.location?.coordinates?.latitude ? (
            <View style={styles.distanceContainer}>
              <Ionicons name="location" size={18} color="#64748b" />
              <Text style={styles.distanceTextGray}>Location available on map</Text>
            </View>
          ) : null}
        </View>

        {/* Rating */}
        {college.rating && college.rating > 0 && (
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={20} color="#f59e0b" />
            <Text style={styles.ratingText}>{college.rating.toFixed(1)} / 5.0</Text>
          </View>
        )}

        {/* Address - ALWAYS SHOW */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location-outline" size={24} color="#1392ec" />
            <Text style={styles.sectionTitle}>Address</Text>
          </View>
          {college.location?.address && 
           college.location.address !== 'Address not available' && 
           college.location.address !== 'N/A' && 
           college.location.address.trim() !== '' ? (
            <Text style={styles.sectionContent}>{college.location.address}</Text>
          ) : null}
          
          {college.location?.city && college.location.city !== 'N/A' && college.location.city.trim() !== '' ? (
            <Text style={styles.sectionContent}>
              {college.location.city}
              {college.location?.state && college.location.state !== 'N/A' && college.location.state.trim() !== '' 
                ? `, ${college.location.state}` 
                : ''}
              {college.location?.pincode && college.location.pincode !== 'N/A' && college.location.pincode.trim() !== '' 
                ? ` - ${college.location.pincode}` 
                : ''}
            </Text>
          ) : null}
          
          {/* Show coordinates as fallback if no address */}
          {(!college.location?.address || college.location.address === 'Address not available' || college.location.address === 'N/A') && 
           (!college.location?.city || college.location.city === 'N/A') && 
           college.location?.coordinates?.latitude && 
           college.location?.coordinates?.longitude ? (
            <Text style={styles.sectionContent}>
              Location: {college.location.coordinates.latitude.toFixed(4)}, {college.location.coordinates.longitude.toFixed(4)}
            </Text>
          ) : null}
        </View>

        {/* Map Preview */}
        {college.location?.coordinates?.latitude && college.location?.coordinates?.longitude && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="map-outline" size={24} color="#1392ec" />
              <Text style={styles.sectionTitle}>Location Map</Text>
            </View>
            <TouchableOpacity onPress={handleDirections} style={styles.mapContainer}>
              <Image
                source={{
                  uri: `https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/pin-s+1392ec(${college.location.coordinates.longitude},${college.location.coordinates.latitude})/${college.location.coordinates.longitude},${college.location.coordinates.latitude},14,0/600x300@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`,
                }}
                style={styles.mapImage}
                resizeMode="cover"
              />
              <View style={styles.mapOverlay}>
                <Ionicons name="navigate" size={24} color="#ffffff" />
                <Text style={styles.mapOverlayText}>Tap for Directions</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Degree Programs / Courses - ALWAYS SHOW */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="school-outline" size={24} color="#1392ec" />
            <Text style={styles.sectionTitle}>Offered Degree Programs</Text>
          </View>
          {college.courses && Array.isArray(college.courses) && college.courses.length > 0 ? (
            <View style={styles.coursesGrid}>
              {college.courses.map((course: string, index: number) => (
                <View key={index} style={styles.courseChip}>
                  <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                  <Text style={styles.courseText}>{course}</Text>
                </View>
              ))}
            </View>
          ) : college.courses && 
             typeof college.courses === 'string' && 
             college.courses.trim() !== '' && 
             college.courses !== 'N/A' &&
             college.courses !== 'Please contact college for course details' ? (
            <Text style={styles.sectionContent}>{college.courses}</Text>
          ) : (
            <Text style={styles.sectionContent}>
              Visit the college or check their official website for detailed course information.
            </Text>
          )}
        </View>

        {/* Contact Information - ALWAYS SHOW */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="call-outline" size={24} color="#1392ec" />
            <Text style={styles.sectionTitle}>Contact Information</Text>
          </View>
          
          {/* Info note about contact */}
          <View style={styles.contactNote}>
            <Ionicons name="checkmark-circle" size={16} color="#10b981" />
            <Text style={styles.contactNoteText}>
              Contact information available. Reach out to the college for admissions and inquiries.
            </Text>
          </View>
          
          {/* Phone - Always show if available */}
          {college.contact?.phone && college.contact.phone.trim() !== '' ? (
            <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
              <View style={styles.contactIconContainer}>
                <Ionicons name="call" size={20} color="#10b981" />
              </View>
              <Text style={styles.contactText}>{college.contact.phone}</Text>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </TouchableOpacity>
          ) : college.contact && typeof college.contact === 'string' && college.contact.startsWith('+') ? (
            <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
              <View style={styles.contactIconContainer}>
                <Ionicons name="call" size={20} color="#10b981" />
              </View>
              <Text style={styles.contactText}>{college.contact}</Text>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </TouchableOpacity>
          ) : null}
          
          {/* Email - Always show if available */}
          {college.contact?.email && 
           college.contact.email.trim() !== '' && 
           college.contact.email.includes('@') ? (
            <TouchableOpacity style={styles.contactItem} onPress={handleEmail}>
              <View style={styles.contactIconContainer}>
                <Ionicons name="mail" size={20} color="#3b82f6" />
              </View>
              <Text style={styles.contactText}>{college.contact.email}</Text>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </TouchableOpacity>
          ) : null}
          
          {/* Website - Always show if available */}
          {college.contact?.website && 
           college.contact.website.trim() !== '' &&
           (college.contact.website.startsWith('http') || college.contact.website.includes('.')) ? (
            <TouchableOpacity style={styles.contactItem} onPress={handleWebsite}>
              <View style={styles.contactIconContainer}>
                <Ionicons name="globe" size={20} color="#8b5cf6" />
              </View>
              <Text style={styles.contactText} numberOfLines={1}>
                {college.contact.website}
              </Text>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Stream Information */}
        {college.stream && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="ribbon-outline" size={24} color="#1392ec" />
              <Text style={styles.sectionTitle}>Stream</Text>
            </View>
            <View style={styles.streamBadge}>
              <Text style={styles.streamText}>
                {college.stream.charAt(0).toUpperCase() + college.stream.slice(1)}
              </Text>
            </View>
          </View>
        )}

        {/* Prepare for Admission - Learning Path */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="school-outline" size={24} color="#10b981" />
            <Text style={styles.sectionTitle}>Prepare for Admission</Text>
          </View>
          <TouchableOpacity
            style={styles.learningCard}
            onPress={() => router.push('/learning-hub')}
            activeOpacity={0.8}
          >
            <View style={styles.learningCardContent}>
              <View style={styles.learningCardIcon}>
                <Ionicons name="book" size={32} color="#10b981" />
              </View>
              <View style={styles.learningCardText}>
                <Text style={styles.learningCardTitle}>
                  Start Learning for {college.stream ? college.stream.charAt(0).toUpperCase() + college.stream.slice(1) : 'Your'} Stream
                </Text>
                <Text style={styles.learningCardSubtitle}>
                  Personalized lessons, progress tracking, and exam preparation
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={24} color="#10b981" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Action Buttons - ALWAYS SHOW */}
        <View style={styles.actionButtons}>
          {/* Always show favourite button */}
          <TouchableOpacity 
            style={styles.favouriteButtonLarge} 
            onPress={handleAddToFavourites}
          >
            <Ionicons 
              name={isFavourite ? "heart" : "heart-outline"} 
              size={22} 
              color={isFavourite ? "#ef4444" : "#1392ec"} 
            />
            <Text style={[styles.favouriteButtonText, isFavourite && styles.favouriteButtonTextActive]}>
              {isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
            </Text>
          </TouchableOpacity>

          {/* Show directions if coordinates available */}
          {college.location?.coordinates?.latitude && college.location?.coordinates?.longitude ? (
            <TouchableOpacity style={styles.primaryButton} onPress={handleDirections}>
              <Ionicons name="navigate" size={20} color="#ffffff" />
              <Text style={styles.primaryButtonText}>Get Directions</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.disabledButton}>
              <Ionicons name="navigate" size={20} color="#94a3b8" />
              <Text style={styles.disabledButtonText}>Location Not Available</Text>
            </View>
          )}

          {/* Show call button - always available now */}
          {college.contact?.phone && college.contact.phone.trim() !== '' ? (
            <TouchableOpacity style={styles.secondaryButton} onPress={handleCall}>
              <Ionicons name="call" size={20} color="#1392ec" />
              <Text style={styles.secondaryButtonText}>Call College</Text>
            </TouchableOpacity>
          ) : college.contact && typeof college.contact === 'string' && college.contact.startsWith('+') ? (
            <TouchableOpacity style={styles.secondaryButton} onPress={handleCall}>
              <Ionicons name="call" size={20} color="#1392ec" />
              <Text style={styles.secondaryButtonText}>Call College</Text>
            </TouchableOpacity>
          ) : null}
        </View>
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
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    flex: 1,
    textAlign: 'center',
  },
  favouriteButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  collegeImage: {
    width: '100%',
    height: 250,
  },
  mainInfo: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
  collegeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  distanceText: {
    fontSize: 16,
    color: '#1392ec',
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    marginTop: 1,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  sectionContent: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
    marginBottom: 4,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 8,
    gap: 12,
  },
  contactIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    flex: 1,
    fontSize: 15,
    color: '#1392ec',
    fontWeight: '500',
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#f6f7f8',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 4,
  },
  actionButtons: {
    padding: 16,
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1392ec',
    height: 56,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    height: 56,
    borderRadius: 12,
    gap: 8,
    borderWidth: 2,
    borderColor: '#1392ec',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1392ec',
  },
  coordinatesText: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
    fontFamily: 'monospace',
  },
  noDataText: {
    fontSize: 14,
    color: '#94a3b8',
    fontStyle: 'italic',
    paddingVertical: 4,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
    marginBottom: 8,
  },
  typeText: {
    fontSize: 15,
    color: '#10b981',
    fontWeight: '600',
  },
  typeTextGray: {
    fontSize: 15,
    color: '#64748b',
    fontWeight: '600',
  },
  distanceTextGray: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
  },
  coursesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  courseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: '#86efac',
  },
  courseText: {
    fontSize: 14,
    color: '#166534',
    fontWeight: '500',
  },
  streamBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dbeafe',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#93c5fd',
  },
  streamText: {
    fontSize: 15,
    color: '#1e40af',
    fontWeight: '600',
  },
  mapContainer: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(19, 146, 236, 0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  mapOverlayText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
  favouriteButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    height: 56,
    borderRadius: 12,
    gap: 8,
    borderWidth: 2,
    borderColor: '#1392ec',
  },
  favouriteButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1392ec',
  },
  favouriteButtonTextActive: {
    color: '#ef4444',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 16,
    marginBottom: 24,
  },
  backButtonError: {
    backgroundColor: '#1392ec',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  backButtonErrorText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  debugContainer: {
    backgroundColor: '#1e293b',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#f59e0b',
  },
  debugTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f59e0b',
    marginBottom: 12,
  },
  debugText: {
    fontSize: 12,
    color: '#e2e8f0',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 10,
    gap: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#64748b',
  },
  infoBoxText: {
    flex: 1,
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  disabledButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
    height: 56,
    borderRadius: 12,
    gap: 8,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  disabledButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#94a3b8',
  },
  contactNote: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    gap: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#10b981',
  },
  contactNoteText: {
    flex: 1,
    fontSize: 12,
    color: '#166534',
    lineHeight: 16,
    fontWeight: '500',
  },
  learningCard: {
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#86efac',
  },
  learningCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  learningCardIcon: {
    width: 56,
    height: 56,
    backgroundColor: '#dcfce7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  learningCardText: {
    flex: 1,
  },
  learningCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 4,
  },
  learningCardSubtitle: {
    fontSize: 13,
    color: '#16a34a',
    lineHeight: 18,
  },
});
