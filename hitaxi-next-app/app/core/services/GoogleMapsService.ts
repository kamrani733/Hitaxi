import { Loader } from '@googlemaps/js-api-loader';

class GoogleMapsService {
  private static instance: GoogleMapsService;
  private googleMapsLoader: Loader;
  private isLoaded = false;
  private placesService: google.maps.places.PlacesService | null = null;
  private constructor() {
    this.googleMapsLoader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY as string,
      version: 'weekly',
      libraries: ['places', 'geometry'], // Add 'geometry' here
      mapIds: [process.env.NEXT_PUBLIC_MAPS_API_ID as string],
    });
  }

  public static getInstance(): GoogleMapsService {
    if (!GoogleMapsService.instance) {
      GoogleMapsService.instance = new GoogleMapsService();
    }
    return GoogleMapsService.instance;
  }

  public async getPlaceDetailsByLatLng(lat: number, lng: number): Promise<google.maps.GeocoderResult[] | null> {
    const google = await this.loadGoogleMaps();
    if (!google) {
      console.error('Google Maps API failed to load.');
      return null;
    }

    return new Promise((resolve, reject) => {
      const geocoder = new google.maps.Geocoder();
      const latLng = new google.maps.LatLng(lat, lng);

      geocoder.geocode({ location: latLng }, (results, status) => {
        if (status === google.maps.GeocoderStatus.OK && results) {
          resolve(results);
        } else {
          reject(`Failed to fetch place details for coordinates: ${lat}, ${lng}`);
        }
      });
    });
  }
  // Loads the Google Maps API if it hasn't been loaded already
  public async loadGoogleMaps(): Promise<typeof google | null> {
    if (!this.isLoaded) {
      try {
        await this.googleMapsLoader.load();
        this.isLoaded = true;
      } catch (error) {
        console.error('Error loading Google Maps API:', error);
        return null;
      }
    }
    return window.google;
  }

  // Fetch details of a place given a placeId (returns detailed info about the place)
  public async getPlaceDetails(placeId: string): Promise<google.maps.places.PlaceResult | null> {
    if (!this.placesService) {
      const google = await this.loadGoogleMaps();
      if (!google) {
        return Promise.reject('Google Maps API failed to load');
      }
      const mapElement = document.createElement('div');
      this.placesService = new google.maps.places.PlacesService(mapElement);
    }

    return new Promise((resolve, reject) => {
      if (this.placesService) {
        this.placesService.getDetails({ placeId }, (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place) {
            resolve(place);
          } else {
            reject(`Failed to fetch details for placeId: ${placeId}`);
          }
        });
      } else {
        reject('PlacesService not initialized');
      }
    });
  }

  // Calculate distance and time between two points
  public async getCurrentLocation() {
    return new Promise<{ lat: number; lng: number }>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) =>
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }),
        (error) => reject(error)
      );
    });
  }

  // Calculate distance between two points
  public calculateDistance(
    start: { lat: number; lng: number },
    end: { lat: number; lng: number }
  ): Promise<{ distance: string }> {
    return new Promise((resolve, reject) => {
      this.loadGoogleMaps()
        .then((google) => {
          if (!google) {
            reject('Google Maps failed to load');
            return;
          }
          // Validate lat/lng before creating LatLng objects
          if (!start.lat || !start.lng || !end.lat || !end.lng) {
            reject('Invalid lat/lng values');
            return;
          }

          const startLatLng = new google.maps.LatLng(start.lat, start.lng);
          const endLatLng = new google.maps.LatLng(end.lat, end.lng);

          try {
            const distance = google.maps.geometry.spherical.computeDistanceBetween(startLatLng, endLatLng);
            resolve({ distance: distance.toFixed(2) });
          } catch (error) {
            console.error('Error calculating distance:', error);
            reject('Error calculating distance');
          }
        })
        .catch((error) => {
          reject('Error loading Google Maps');
        });
    });
  }

  public async geocodeAddress(address: string): Promise<google.maps.GeocoderResult[] | null> {
    const google = await this.loadGoogleMaps();
    if (!google) {
      console.error('Google Maps API failed to load.');
      return null;
    }

    return new Promise((resolve, reject) => {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address }, (results, status) => {
        if (status === google.maps.GeocoderStatus.OK && results) {
          resolve(results);
        } else {
          reject(`Failed to geocode address: ${address}`);
        }
      });
    });
  }
}

export default GoogleMapsService;
