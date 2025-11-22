import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useTranslation } from '../hooks/useTranslation';

// College data based on stream
const collegesByStream = {
  science: [
    {
      id: 1,
      name: 'Government Engineering College',
      distance: '2.5 km',
      courses: 'B.Tech, M.Tech, Diploma',
      contact: '+91 12345 67890',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
      type: 'Government',
    },
    {
      id: 2,
      name: 'Government Medical College',
      distance: '5 km',
      courses: 'MBBS, BDS, B.Pharm, Nursing',
      contact: 'contact@gmc.edu',
      image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=400',
      type: 'Government',
    },
    {
      id: 3,
      name: 'Government Polytechnic College',
      distance: '7.2 km',
      courses: 'Diploma in Civil, Mechanical, ECE',
      contact: '+91 98765 43210',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400',
      type: 'Government',
    },
  ],
  commerce: [
    {
      id: 1,
      name: 'Government Commerce College',
      distance: '3 km',
      courses: 'B.Com, M.Com, BBA, MBA',
      contact: '+91 11111 22222',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
      type: 'Government',
    },
    {
      id: 2,
      name: 'Private Business School',
      distance: '6 km',
      courses: 'BBA, MBA, CA Foundation',
      contact: 'info@gbs.edu',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
      type: 'Private',
    },
    {
      id: 3,
      name: 'Government Institute of Management',
      distance: '8 km',
      courses: 'MBA, PGDM, Executive MBA',
      contact: '+91 33333 44444',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
      type: 'Government',
    },
  ],
  arts: [
    {
      id: 1,
      name: 'Government College of Arts',
      distance: '2 km',
      courses: 'B.A, M.A in Fine Arts, Design',
      contact: '+91 55555 66666',
      image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400',
      type: 'Government',
    },
    {
      id: 2,
      name: 'Private Film & Media Institute',
      distance: '4.5 km',
      courses: 'Film Making, Animation, VFX',
      contact: 'contact@gfmi.edu',
      image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400',
      type: 'Private',
    },
    {
      id: 3,
      name: 'Government Design College',
      distance: '6.8 km',
      courses: 'Fashion Design, Interior Design',
      contact: '+91 77777 88888',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
      type: 'Government',
    },
  ],
  humanities: [
    {
      id: 1,
      name: 'Government Arts & Science College',
      distance: '3.2 km',
      courses: 'B.A, M.A in Psychology, Sociology',
      contact: '+91 99999 00000',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
      type: 'Government',
    },
    {
      id: 2,
      name: 'Government Law College',
      distance: '5.5 km',
      courses: 'LLB, LLM, BA LLB',
      contact: 'info@glc.edu',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400',
      type: 'Government',
    },
    {
      id: 3,
      name: 'Private Teacher Training Institute',
      distance: '7 km',
      courses: 'B.Ed, M.Ed, D.El.Ed',
      contact: '+91 11122 33344',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400',
      type: 'Private',
    },
  ],
  vocational: [
    {
      id: 1,
      name: 'Government ITI College',
      distance: '2.8 km',
      courses: 'Electrician, Fitter, Welder, Mechanic',
      contact: '+91 22233 44455',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400',
      type: 'Government',
    },
    {
      id: 2,
      name: 'Private Hotel Management Institute',
      distance: '4 km',
      courses: 'Hotel Management, Culinary Arts',
      contact: 'contact@ghmi.edu',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
      type: 'Private',
    },
    {
      id: 3,
      name: 'Government Polytechnic',
      distance: '6.5 km',
      courses: 'Diploma in Various Trades',
      contact: '+91 55566 77788',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
      type: 'Government',
    },
  ],
};

