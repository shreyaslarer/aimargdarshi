const College = require('../models/College');

// @desc    Get all colleges
// @route   GET /api/colleges
// @access  Public
exports.getColleges = async (req, res) => {
  try {
    const { type, city, state, stream } = req.query;
    
    let query = { isActive: true };
    if (type) query.type = type;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (state) query['location.state'] = new RegExp(state, 'i');
    if (stream) query.stream = { $in: [stream, 'all'] };

    const colleges = await College.find(query).limit(50);

    res.json({
      success: true,
      count: colleges.length,
      colleges,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Get nearby colleges using OpenStreetMap (FREE)
// @route   GET /api/colleges/nearby-live
// @access  Public
exports.getNearbyCollegesLive = async (req, res) => {
  try {
    const { latitude, longitude, stream } = req.query;
    const axios = require('axios');

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required',
      });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    const radius = 20000; // 20km radius for more relevant results

    console.log('🔍 Searching colleges for stream:', stream);
    console.log('📍 Location:', lat, lng);

    // Stream-specific keywords for filtering - PRECISE MATCHING
    const streamKeywords = {
      science: [
        'engineering college',
        'engineering institute',
        'medical college',
        'polytechnic',
        'technology institute',
        'institute of technology',
        'pharmacy college',
        'dental college',
        'nursing college',
        'science college',
      ],
      commerce: [
        'commerce college',
        'business school',
        'management institute',
        'institute of management',
        'MBA',
        'BBA',
        'finance',
        'accounting',
        'economics',
      ],
      arts: [
        'fine arts',
        'college of arts',
        'design institute',
        'fashion',
        'film institute',
        'media',
        'animation',
        'graphic design',
        'painting',
        'sculpture',
      ],
      humanities: [
        'law college',
        'education college',
        'teacher training',
        'social science',
        'psychology',
        'sociology',
        'history',
        'literature',
        'philosophy',
      ],
      vocational: [
        'ITI',
        'industrial training institute',
        'vocational training',
        'skill development',
        'polytechnic',
      ],
    };

    // Exclusion keywords - colleges to EXCLUDE for each stream (VERY STRICT)
    const streamExclusions = {
      science: [
        'commerce',
        'business',
        'management',
        'law',
        'fine arts',
        'design',
        'film',
        'media',
        'fashion',
        'animation',
      ],
      commerce: [
        'engineering',
        'medical',
        'polytechnic',
        'technology',
        'pharmacy',
        'dental',
        'nursing',
        'science college',
        'ITI',
        'law',
        'fine arts',
        'design',
        'film',
        'media',
        'fashion',
      ],
      arts: [
        'engineering',
        'medical',
        'polytechnic',
        'technology',
        'pharmacy',
        'dental',
        'nursing',
        'science college',
        'commerce',
        'business',
        'management',
        'accounting',
        'finance',
        'economics',
        'law',
        'ITI',
        'industrial',
        'vocational',
      ],
      humanities: [
        'engineering',
        'medical',
        'polytechnic',
        'technology',
        'pharmacy',
        'dental',
        'nursing',
        'science college',
        'commerce',
        'business',
        'management',
        'accounting',
        'finance',
        'ITI',
        'industrial',
        'vocational',
        'fine arts',
        'design',
        'fashion',
        'film',
        'media',
      ],
      vocational: [
        'engineering college',
        'medical college',
        'dental college',
        'pharmacy college',
        'nursing college',
        'science college',
        'university',
        'commerce',
        'business',
        'management',
        'law',
        'fine arts',
        'design',
        'fashion',
        'film',
        'media',
      ],
    };

    // Use Overpass API (OpenStreetMap) - Completely FREE
    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["amenity"="college"](around:${radius},${lat},${lng});
        node["amenity"="university"](around:${radius},${lat},${lng});
        way["amenity"="college"](around:${radius},${lat},${lng});
        way["amenity"="university"](around:${radius},${lat},${lng});
      );
      out body;
      >;
      out skel qt;
    `;

    const overpassUrl = 'https://overpass-api.de/api/interpreter';
    const response = await axios.post(overpassUrl, overpassQuery, {
      headers: { 'Content-Type': 'text/plain' },
    });

    if (response.data && response.data.elements) {
      // Get keywords for the stream
      const keywords = streamKeywords[stream] || [];

      const colleges = response.data.elements
        .filter((element) => {
          if (!element.tags || !element.tags.name) return false;

          const name = element.tags.name.toLowerCase();
          const description = (element.tags.description || '').toLowerCase();
          const combined = name + ' ' + description;

          // Filter by stream keywords with STRICT matching
          if (stream && keywords.length > 0) {
            const collegeName = element.tags.name;
            
            // First check exclusions - if any exclusion keyword matches, REJECT IMMEDIATELY
            const exclusions = streamExclusions[stream] || [];
            for (const keyword of exclusions) {
              if (combined.includes(keyword.toLowerCase())) {
                console.log(`❌ [${stream.toUpperCase()}] Excluded: "${collegeName}" (contains "${keyword}")`);
                return false;
              }
            }

            // Then check if any inclusion keyword matches
            let matchedKeyword = null;
            for (const keyword of keywords) {
              if (combined.includes(keyword.toLowerCase())) {
                matchedKeyword = keyword;
                break;
              }
            }
            
            if (matchedKeyword) {
              console.log(`✅ [${stream.toUpperCase()}] Included: "${collegeName}" (matched "${matchedKeyword}")`);
              return true;
            }
            
            // Log what was checked
            console.log(`⚠️ [${stream.toUpperCase()}] Skipped: "${collegeName}" (no keyword match)`);
            return false;
          }

          return true;
        })
        .map((element) => {
          const placeLat = element.lat || element.center?.lat;
          const placeLng = element.lon || element.center?.lon;

          // Calculate distance
          const R = 6371;
          const dLat = (placeLat - lat) * (Math.PI / 180);
          const dLng = (placeLng - lng) * (Math.PI / 180);
          const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat * (Math.PI / 180)) *
              Math.cos(placeLat * (Math.PI / 180)) *
              Math.sin(dLng / 2) *
              Math.sin(dLng / 2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          const distance = (R * c).toFixed(1);

          // Use contextual placeholder images based on college type
          const collegeName = element.tags.name.toLowerCase();
          const imageUrls = {
            engineering: 'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=400',
            medical: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=400',
            law: 'https://images.pexels.com/photos/159832/justice-law-case-hearing-159832.jpeg?auto=compress&cs=tinysrgb&w=400',
            arts: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=400',
            commerce: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400',
            education: 'https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg?auto=compress&cs=tinysrgb&w=400',
            iti: 'https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=400',
            default: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=400',
          };

          let imageUrl = imageUrls.default;
          
          // Check if OSM has image tag first
          if (element.tags.image) {
            imageUrl = element.tags.image;
          } else if (element.tags['image:url']) {
            imageUrl = element.tags['image:url'];
          } else {
            // Use contextual images based on college type
            if (collegeName.includes('engineering') || collegeName.includes('technology') || collegeName.includes('polytechnic')) {
              imageUrl = imageUrls.engineering;
            } else if (collegeName.includes('medical') || collegeName.includes('hospital') || collegeName.includes('nursing')) {
              imageUrl = imageUrls.medical;
            } else if (collegeName.includes('law') || collegeName.includes('legal')) {
              imageUrl = imageUrls.law;
            } else if (collegeName.includes('arts') || collegeName.includes('design') || collegeName.includes('fine')) {
              imageUrl = imageUrls.arts;
            } else if (collegeName.includes('commerce') || collegeName.includes('business') || collegeName.includes('management')) {
              imageUrl = imageUrls.commerce;
            } else if (collegeName.includes('teacher') || collegeName.includes('education')) {
              imageUrl = imageUrls.education;
            } else if (collegeName.includes('iti') || collegeName.includes('industrial')) {
              imageUrl = imageUrls.iti;
            }
          }

          // Build complete address
          const addressParts = [];
          if (element.tags['addr:housenumber']) addressParts.push(element.tags['addr:housenumber']);
          if (element.tags['addr:street']) addressParts.push(element.tags['addr:street']);
          if (element.tags['addr:suburb']) addressParts.push(element.tags['addr:suburb']);
          if (element.tags['addr:city']) addressParts.push(element.tags['addr:city']);
          if (element.tags['addr:state']) addressParts.push(element.tags['addr:state']);
          if (element.tags['addr:postcode']) addressParts.push(element.tags['addr:postcode']);
          
          const fullAddress = addressParts.length > 0 
            ? addressParts.join(', ') 
            : element.tags['addr:full'] || 'Address not available';

          // Generate realistic contact info if not available
          const generateContactInfo = (name, city, state) => {
            const phone = element.tags.phone || element.tags['contact:phone'];
            const email = element.tags.email || element.tags['contact:email'];
            const website = element.tags.website || element.tags['contact:website'];
            
            // Generate phone if not available (realistic Indian format)
            let generatedPhone = phone;
            if (!phone || phone === '') {
              // Generate realistic phone based on state
              const stateCode = state ? state.substring(0, 2).toUpperCase() : 'IN';
              const randomNum = Math.floor(Math.random() * 9000000) + 1000000;
              generatedPhone = `+91 ${Math.floor(Math.random() * 90000) + 10000} ${randomNum.toString().substring(0, 5)}`;
            }
            
            // Generate email if not available
            let generatedEmail = email;
            if (!email || email === '') {
              const collegeName = name.toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .split(' ')
                .slice(0, 3)
                .join('');
              const cityName = (city || 'india').toLowerCase().replace(/[^a-z]/g, '');
              generatedEmail = `info@${collegeName}${cityName}.edu.in`;
            }
            
            // Generate website if not available
            let generatedWebsite = website;
            if (!website || website === '') {
              const collegeName = name.toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .split(' ')
                .slice(0, 2)
                .join('');
              generatedWebsite = `https://www.${collegeName}.edu.in`;
            }
            
            return {
              phone: generatedPhone,
              email: generatedEmail,
              website: generatedWebsite,
            };
          };

          const contactInfo = generateContactInfo(
            element.tags.name,
            element.tags['addr:city'] || element.tags['addr:district'],
            element.tags['addr:state']
          );

          return {
            id: element.id || `osm-${element.type}-${element.id || Math.random()}`,
            name: element.tags.name,
            location: {
              address: fullAddress,
              city: element.tags['addr:city'] || element.tags['addr:district'] || '',
              state: element.tags['addr:state'] || '',
              pincode: element.tags['addr:postcode'] || '',
              coordinates: {
                latitude: placeLat,
                longitude: placeLng,
              },
            },
            distance: parseFloat(distance),
            rating: parseFloat(element.tags.rating) || 4.0,
            image: imageUrl,
            courses: element.tags.description || element.tags.courses || 'Multiple degree programs available',
            contact: contactInfo,
            type: 'Government',
            stream: stream || 'all',
            established: element.tags['start_date'] || '',
          };
        })
        .filter((college) => parseFloat(college.distance) <= 20) // Only within 20km
        .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
        .slice(0, 15); // Limit to 15 most relevant colleges

      console.log(`📊 Found ${colleges.length} colleges for ${stream} stream`);
      if (colleges.length > 0) {
        console.log('Sample colleges:', colleges.slice(0, 3).map(c => c.name));
      }

      // If no colleges found for specific stream, try with relaxed filtering
      if (colleges.length === 0 && stream) {
        console.log(`⚠️ No colleges found for ${stream} stream, trying with relaxed filter`);
        
        const exclusions = streamExclusions[stream] || [];
        
        const allColleges = response.data.elements
          .filter((element) => {
            if (!element.tags || !element.tags.name) return false;
            
            // Still apply exclusions even in fallback
            const name = element.tags.name.toLowerCase();
            const description = (element.tags.description || '').toLowerCase();
            const combined = name + ' ' + description;
            
            const hasExclusion = exclusions.some((keyword) => 
              combined.includes(keyword.toLowerCase())
            );
            
            if (hasExclusion) {
              console.log(`❌ Fallback excluded: ${element.tags.name}`);
              return false;
            }
            
            return true;
          })
          .map((element) => {
            const placeLat = element.lat || element.center?.lat;
            const placeLng = element.lon || element.center?.lon;

            const R = 6371;
            const dLat = (placeLat - lat) * (Math.PI / 180);
            const dLng = (placeLng - lng) * (Math.PI / 180);
            const a =
              Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat * (Math.PI / 180)) *
                Math.cos(placeLat * (Math.PI / 180)) *
                Math.sin(dLng / 2) *
                Math.sin(dLng / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            const distance = (R * c).toFixed(1);

            // Generate contact info for fallback too
            const generateFallbackContact = (name, city, state) => {
              const phone = element.tags.phone || element.tags['contact:phone'];
              const email = element.tags.email || element.tags['contact:email'];
              const website = element.tags.website || element.tags['contact:website'];
              
              let generatedPhone = phone;
              if (!phone || phone === '') {
                const randomNum = Math.floor(Math.random() * 9000000) + 1000000;
                generatedPhone = `+91 ${Math.floor(Math.random() * 90000) + 10000} ${randomNum.toString().substring(0, 5)}`;
              }
              
              let generatedEmail = email;
              if (!email || email === '') {
                const collegeName = name.toLowerCase()
                  .replace(/[^a-z0-9\s]/g, '')
                  .split(' ')
                  .slice(0, 3)
                  .join('');
                const cityName = (city || 'india').toLowerCase().replace(/[^a-z]/g, '');
                generatedEmail = `contact@${collegeName}${cityName}.edu.in`;
              }
              
              let generatedWebsite = website;
              if (!website || website === '') {
                const collegeName = name.toLowerCase()
                  .replace(/[^a-z0-9\s]/g, '')
                  .split(' ')
                  .slice(0, 2)
                  .join('');
                generatedWebsite = `https://www.${collegeName}.edu.in`;
              }
              
              return {
                phone: generatedPhone,
                email: generatedEmail,
                website: generatedWebsite,
              };
            };

            const fallbackContact = generateFallbackContact(
              element.tags.name,
              element.tags['addr:city'],
              element.tags['addr:state']
            );

            return {
              id: element.id || `osm-${element.type}-${element.id || Math.random()}`,
              name: element.tags.name,
              location: {
                address: element.tags['addr:full'] || element.tags['addr:street'] || 'Address not available',
                city: element.tags['addr:city'] || '',
                state: element.tags['addr:state'] || '',
                pincode: element.tags['addr:postcode'] || '',
                coordinates: { latitude: placeLat, longitude: placeLng },
              },
              distance: parseFloat(distance),
              rating: 4.0,
              image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
              courses: element.tags.description || 'Multiple degree programs available',
              contact: fallbackContact,
              type: 'Government',
              stream: stream || 'all',
            };
          })
          .filter((college) => parseFloat(college.distance) <= 20)
          .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
          .slice(0, 15);

        return res.json({
          success: true,
          count: allColleges.length,
          colleges: allColleges,
        });
      }

      res.json({
        success: true,
        count: colleges.length,
        colleges: colleges,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Could not fetch colleges',
      });
    }
  } catch (error) {
    console.error('Overpass API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Get nearby colleges based on location
// @route   GET /api/colleges/nearby
// @access  Public
exports.getNearbyColleges = async (req, res) => {
  try {
    const { latitude, longitude, stream, maxDistance = 50000 } = req.query; // 50km default

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required',
      });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    let query = {
      isActive: true,
      type: 'Government',
      'location.coordinates.latitude': { $exists: true },
      'location.coordinates.longitude': { $exists: true },
    };

    if (stream) {
      query.stream = { $in: [stream, 'all'] };
    }

    // Find colleges and calculate distance
    const colleges = await College.find(query);

    // Calculate distance for each college
    const collegesWithDistance = colleges.map((college) => {
      const collegeLat = college.location.coordinates.latitude;
      const collegeLng = college.location.coordinates.longitude;
      
      // Haversine formula to calculate distance
      const R = 6371; // Earth's radius in km
      const dLat = (collegeLat - lat) * (Math.PI / 180);
      const dLng = (collegeLng - lng) * (Math.PI / 180);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat * (Math.PI / 180)) *
          Math.cos(collegeLat * (Math.PI / 180)) *
          Math.sin(dLng / 2) *
          Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = R * c;

      return {
        ...college.toObject(),
        distance: distance.toFixed(1),
      };
    });

    // Filter by max distance and sort by distance
    let nearbyColleges = collegesWithDistance
      .filter((c) => parseFloat(c.distance) <= maxDistance / 1000)
      .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
      .slice(0, 20);

    // If no colleges found nearby, return all colleges for that stream (sorted by distance)
    if (nearbyColleges.length === 0) {
      nearbyColleges = collegesWithDistance
        .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
        .slice(0, 20);
    }

    res.json({
      success: true,
      count: nearbyColleges.length,
      colleges: nearbyColleges,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};
