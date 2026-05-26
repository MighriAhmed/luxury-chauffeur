(function () {
  const MAP_ID = 'tunisia-google-map';
  const GOLD = '#c4a052';

  const hubCoords = [
    { id: 'tunis', lat: 36.851, lng: 10.227, label: 'Tunis' },
    { id: 'hammamet', lat: 36.4, lng: 10.617, label: 'Hammamet' },
    { id: 'sousse', lat: 35.825, lng: 10.608, label: 'Sousse' },
    { id: 'sfax', lat: 34.741, lng: 10.76, label: 'Sfax' },
    { id: 'djerba', lat: 33.808, lng: 10.845, label: 'Djerba' },
    { id: 'sahara', lat: 33.92, lng: 8.134, label: 'Sahara' },
  ];

  const darkStyles = [
    { elementType: 'geometry', stylers: [{ color: '#111113' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#111113' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#9a9aa6' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#c4a052', lightness: -50 }] },
    { featureType: 'administrative.country', elementType: 'geometry.stroke', stylers: [{ color: '#c4a052', weight: 1.2 }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1a1a1e' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#6b6b76' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#080809' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  ];

  const lightStyles = [
    { elementType: 'geometry', stylers: [{ color: '#f0ebe3' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#5c5c66' }] },
    { featureType: 'administrative.country', elementType: 'geometry.stroke', stylers: [{ color: '#9a7b3a', weight: 1.2 }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#d4cfc4' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  ];

  let mapInstance = null;
  let markers = [];

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyMapTheme() {
    if (!mapInstance) return;
    const light = getTheme() === 'light';
    mapInstance.setOptions({
      styles: light ? lightStyles : darkStyles,
      backgroundColor: light ? '#f9f7f3' : '#080809',
    });
  }

  function clearMarkers() {
    markers.forEach((m) => m.setMap(null));
    markers = [];
  }

  function addMarkers(map) {
    clearMarkers();
    hubCoords.forEach((hub) => {
      const marker = new google.maps.Marker({
        position: { lat: hub.lat, lng: hub.lng },
        map,
        title: hub.label,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 7,
          fillColor: GOLD,
          fillOpacity: 1,
          strokeColor: '#f7f4ee',
          strokeWeight: 2,
        },
      });
      markers.push(marker);
    });
  }

  function initMap() {
    const el = document.getElementById(MAP_ID);
    if (!el || mapInstance) return;

    const bounds = new google.maps.LatLngBounds();
    hubCoords.forEach((h) => bounds.extend({ lat: h.lat, lng: h.lng }));

    mapInstance = new google.maps.Map(el, {
      center: { lat: 34.2, lng: 9.5 },
      zoom: 6,
      disableDefaultUI: true,
      zoomControl: true,
      zoomControlOptions: { position: google.maps.ControlPosition.RIGHT_CENTER },
      gestureHandling: 'cooperative',
      styles: getTheme() === 'light' ? lightStyles : darkStyles,
      backgroundColor: getTheme() === 'light' ? '#f9f7f3' : '#080809',
    });

    mapInstance.fitBounds(bounds, { top: 24, right: 24, bottom: 24, left: 24 });
    google.maps.event.addListenerOnce(mapInstance, 'bounds_changed', () => {
      if (mapInstance.getZoom() > 7) mapInstance.setZoom(7);
    });

    addMarkers(mapInstance);
  }

  function loadGoogleMaps(apiKey) {
    if (window.google?.maps) {
      initMap();
      return;
    }
    const existing = document.querySelector('script[data-google-maps]');
    if (existing) {
      existing.addEventListener('load', initMap);
      return;
    }
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.dataset.googleMaps = 'true';
    script.onload = initMap;
    script.onerror = () => {
      const el = document.getElementById(MAP_ID);
      if (el) {
        el.innerHTML =
          '<p class="flex h-full min-h-[220px] items-center justify-center px-4 text-center text-sm text-muted">Map unavailable. Check your connection or API key.</p>';
      }
    };
    document.head.appendChild(script);
  }

  function bootstrap() {
    const el = document.getElementById(MAP_ID);
    if (!el) return;
    const apiKey = el.dataset.apiKey;
    if (!apiKey) {
      el.innerHTML =
        '<img src="/tunisia-map.svg" alt="Map of Tunisia" class="mx-auto h-auto w-full max-w-[220px]" width="220" height="358" />';
      return;
    }
    loadGoogleMaps(apiKey);
    new MutationObserver(applyMapTheme).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    window.addEventListener('languagechange', applyMapTheme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
