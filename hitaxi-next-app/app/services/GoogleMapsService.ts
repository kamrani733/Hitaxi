import { Loader } from '@googlemaps/js-api-loader';

class GoogleMapsService {
  private static instance: GoogleMapsService;
  private googleMapsLoader: Loader;
  private isLoaded = false;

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
}

export default GoogleMapsService;
