declare global {
  namespace google.maps {
    // Extend the MarkerLibrary to include AdvancedMarkerElement
    interface MarkerLibrary {
      AdvancedMarkerElement: typeof google.maps.marker.AdvancedMarkerElement;
      // If there are other markers you use, add them here as well
    }
  }
}

// This line is important to allow TypeScript to recognize this file
export {};
