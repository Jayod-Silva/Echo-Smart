import { LocationInfo } from '../types';

export const getLocationInfo = async (lat: number, lng: number): Promise<LocationInfo> => {
  try {
    // Using Nominatim API for reverse geocoding (free alternative)
    const response = await fetch(
      ` https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1&accept-language=en`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch location data');
    }
    
    const data = await response.json();
    
    // Extract address and district from the response
    let district = 'Unknown District';
    
    if (data.address) {
      // Try different administrative levels that might contain district information
      district = data.address.state_district ||  // Administrative district
                data.address.county ||           // County level
                data.address.state ||            // State/Province level
                data.address.region ||           // Regional level
                data.address.city ||             // City level
                data.address.town ||             // Town level
                data.address.village ||          // Village level
                data.address.suburb ||           // Suburb level
                data.address.neighbourhood ||    // Neighbourhood level
                data.address.city_district ||    // City district
                'Unknown District';
      
      // Clean up the district name - remove common suffixes and format properly
      if (district && district !== 'Unknown District') {
        district = district
          .replace(/\s+(District|district)$/i, '') // Remove "District" suffix if present
          .replace(/\s+(Division|division)$/i, '') // Remove "Division" suffix if present
          .trim();
        
        // Add "District" suffix if it's not already there and it's not a city/town name
        if (!district.toLowerCase().includes('district') && 
            !district.toLowerCase().includes('colombo') && 
            !district.toLowerCase().includes('kandy') && 
            !district.toLowerCase().includes('galle')) {
          district = `${district} District`;
        }
      }
    }
    
    // If we still don't have a good district, try a secondary API call with different zoom level
    if (district === 'Unknown District' || district.length < 3) {
      try {
        const secondaryResponse = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=8&addressdetails=1&accept-language=en`
        );
        
        if (secondaryResponse.ok) {
          const secondaryData = await secondaryResponse.json();
          if (secondaryData.address) {
            district = secondaryData.address.state ||
                      secondaryData.address.region ||
                      secondaryData.address.county ||
                      district;
            
            if (district && district !== 'Unknown District') {
              district = district
                .replace(/\s+(District|district)$/i, '')
                .replace(/\s+(Division|division)$/i, '')
                .trim();
              
              if (!district.toLowerCase().includes('district')) {
                district = `${district} District`;
              }
            }
          }
        }
      } catch (secondaryError) {
        console.warn('Secondary location lookup failed:', secondaryError);
      }
    }
    
    // Final fallback - if we still don't have a district, use coordinates
    if (district === 'Unknown District' || district.length < 3) {
      district = `Location ${lat.toFixed(3)}, ${lng.toFixed(3)}`;
    }

    // Extract a readable address string from the response
    let address = '';
    if (data.display_name) {
      address = data.display_name;
    } else if (data.address) {
      address = Object.values(data.address).join(', ');
    } else {
      address = `Location ${lat.toFixed(3)}, ${lng.toFixed(3)}`;
    }
    
    return { 
      address: address.length > 100 ? address.substring(0, 100) + '...' : address, 
      district 
    };
    
  } catch (error) {
    console.error('Error fetching location info:', error);
    
    // Fallback with coordinate-based location
    return {
      address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
      district: `Location ${lat.toFixed(3)}, ${lng.toFixed(3)}`
    };
  }
};