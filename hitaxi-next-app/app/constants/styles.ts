export const mapOptions = {
  zoom: 16,
  disableDefaultUI: true,
  center: location,
  mapTypeId: 'roadmap',
  streetViewControl: false,
  mapTypeControl: false,
  zoomControl: false,
  fullscreenControl: false,
  mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
};
