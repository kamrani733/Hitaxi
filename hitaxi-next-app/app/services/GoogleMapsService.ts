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
      libraries: ['places'],
      mapIds: [process.env.NEXT_PUBLIC_MAPS_API_ID as string],
    });
  }

  public static getInstance(): GoogleMapsService {
    if (!GoogleMapsService.instance) {
      GoogleMapsService.instance = new GoogleMapsService();
    }
    return GoogleMapsService.instance;
  }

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

  public async getPlaceDetails(
    placeId: string
  ): Promise<google.maps.places.PlaceResult | null> {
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
}

export default GoogleMapsService;
