import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ChannelPartner, LocationCoordinates } from '../types';
import { ExternalLink, Compass, AlertCircle, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PartnerMapProps {
  partners: ChannelPartner[];
  activePartner: ChannelPartner | null;
  onSelectPartner: (partner: ChannelPartner) => void;
  applicantLocation?: LocationCoordinates | null;
  applicantLocationLabel?: string;
  className?: string;
  isFallbackAll?: boolean;
  onResetFilter?: () => void;
}

export type MapLayerType = 'google_streets' | 'google_satellite' | 'google_terrain' | 'osm';

const TILE_CONFIGS: Record<MapLayerType, { url: string; subdomains?: string[]; attribution: string; maxZoom: number; maxNativeZoom?: number; label: string }> = {
  google_streets: {
    url: 'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
    subdomains: ['0', '1', '2', '3'],
    attribution: '&copy; <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Google Maps</a>',
    maxZoom: 20,
    label: 'Google Roads'
  },
  google_satellite: {
    url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    subdomains: ['0', '1', '2', '3'],
    attribution: '&copy; <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Google Satellite</a>',
    maxZoom: 20,
    label: 'Google Satellite'
  },
  google_terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    subdomains: ['a', 'b', 'c'],
    attribution: '&copy; <a href="https://opentopomap.org" target="_blank" rel="noopener noreferrer">OpenTopoMap</a> &amp; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OSM</a> | SRTM Shaded Relief',
    maxZoom: 19,
    maxNativeZoom: 17,
    label: 'Topographic Terrain'
  },
  osm: {
    url: 'https://tile.openstreetmap.de/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    maxZoom: 19,
    label: 'OpenStreetMap'
  }
};

