declare module '@googlemaps/js-api-loader' {
  export class Loader {
    constructor(options: { apiKey: string; version: string; mapIds: string[] });
    load(): Promise<void>;
  }
}

declare global {
  namespace google.maps {
    export class Map {
      constructor(element: HTMLElement, options: any);
      setCenter(location: { lat: number; lng: number }): void;
      setZoom(zoom: number): void;
    }

    export class AdvancedMarkerElement {
      constructor(options: {
        map: Map;
        position: { lat: number; lng: number };
        title: string;
        content: HTMLElement;
      });
    }

    // You can add other definitions as necessary
  }
}