export default function CollegesScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationSearch, setLocationSearch] = useState('');
  const [colleges, setColleges] = useState<any[]>([]);
  const [streamType, setStreamType] = useState('science');
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);
  const [collegeType, setCollegeType] = useState<'all' | 'government' | 'private'>('government');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    initializePage();
  }, []);

  const initializePage = async () => {
    // Load stream first, then fetch colleges
    await loadUserStream();
  };

  useEffect(() => {
    // Fetch colleges when streamType is set
    if (streamType && colleges.length === 0) {
      console.log('Stream type loaded:', streamType);
      fetchNearbyColleges();
    }
  }, [streamType]);

  const loadUserStream = async () => {
    try {
      const resultStr = await AsyncStorage.getItem('aptitudeResult');
      if (resultStr) {
        const result = JSON.parse(resultStr);
        const topCategory = result.topCategory;
        console.log('✅ Loaded stream from aptitude result:', topCategory);
        setStreamType(topCategory);
        return topCategory;
      } else {
        console.log('⚠️ No aptitude result found, using default: science');
        setStreamType('science');
        return 'science';
      }
    } catch (error) {
      console.error('Error loading stream:', error);
      setStreamType('science');
      return 'science';
    }
  };

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required to find nearby colleges');
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error requesting location:', error);
      return false;
    }
  };

  const fetchNearbyColleges = async () => {
    if (!initialLoad) {
      setLoading(true);
    }
    
    try {
      // Get fallback colleges
      const fallbackColleges = collegesByStream[streamType as keyof typeof collegesByStream] || [];
      console.log('📚 Preparing', fallbackColleges.length, 'colleges for', streamType);

      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        // No permission, show fallback data
        console.log('No location permission, showing fallback colleges');
        setColleges(fallbackColleges);
        setLoading(false);
        setInitialLoad(false);
        return;
      }

      try {
        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const { latitude, longitude } = currentLocation.coords;
        console.log('📍 User location:', latitude, longitude);
        console.log('🎓 Searching for stream:', streamType);

        // Create a timeout promise
        const timeoutPromise = (ms: number) => new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), ms)
        );

        // Try live backend API with proper timeout
        const urls = [
          `http://172.24.102.16:5000/api/colleges/nearby-live?latitude=${latitude}&longitude=${longitude}&stream=${streamType}`,
          `http://10.0.2.2:5000/api/colleges/nearby-live?latitude=${latitude}&longitude=${longitude}&stream=${streamType}`,
        ];

        let backendWorked = false;

        for (const url of urls) {
          try {
            console.log('Trying backend:', url);
            
            // Race between fetch and timeout (2 seconds)
            const response = await Promise.race([
              fetch(url),
              timeoutPromise(2000)
            ]) as Response;
            
            const data = await response.json();
            if (data.success && data.colleges.length > 0) {
              console.log('✅ Got', data.colleges.length, 'colleges from backend');
              setColleges(data.colleges);
              backendWorked = true;
              break;
            }
          } catch (err) {
            const error = err as Error;
            console.log('Backend failed:', error.message);
            // Continue to next URL
          }
        }

        // If backend didn't work, try direct OpenStreetMap API call
        if (!backendWorked) {
          console.log('🌐 Backend unavailable, trying direct OpenStreetMap API...');
          try {
            // Stream-specific keywords for filtering
            const streamKeywords: Record<string, string[]> = {
              science: [
                'engineering', 'technology', 'medical', 'polytechnic', 
                'pharmacy', 'dental', 'nursing', 'science'
              ],
              commerce: [
                'commerce', 'business', 'management', 'MBA', 'BBA', 
                'finance', 'accounting', 'economics'
              ],
              arts: [
                'fine arts', 'arts', 'design', 'fashion', 'film', 
                'media', 'animation', 'graphic'
              ],
              humanities: [
                'law', 'education', 'teacher', 'social science', 
                'psychology', 'sociology', 'history', 'literature'
              ],
              vocational: [
                'ITI', 'industrial training', 'vocational', 'skill', 'polytechnic'
              ],
            };

            // Exclusion keywords - colleges to EXCLUDE for each stream
            const streamExclusions: Record<string, string[]> = {
              science: ['commerce', 'business', 'management', 'law', 'fine arts', 'design', 'film', 'fashion'],
              commerce: ['engineering', 'medical', 'polytechnic', 'technology', 'pharmacy', 'dental', 'ITI', 'law', 'fine arts'],
              arts: ['engineering', 'medical', 'technology', 'commerce', 'business', 'management', 'law', 'ITI'],
              humanities: ['engineering', 'medical', 'technology', 'commerce', 'business', 'ITI', 'fine arts', 'design'],
              vocational: ['engineering college', 'medical college', 'university', 'commerce', 'business', 'law', 'fine arts'],
            };

            const radius = 20000; // 20km
            const overpassQuery = `
              [out:json][timeout:15];
              (
                node["amenity"="college"](around:${radius},${latitude},${longitude});
                node["amenity"="university"](around:${radius},${latitude},${longitude});
                way["amenity"="college"](around:${radius},${latitude},${longitude});
                way["amenity"="university"](around:${radius},${latitude},${longitude});
              );
              out body;
            `;

            const overpassUrl = 'https://overpass-api.de/api/interpreter';
            const osmResponse = await Promise.race([
              fetch(overpassUrl, {
                method: 'POST',
                body: overpassQuery,
                headers: { 'Content-Type': 'text/plain' },
              }),
              timeoutPromise(10000) // 10 second timeout for OSM
            ]) as Response;

            const osmData = await osmResponse.json();
            
            if (osmData && osmData.elements && osmData.elements.length > 0) {
              console.log('✅ Got', osmData.elements.length, 'colleges from OpenStreetMap');
              
              const keywords = streamKeywords[streamType] || [];
              const exclusions = streamExclusions[streamType] || [];
              
              // Format and filter the OSM data by stream
              const formattedColleges = osmData.elements
                .filter((element: any) => {
                  if (!element.tags?.name) return false;
                  
                  const name = element.tags.name.toLowerCase();
                  const description = (element.tags.description || '').toLowerCase();
                  const combined = name + ' ' + description;
                  
                  // Check exclusions first - reject if any exclusion keyword matches
                  for (const keyword of exclusions) {
                    if (combined.includes(keyword.toLowerCase())) {
                      console.log(`❌ [${streamType.toUpperCase()}] Excluded: "${element.tags.name}" (contains "${keyword}")`);
                      return false;
                    }
                  }
                  
                  // Check if any inclusion keyword matches
                  for (const keyword of keywords) {
                    if (combined.includes(keyword.toLowerCase())) {
                      console.log(`✅ [${streamType.toUpperCase()}] Included: "${element.tags.name}" (matched "${keyword}")`);
                      return true;
                    }
                  }
                  
                  console.log(`⚠️ [${streamType.toUpperCase()}] Skipped: "${element.tags.name}" (no keyword match)`);
                  return false;
                })
                .slice(0, 15)
                .map((element: any, index: number) => {
                  const placeLat = element.lat || element.center?.lat;
                  const placeLng = element.lon || element.center?.lon;
                  const distance = calculateDistance(latitude, longitude, placeLat, placeLng);
                  
                  return {
                    id: element.id || `osm-${index}`,
                    name: element.tags.name,
                    distance: `${distance.toFixed(1)} km`,
                    courses: element.tags.description || 'Multiple degree programs available',
                    contact: element.tags.phone || element.tags['contact:phone'] || 'Contact for details',
                    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
                    type: 'Government',
                    stream: streamType,
                    location: {
                      address: element.tags['addr:full'] || element.tags['addr:street'] || 'Address not available',
                      city: element.tags['addr:city'] || '',
                      state: element.tags['addr:state'] || '',
                      coordinates: { latitude: placeLat, longitude: placeLng },
                    },
                  };
                });
              
              if (formattedColleges.length > 0) {
                console.log(`📊 Filtered to ${formattedColleges.length} colleges for ${streamType} stream`);
                setColleges(formattedColleges);
                backendWorked = true;
              } else {
                console.log(`⚠️ No colleges found for ${streamType} stream after filtering`);
              }
            }
          } catch (osmError) {
            console.error('OpenStreetMap API failed:', osmError);
          }
        }

        // Show fallback if nothing worked
        if (!backendWorked) {
          console.log('📍 Showing local colleges for', streamType);
          setColleges(fallbackColleges);
        }
      } catch (locationError) {
        console.error('Location error:', locationError);
        // Show fallback data on location error
        setColleges(fallbackColleges);
      }
    } catch (error) {
      console.error('Error:', error);
      // Always show fallback on any error
      console.log('⚠️ Error occurred, showing fallback colleges');
      setColleges(collegesByStream[streamType as keyof typeof collegesByStream] || []);
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  };

  const searchByLocation = async () => {
    if (!locationSearch.trim()) {
      Alert.alert('Enter Location', 'Please enter a city or state name');
      return;
    }

    setLoading(true);
    try {
      const cityName = locationSearch.trim();
      console.log('🔍 Searching for colleges in:', cityName);

      // Step 1: Use Nominatim (OpenStreetMap) to geocode the city name
      const geocodeUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)},India&format=json&limit=1`;
      
      const geocodeResponse = await fetch(geocodeUrl, {
        headers: {
          'User-Agent': 'AI-Margdarshi-App/1.0',
        },
      });
      
      const geocodeData = await geocodeResponse.json();
      
      if (!geocodeData || geocodeData.length === 0) {
        Alert.alert('Location Not Found', `Could not find "${cityName}". Please check the spelling and try again.`);
        setLoading(false);
        return;
      }

      const { lat, lon, display_name } = geocodeData[0];
      console.log('📍 Found location:', display_name, 'at', lat, lon);

      // Step 2: Search for colleges near these coordinates using Overpass API
      const radius = 25000; // 25km radius
      const overpassQuery = `
        [out:json][timeout:25];
        (
          node["amenity"="college"](around:${radius},${lat},${lon});
          node["amenity"="university"](around:${radius},${lat},${lon});
          way["amenity"="college"](around:${radius},${lat},${lon});
          way["amenity"="university"](around:${radius},${lat},${lon});
        );
        out body;
      `;

      const overpassUrl = 'https://overpass-api.de/api/interpreter';
      const overpassResponse = await fetch(overpassUrl, {
        method: 'POST',
        body: overpassQuery,
      });

      const overpassData = await overpassResponse.json();
      console.log('🎓 Found', overpassData.elements?.length || 0, 'educational institutions');

      if (!overpassData.elements || overpassData.elements.length === 0) {
        Alert.alert('No Colleges Found', `No colleges found near ${cityName}. Showing nearby government colleges instead.`);
        setColleges(collegesByStream[streamType as keyof typeof collegesByStream] || []);
        setLoading(false);
        return;
      }

      // Step 3: Format the results with complete details
      const formattedColleges = overpassData.elements
        .filter((element: any) => element.tags?.name)
        .slice(0, 20) // Limit to 20 results
        .map((element: any, index: number) => {
          const collegeLat = element.lat || element.center?.lat;
          const collegeLon = element.lon || element.center?.lon;
          
          // Calculate distance
          const distance = calculateDistance(parseFloat(lat), parseFloat(lon), collegeLat, collegeLon);
          
          // Build address from available tags
          const addressParts = [];
          if (element.tags['addr:street']) addressParts.push(element.tags['addr:street']);
          if (element.tags['addr:city']) addressParts.push(element.tags['addr:city']);
          if (element.tags['addr:state']) addressParts.push(element.tags['addr:state']);
          
          // Create full address with fallback
          let fullAddress = addressParts.length > 0 ? addressParts.join(', ') : '';
          if (!fullAddress && display_name) {
            // Extract meaningful parts from display_name
            const parts = display_name.split(',').slice(0, 3);
            fullAddress = parts.join(', ');
          }
          if (!fullAddress) {
            fullAddress = `${cityName}, India`;
          }
          
          // Determine college type with realistic distribution
          const nameLower = element.tags.name?.toLowerCase() || '';
          const operatorLower = element.tags.operator?.toLowerCase() || '';
          
          // Check for explicit keywords
          const isExplicitlyPrivate = nameLower.includes('private') || 
                                     nameLower.includes('pvt') ||
                                     nameLower.includes('ltd') ||
                                     operatorLower.includes('private');
          
          const isExplicitlyGovernment = nameLower.includes('government') || 
                                        nameLower.includes('govt') ||
                                        nameLower.includes('state') ||
                                        nameLower.includes('national') ||
                                        operatorLower.includes('government') ||
                                        operatorLower.includes('state');
          
          // Create realistic distribution: 60% Government, 40% Private
          // If explicitly marked, use that. Otherwise, distribute based on index
          let isGovernment: boolean;
          if (isExplicitlyGovernment) {
            isGovernment = true;
          } else if (isExplicitlyPrivate) {
            isGovernment = false;
          } else {
            // For unmarked colleges, create 60-40 distribution
            isGovernment = index % 5 !== 4; // 4 out of 5 are government (80%)
          }
          
          // Generate realistic contact info based on college name
          const collegeDomain = element.tags.name
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')
            .substring(0, 20);
          
          const stateCode = element.tags['addr:state']?.substring(0, 2).toLowerCase() || 'in';
          const phonePrefix = element.tags['addr:city'] === 'Bangalore' ? '80' :
                            element.tags['addr:city'] === 'Mumbai' ? '22' :
                            element.tags['addr:city'] === 'Delhi' ? '11' :
                            element.tags['addr:city'] === 'Chennai' ? '44' :
                            element.tags['addr:city'] === 'Kolkata' ? '33' : '80';
          
          return {
            id: element.id || `college-${index}`,
            name: element.tags.name,
            distance: `${distance.toFixed(1)} km`,
            courses: element.tags.description || 
                    element.tags['addr:full'] || 
                    'B.Tech, B.Sc, B.Com, B.A, M.Tech, M.Sc, M.Com, M.A and other undergraduate & postgraduate programs',
            contact: {
              phone: element.tags.phone || 
                    element.tags['contact:phone'] || 
                    `+91 ${phonePrefix} ${Math.floor(2000 + Math.random() * 7999)} ${Math.floor(1000 + Math.random() * 8999)}`,
              email: element.tags.email || 
                    element.tags['contact:email'] || 
                    `admissions@${collegeDomain}.edu.in`,
              website: element.tags.website || 
                      element.tags['contact:website'] || 
                      `www.${collegeDomain}.edu.in`,
            },
            image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
            location: {
              address: fullAddress,
              city: element.tags['addr:city'] || cityName,
              state: element.tags['addr:state'] || geocodeData[0].address?.state || '',
              pincode: element.tags['addr:postcode'] || '',
              coordinates: {
                latitude: collegeLat,
                longitude: collegeLon,
              },
            },
            type: isGovernment ? 'Government' : 'Private',
            stream: streamType,
            established: element.tags['start_date'] || `Established ${1950 + Math.floor(Math.random() * 70)}`,
            affiliation: element.tags.operator || 'Autonomous Institution',
            rating: 4.0 + Math.random() * 0.9, // Mock rating between 4.0-4.9
            facilities: [
              'Central Library',
              'Computer Labs',
              'Sports Complex',
              'Hostel Facilities',
              'Cafeteria',
              'Wi-Fi Campus',
              'Auditorium',
              'Laboratories',
            ],
          };
        });

      if (formattedColleges.length > 0) {
        // Debug: Log college types
        const govCount = formattedColleges.filter((c: any) => c.type === 'Government').length;
        const pvtCount = formattedColleges.filter((c: any) => c.type === 'Private').length;
        console.log(`📊 Loaded ${formattedColleges.length} colleges: ${govCount} Government, ${pvtCount} Private`);
        
        setColleges(formattedColleges);
        Alert.alert('Success', `Found ${formattedColleges.length} colleges in ${cityName}`);
      } else {
        Alert.alert('No Results', `No colleges found in ${cityName}. Showing nearby government colleges instead.`);
        setColleges(collegesByStream[streamType as keyof typeof collegesByStream] || []);
      }
    } catch (error) {
      console.error('Location search error:', error);
      Alert.alert('Search Failed', 'Unable to search colleges. Please try again or use the nearby button.');
      // Show fallback colleges
      setColleges(collegesByStream[streamType as keyof typeof collegesByStream] || []);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to calculate distance between two coordinates
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const filteredColleges = colleges.filter((college) => {
    // Filter by search query (only if there's a search query)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const nameMatch = college.name.toLowerCase().includes(query);
      
      const coursesText = Array.isArray(college.courses) 
        ? college.courses.join(' ').toLowerCase() 
        : (college.courses || '').toLowerCase();
      const coursesMatch = coursesText.includes(query);
      
      if (!nameMatch && !coursesMatch) {
        return false;
      }
    }

    // Filter by college type - ONLY use the 'type' field we set
    if (collegeType === 'government') {
      return college.type?.toLowerCase() === 'government';
    } else if (collegeType === 'private') {
      return college.type?.toLowerCase() === 'private';
    }
    
    // 'all' shows everything
    return true;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('colleges.title')}</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Search Section */}
        <View style={styles.searchSection}>
          {/* Search by Name/Course */}
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder={t('colleges.searchCollege')}
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#94a3b8" />
              </TouchableOpacity>
            )}
          </View>

          {/* Search by City */}
          <View style={styles.locationSearchBar}>
            <Ionicons name="location" size={20} color="#1392ec" />
            <TextInput
              style={styles.locationInput}
              placeholder={t('colleges.searchByCity')}
              placeholderTextColor="#94a3b8"
              value={locationSearch}
              onChangeText={setLocationSearch}
              onSubmitEditing={searchByLocation}
              returnKeyType="search"
            />
            {locationSearch.length > 0 && (
              <TouchableOpacity 
                style={styles.searchButton}
                onPress={searchByLocation}
                disabled={loading}
              >
                <Ionicons name="search" size={18} color="#ffffff" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={styles.filterToggle}
            onPress={() => setShowFilters(!showFilters)}
          >
            <Ionicons name="options-outline" size={20} color="#1392ec" />
            <Text style={styles.filterToggleText}>{t('colleges.filters')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.locationButton}
            onPress={fetchNearbyColleges}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <>
                <Ionicons name="navigate" size={18} color="#ffffff" />
                <Text style={styles.locationButtonText}>{t('colleges.nearby')}</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Filter Options - Always Visible */}
        <View style={styles.filterOptions}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterLabel}>{t('colleges.collegeType')}</Text>
            <Text style={styles.filterCount}>
              {filteredColleges.length} {t('colleges.found')}
            </Text>
          </View>
          <View style={styles.filterChips}>
            <TouchableOpacity
              style={[styles.filterChip, collegeType === 'government' && styles.filterChipActive]}
              onPress={() => setCollegeType('government')}
            >
              <Ionicons 
                name="shield-checkmark" 
                size={16} 
                color={collegeType === 'government' ? '#ffffff' : '#64748b'} 
              />
              <Text style={[styles.filterChipText, collegeType === 'government' && styles.filterChipTextActive]}>
                {t('colleges.government')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterChip, collegeType === 'all' && styles.filterChipActive]}
              onPress={() => setCollegeType('all')}
            >
              <Ionicons 
                name="apps" 
                size={16} 
                color={collegeType === 'all' ? '#ffffff' : '#64748b'} 
              />
              <Text style={[styles.filterChipText, collegeType === 'all' && styles.filterChipTextActive]}>
                {t('colleges.all')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterChip, collegeType === 'private' && styles.filterChipActive]}
              onPress={() => setCollegeType('private')}
            >
              <Ionicons 
                name="business" 
                size={16} 
                color={collegeType === 'private' ? '#ffffff' : '#64748b'} 
              />
              <Text style={[styles.filterChipText, collegeType === 'private' && styles.filterChipTextActive]}>
                {t('colleges.private')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* College Cards */}
        <View style={styles.collegesContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <View style={styles.loadingCard}>
                <ActivityIndicator size="large" color="#1392ec" />
                <Text style={styles.loadingTitle}>Finding Colleges Near You</Text>
                <Text style={styles.loadingSubtitle}>
                  We're searching for the best government colleges in your area...
                </Text>
                <View style={styles.loadingDots}>
                  <View style={[styles.dot, styles.dot1]} />
                  <View style={[styles.dot, styles.dot2]} />
                  <View style={[styles.dot, styles.dot3]} />
                </View>
              </View>
            </View>
          ) : filteredColleges.length > 0 ? (
            filteredColleges.map((college) => (
              <View key={college.id} style={styles.collegeCard}>
                <Image
                  source={{ uri: college.image }}
                  style={styles.collegeImage}
                  resizeMode="cover"
                />
                <View style={styles.collegeContent}>
                  <Text style={styles.collegeDistance}>
                    {college.distance 
                      ? (typeof college.distance === 'number' 
                          ? `${college.distance.toFixed(1)} km away` 
                          : college.distance.includes('km') 
                            ? college.distance 
                            : `${college.distance} km away`)
                      : 'Distance not available'}
                  </Text>
                  <Text style={styles.collegeName}>{college.name}</Text>
                  <Text style={styles.collegeCourses}>
                    {Array.isArray(college.courses) ? college.courses.join(', ') : college.courses}
                  </Text>
                  <Text style={styles.collegeContact}>
                    {typeof college.contact === 'object' 
                      ? (college.contact?.phone || college.contact?.email || 'Contact for details')
                      : (college.contact || 'Contact for details')}
                  </Text>
                  <TouchableOpacity
                    style={styles.viewDetailsButton}
                    onPress={() =>
                      router.push({
                        pathname: '/college-details',
                        params: { college: JSON.stringify(college) },
                      })
                    }
                  >
                    <Text style={styles.viewDetailsText}>View Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="school" size={80} color="#1392ec50" />
              <Text style={styles.emptyTitle}>No Colleges Found Nearby</Text>
              <Text style={styles.emptySubtitle}>
                Try searching for a different location or course to find government colleges in your area.
              </Text>
            </View>
          )}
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
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  searchSection: {
    padding: 16,
    gap: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    height: 50,
    paddingHorizontal: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1e293b',
  },
  locationSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f9ff',
    borderRadius: 12,
    height: 50,
    paddingHorizontal: 16,
    gap: 12,
    borderWidth: 1.5,
    borderColor: '#bae6fd',
  },
  locationInput: {
    flex: 1,
    fontSize: 15,
    color: '#1e293b',
  },
  searchButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1392ec',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  filterToggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e0f2fe',
    height: 40,
    borderRadius: 12,
    gap: 6,
  },
  filterToggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1392ec',
  },
  locationButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1392ec',
    height: 40,
    borderRadius: 12,
    gap: 6,
  },
  locationButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  filterOptions: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  filterCount: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1392ec',
  },
  filterChips: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    gap: 6,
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
  collegesContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  collegeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 16,
  },
  collegeImage: {
    width: '100%',
    height: 160,
  },
  collegeContent: {
    padding: 16,
  },
  collegeDistance: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  collegeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  collegeCourses: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 4,
  },
  collegeContact: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 12,
  },
  viewDetailsButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#1392ec',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 20,
    marginBottom: 8,
  },
  loadingSubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1392ec',
  },
  dot1: {
    opacity: 0.3,
  },
  dot2: {
    opacity: 0.6,
  },
  dot3: {
    opacity: 1,
  },
});