export const PartnerMap: React.FC<PartnerMapProps> = ({
  partners,
  activePartner,
  onSelectPartner,
  applicantLocation,
  applicantLocationLabel = 'Your Location',
  className = 'h-[480px] w-full rounded-3xl overflow-hidden border border-slate-200 shadow-md relative',
  isFallbackAll = false,
  onResetFilter
}) => {
  const { t } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const [activeLayer, setActiveLayer] = useState<MapLayerType>('google_streets');

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Default center on India
    const map = L.map(mapContainerRef.current, {
      center: [22.5937, 78.9629],
      zoom: 5,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
    });

    // Zoom control at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Initial Tile Layer
    const config = TILE_CONFIGS[activeLayer];
    const initialTileLayer = L.tileLayer(config.url, {
      maxZoom: config.maxZoom,
      maxNativeZoom: config.maxNativeZoom || config.maxZoom,
      subdomains: config.subdomains || ['0', '1', '2', '3'],
      attribution: config.attribution,
    });

    initialTileLayer.on('tileerror', (error: any) => {
      if (activeLayer === 'google_terrain' && error?.tile && error?.coords) {
        error.tile.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${error.coords.z}/${error.coords.y}/${error.coords.x}`;
      } else if (activeLayer === 'osm' && error?.tile && error?.coords) {
        error.tile.src = `https://a.tile.openstreetmap.fr/osmfr/${error.coords.z}/${error.coords.x}/${error.coords.y}.png`;
      }
    });

    initialTileLayer.addTo(map);
    tileLayerRef.current = initialTileLayer;

    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      userMarkerRef.current = null;
      tileLayerRef.current = null;
    };
  }, []);

  // Update tile layer when activeLayer changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const config = TILE_CONFIGS[activeLayer];
    const newTileLayer = L.tileLayer(config.url, {
      maxZoom: config.maxZoom,
      maxNativeZoom: config.maxNativeZoom || config.maxZoom,
      subdomains: config.subdomains || ['0', '1', '2', '3'],
      attribution: config.attribution,
    });

    newTileLayer.on('tileerror', (error: any) => {
      if (activeLayer === 'google_terrain' && error?.tile && error?.coords) {
        error.tile.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${error.coords.z}/${error.coords.y}/${error.coords.x}`;
      } else if (activeLayer === 'osm' && error?.tile && error?.coords) {
        error.tile.src = `https://a.tile.openstreetmap.fr/osmfr/${error.coords.z}/${error.coords.x}/${error.coords.y}.png`;
      }
    });

    newTileLayer.addTo(map);
    tileLayerRef.current = newTileLayer;
  }, [activeLayer]);

  // Update applicant user location marker
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    if (applicantLocation && Number.isFinite(applicantLocation.lat) && Number.isFinite(applicantLocation.lng)) {
      const userIcon = L.divIcon({
        className: 'custom-user-pin',
        html: `
          <div class="relative flex flex-col items-center">
            <span class="animate-ping absolute -top-1 inline-flex h-9 w-9 rounded-full bg-blue-500 opacity-75"></span>
            <div class="w-8 h-8 rounded-full bg-blue-600 border-2 border-white shadow-xl flex items-center justify-center text-white text-xs font-black z-10">
              📍
            </div>
            <div class="bg-blue-700 text-white font-bold text-[9px] px-2 py-0.5 rounded-full shadow-md mt-0.5 whitespace-nowrap border border-white">
              ${applicantLocationLabel}
            </div>
          </div>
        `,
        iconSize: [100, 50],
        iconAnchor: [50, 25],
      });

      const uMarker = L.marker([applicantLocation.lat, applicantLocation.lng], {
        icon: userIcon,
        zIndexOffset: 1000
      });

      uMarker.bindPopup(`
        <div class="text-xs p-1 font-sans">
          <div class="flex items-center gap-1 text-blue-700 font-bold mb-1">
            <span>📍</span>
            <span>Applicant Reference Point</span>
          </div>
          <p class="text-slate-800 font-semibold">${applicantLocationLabel}</p>
          <p class="text-[10px] text-slate-500 mt-1 font-mono">${applicantLocation.lat.toFixed(4)}, ${applicantLocation.lng.toFixed(4)}</p>
        </div>
      `);

      uMarker.addTo(map);
      userMarkerRef.current = uMarker;
    }
  }, [applicantLocation, applicantLocationLabel]);

  // Update partner markers when partners array or active partner changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    const bounds = L.latLngBounds([]);

    // Add user marker to bounds if present
    if (applicantLocation && Number.isFinite(applicantLocation.lat) && Number.isFinite(applicantLocation.lng)) {
      bounds.extend([applicantLocation.lat, applicantLocation.lng]);
    }

    const validPartners = partners.filter(p => 
      Number.isFinite(p.lat) && Number.isFinite(p.lng) && p.lat !== 0 && p.lng !== 0
    );

    validPartners.forEach((partner) => {
      const isSelected = activePartner?.id === partner.id;

      // Determine pin status color
      const isBlocked = partner.status === 'PAUSED' || partner.overdueBlocked === true || partner.fundUtilization === 100;
      const isAvailable = !isBlocked && (partner.status === 'AVAILABLE' || partner.statusVerified);
      
      const pinColor = isBlocked 
        ? '#EF4444' // Red
        : isAvailable 
        ? '#059669' // Emerald Green
        : '#EA580C'; // Warm Amber/Orange

      const pinLabel = partner.type ? partner.type.slice(0, 4) : 'SCA';

      // Authentic Google Maps Teardrop SVG Pin
      const customIcon = L.divIcon({
        className: 'custom-partner-marker',
        html: `
          <div class="relative flex flex-col items-center cursor-pointer group select-none ${isSelected ? 'z-50 scale-115' : 'z-20 hover:scale-110'} transition-transform duration-150">
            <div class="relative flex items-center justify-center">
              <svg width="32" height="38" viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg" class="filter drop-shadow-md">
                <!-- Google Maps Teardrop Pin Body -->
                <path d="M16 0C7.163 0 0 7.163 0 16C0 27.5 16 38 16 38C16 38 32 27.5 32 16C32 7.163 24.837 0 16 0Z" 
                      fill="${pinColor}" 
                      stroke="${isSelected ? '#FACC15' : '#FFFFFF'}" 
                      stroke-width="${isSelected ? '2.5' : '1.5'}"/>
                <!-- Inner White Badge -->
                <circle cx="16" cy="15" r="9.5" fill="white"/>
                <!-- Agency Type Text -->
                <text x="16" y="18" text-anchor="middle" font-size="7.5" font-weight="900" fill="${pinColor}" font-family="system-ui, -apple-system, sans-serif">
                  ${pinLabel}
                </text>
              </svg>
              ${isSelected ? '<span class="absolute -inset-1 rounded-full bg-yellow-400/50 animate-ping pointer-events-none"></span>' : ''}
            </div>
            <!-- City / Center Tag Pill -->
            <div class="mt-0.5 bg-slate-900/90 text-white font-bold text-[9px] px-2 py-0.5 rounded-full shadow-md whitespace-nowrap border border-white/20">
              ${partner.city || partner.state}
            </div>
          </div>
        `,
        iconSize: [80, 50],
        iconAnchor: [40, 38],
      });

      const marker = L.marker([partner.lat, partner.lng], { icon: customIcon });

      marker.on('click', () => {
        onSelectPartner(partner);
      });

      const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${partner.name}, ${partner.address}`)}`;
      const googleMapsDirUrl = `https://www.google.com/maps/dir/?api=1&destination=${partner.lat},${partner.lng}${applicantLocation ? `&origin=${applicantLocation.lat},${applicantLocation.lng}` : ''}`;

      marker.bindPopup(`
        <div class="text-xs p-1 max-w-[250px] font-sans">
          <div class="flex items-center gap-1.5 mb-1.5">
            <span style="background-color: ${pinColor};" class="w-2.5 h-2.5 rounded-full inline-block"></span>
            <span class="font-black text-slate-800 text-[11px] uppercase tracking-wide">${partner.typeName || partner.type}</span>
            ${partner.isDemo ? '<span class="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">DEMO</span>' : '<span class="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">MoSJE GOVT</span>'}
          </div>
          <h4 class="font-bold text-slate-900 text-xs mb-1 leading-snug">${partner.name}</h4>
          <p class="text-slate-600 text-[11px] mb-2 leading-tight">${partner.address}</p>
          ${partner.distanceKm ? `<div class="text-emerald-700 font-bold text-[10px] mb-2 bg-emerald-50 px-2 py-0.5 rounded">~${partner.distanceKm.toFixed(1)} km straight-line distance</div>` : ''}
          <div class="pt-2 border-t border-slate-100 flex flex-col gap-1.5">
            <a href="${googleMapsSearchUrl}" target="_blank" rel="noopener noreferrer" 
               class="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1.5 rounded-lg transition-colors text-center cursor-pointer">
               <span>📍 View on Google Maps</span> &nearr;
            </a>
            <a href="${googleMapsDirUrl}" target="_blank" rel="noopener noreferrer" 
               class="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-white bg-blue-600 hover:bg-blue-700 px-2.5 py-1.5 rounded-lg transition-colors text-center shadow-xs cursor-pointer">
               <span>🚗 Google Maps Navigation</span>
            </a>
          </div>
        </div>
      `);

      markersLayer.addLayer(marker);
      bounds.extend([partner.lat, partner.lng]);
    });

    // Auto-fit bounds if we have points
    if (bounds.isValid() && validPartners.length > 0) {
      map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 14,
        animate: true,
      });
    }
  }, [partners, activePartner, onSelectPartner, applicantLocation]);

  // Smoothly pan when active partner changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !activePartner) return;
    if (Number.isFinite(activePartner.lat) && Number.isFinite(activePartner.lng) && activePartner.lat !== 0) {
      map.panTo([activePartner.lat, activePartner.lng], {
        animate: true,
        duration: 0.8,
      });
    }
  }, [activePartner]);

  return (
    <div className={className}>
      {/* Top Controls Bar */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Google Maps Live Badge */}
        <div className="pointer-events-auto flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-slate-200/80 text-xs font-bold text-slate-800">
          <div className="flex items-center gap-0.5">
            <span className="text-[#4285F4] font-black text-base">G</span>
            <span className="text-[#EA4335] font-black text-base">o</span>
            <span className="text-[#FBBC05] font-black text-base">o</span>
            <span className="text-[#4285F4] font-black text-base">g</span>
            <span className="text-[#34A853] font-black text-base">l</span>
            <span className="text-[#EA4335] font-black text-base">e</span>
          </div>
          <span className="text-slate-700 font-extrabold">Maps</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
            {partners.length} {t('map_places_plotted', 'Government Places Plotted')}
          </span>
        </div>

        {/* View Mode & Map Layer Selector */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-lg border border-slate-200/80">
          {(['google_streets', 'google_satellite', 'google_terrain', 'osm'] as MapLayerType[]).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setActiveLayer(layer)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeLayer === layer
                  ? 'bg-[#0A2540] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {layer === 'google_streets' ? t('map_roads', '🗺️ Google Roads') :
               layer === 'google_satellite' ? t('map_satellite', '🛰️ Satellite') :
               layer === 'google_terrain' ? t('map_terrain', '⛰️ Terrain (Topo)') : t('map_osm', '🌐 OSM')}
            </button>
          ))}

          <div className="w-px h-5 bg-slate-200 mx-1"></div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              activePartner 
                ? `${activePartner.name}, ${activePartner.address}` 
                : 'National Scheduled Castes Finance and Development Corporation channelising partners India'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors flex items-center gap-1 cursor-pointer"
            title="Open in Official Google Maps Application"
          >
            <span>{t('map_app_btn', 'Google Maps App')}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Map Rendering Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Floating Notice when Filter Yielded 0 and We Are Displaying All Centers */}
      {isFallbackAll && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 bg-amber-500/95 text-white px-4 py-2 rounded-2xl shadow-xl border border-amber-300 text-xs font-bold flex items-center gap-2.5 backdrop-blur-sm pointer-events-auto">
          <span>{t('map_showing_all', '📍 Showing all verified government places across India')}</span>
          {onResetFilter && (
            <button
              type="button"
              onClick={onResetFilter}
              className="bg-white text-amber-900 px-2.5 py-1 rounded-lg text-[11px] font-black hover:bg-amber-100 cursor-pointer shadow-xs flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('map_reset_filter', 'Reset Filter')}</span>
            </button>
          )}
        </div>
      )}

      {/* Floating Modern Map Legend */}
      <div className="absolute bottom-3 left-3 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 shadow-lg border border-slate-200/80 text-[11px] font-medium text-slate-700 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
          <span className="font-bold">{t('map_status_available', 'Available / Sanctioned')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
          <span className="font-bold">{t('map_status_confirmation', 'Needs Confirmation')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
          <span className="font-bold">{t('map_status_paused', 'Paused / Allocation Full')}</span>
        </div>
        {applicantLocation && (
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span className="font-bold">{t('map_your_location', 'Your Location')}</span>
          </div>
        )}
      </div>
    </div>
  );
};
