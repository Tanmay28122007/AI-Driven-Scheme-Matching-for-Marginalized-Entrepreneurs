import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ChannelPartner, LocationCoordinates } from '../types';
import { Layers, MapPin, Navigation, ExternalLink, Globe, Compass } from 'lucide-react';

interface PartnerMapProps {
  partners: ChannelPartner[];
  activePartner: ChannelPartner | null;
  onSelectPartner: (partner: ChannelPartner) => void;
  applicantLocation?: LocationCoordinates | null;
  applicantLocationLabel?: string;
  className?: string;
}

type MapLayerType = 'google_streets' | 'google_satellite' | 'google_terrain' | 'osm';

const TILE_CONFIGS: Record<MapLayerType, { url: string; subdomains?: string[]; attribution: string; maxZoom: number; label: string }> = {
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
    url: 'https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
    subdomains: ['0', '1', '2', '3'],
    attribution: '&copy; <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Google Terrain</a>',
    maxZoom: 20,
    label: 'Google Terrain'
  },
  osm: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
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
  className = 'h-[460px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative'
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const [activeLayer, setActiveLayer] = useState<MapLayerType>('google_streets');
  const [viewMode, setViewMode] = useState<'map' | 'google_embed'>('map');

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Default center on India
    const map = L.map(mapContainerRef.current, {
      center: [22.5937, 78.9629],
      zoom: 5,
      zoomControl: false, // We'll add custom positioned zoom control
      attributionControl: true,
      scrollWheelZoom: true,
    });

    // Custom positioned zoom control at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Initial Google Maps Roadmap Tile Layer
    const config = TILE_CONFIGS[activeLayer];
    const initialTileLayer = L.tileLayer(config.url, {
      maxZoom: config.maxZoom,
      subdomains: config.subdomains || ['0', '1', '2', '3'],
      attribution: config.attribution,
    }).addTo(map);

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
      subdomains: config.subdomains || ['0', '1', '2', '3'],
      attribution: config.attribution,
    }).addTo(map);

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
          <div class="relative flex items-center justify-center">
            <span class="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-blue-400 opacity-75"></span>
            <div class="w-7 h-7 rounded-full bg-blue-600 border-2 border-white shadow-xl flex items-center justify-center text-white text-xs font-black z-10">
              📍
            </div>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const userMarker = L.marker([applicantLocation.lat, applicantLocation.lng], { icon: userIcon })
        .addTo(map)
        .bindPopup(`
          <div class="text-xs p-1 font-sans">
            <strong class="font-bold text-blue-700 block text-sm">${applicantLocationLabel}</strong>
            <span class="text-slate-500 text-[11px]">Your detected location coordinates</span>
          </div>
        `);

      userMarkerRef.current = userMarker;
    }
  }, [applicantLocation, applicantLocationLabel]);

  // Render partner markers and handle auto-bounds
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    const validPartners = partners.filter(
      (p) => Number.isFinite(p.lat) && Number.isFinite(p.lng) && p.lat !== 0 && p.lng !== 0
    );

    const bounds = L.latLngBounds([]);

    // Include applicant location in bounds if present
    if (applicantLocation && Number.isFinite(applicantLocation.lat) && Number.isFinite(applicantLocation.lng)) {
      bounds.extend([applicantLocation.lat, applicantLocation.lng]);
    }

    validPartners.forEach((partner) => {
      const isSelected = activePartner?.id === partner.id;

      // Determine pin status color
      const isBlocked = partner.status === 'PAUSED' || partner.overdueBlocked === true || partner.fundUtilization === 100;
      const isAvailable = !isBlocked && (partner.status === 'AVAILABLE' || partner.statusVerified);
      
      const pinBg = isBlocked 
        ? '#EF4444' // Red
        : isAvailable 
        ? '#10B981' // Emerald
        : '#F59E0B'; // Amber

      const pinType = partner.type || 'SCA';

      const customIcon = L.divIcon({
        className: 'custom-partner-marker',
        html: `
          <div class="relative cursor-pointer transition-transform duration-200 hover:scale-115 ${isSelected ? 'scale-125 z-50' : 'z-20'}">
            ${isSelected ? '<span class="absolute -inset-2 rounded-full bg-orange-400/40 animate-ping"></span>' : ''}
            <div style="background-color: ${pinBg}; border-color: ${isSelected ? '#FF9933' : '#FFFFFF'};" 
                 class="px-2.5 py-1 rounded-full text-white font-extrabold text-[10px] shadow-lg border-2 flex items-center gap-1 whitespace-nowrap">
              <span>${pinType}</span>
              ${partner.isDemo ? '<span class="text-[8px] opacity-90">• DEMO</span>' : ''}
            </div>
          </div>
        `,
        iconSize: [64, 28],
        iconAnchor: [32, 14],
      });

      const marker = L.marker([partner.lat, partner.lng], { icon: customIcon });

      marker.on('click', () => {
        onSelectPartner(partner);
      });

      const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${partner.name}, ${partner.address}`)}`;
      const googleMapsDirUrl = `https://www.google.com/maps/dir/?api=1&destination=${partner.lat},${partner.lng}${applicantLocation ? `&origin=${applicantLocation.lat},${applicantLocation.lng}` : ''}`;

      marker.bindPopup(`
        <div class="text-xs p-1 max-w-[240px] font-sans">
          <div class="flex items-center gap-1.5 mb-1.5">
            <span style="background-color: ${pinBg};" class="w-2.5 h-2.5 rounded-full inline-block"></span>
            <span class="font-black text-slate-800 text-[11px] uppercase tracking-wide">${partner.typeName || partner.type}</span>
            ${partner.isDemo ? '<span class="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">DEMO</span>' : '<span class="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">GOVT</span>'}
          </div>
          <h4 class="font-bold text-slate-900 text-xs mb-1 leading-snug">${partner.name}</h4>
          <p class="text-slate-600 text-[11px] mb-2 leading-tight">${partner.address}</p>
          ${partner.distanceKm ? `<div class="text-emerald-700 font-bold text-[10px] mb-2 bg-emerald-50 px-2 py-0.5 rounded">~${partner.distanceKm.toFixed(1)} km straight-line distance</div>` : ''}
          <div class="pt-2 border-t border-slate-100 flex flex-col gap-1.5">
            <a href="${googleMapsSearchUrl}" target="_blank" rel="noopener noreferrer" 
               class="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1.5 rounded-lg transition-colors text-center">
               <span>📍 Open in Google Maps</span> &nearr;
            </a>
            <a href="${googleMapsDirUrl}" target="_blank" rel="noopener noreferrer" 
               class="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-white bg-blue-600 hover:bg-blue-700 px-2.5 py-1.5 rounded-lg transition-colors text-center shadow-xs">
               <span>🚗 Google Directions</span>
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
        padding: [45, 45],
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

  // Embed URL for active partner or general search
  const embedTarget = activePartner || partners[0];
  const googleEmbedUrl = embedTarget
    ? `https://maps.google.com/maps?q=${embedTarget.lat},${embedTarget.lng}&hl=en&z=15&output=embed`
    : `https://maps.google.com/maps?q=government+offices+india&hl=en&z=6&output=embed`;

  return (
    <div className={className}>
      {/* Top Controls Bar */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Google Maps Live Badge */}
        <div className="pointer-events-auto flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-slate-200/80 text-xs font-bold text-slate-800">
          <div className="flex items-center gap-0.5">
            <span className="text-[#4285F4] font-black text-sm">G</span>
            <span className="text-[#EA4335] font-black text-sm">o</span>
            <span className="text-[#FBBC05] font-black text-sm">o</span>
            <span className="text-[#4285F4] font-black text-sm">g</span>
            <span className="text-[#34A853] font-black text-sm">l</span>
            <span className="text-[#EA4335] font-black text-sm">e</span>
          </div>
          <span className="text-slate-600 font-bold">Maps</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
            {partners.length} Govt Places
          </span>
        </div>

        {/* View Mode & Map Layer Selector */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1 rounded-xl shadow-md border border-slate-200/80">
          {/* Layer switcher */}
          {(['google_streets', 'google_satellite', 'google_terrain', 'osm'] as MapLayerType[]).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => {
                setActiveLayer(layer);
                setViewMode('map');
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                activeLayer === layer && viewMode === 'map'
                  ? 'bg-[#0A2540] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {layer === 'google_streets' ? '🗺️ Google Roads' :
               layer === 'google_satellite' ? '🛰️ Satellite' :
               layer === 'google_terrain' ? '⛰️ Terrain' : '🌐 OSM'}
            </button>
          ))}

          <div className="w-px h-4 bg-slate-200 mx-0.5"></div>

          {/* Direct Google Live View Toggle */}
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'google_embed' ? 'map' : 'google_embed')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
              viewMode === 'google_embed'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200'
            }`}
            title="Switch to Google Maps Live Embed Frame"
          >
            <span>Live Embed</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Map Rendering Area */}
      {viewMode === 'map' ? (
        <div ref={mapContainerRef} className="w-full h-full z-10" />
      ) : (
        <div className="w-full h-full relative z-10 bg-slate-100">
          <iframe
            title="Google Maps Live Government Place Embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={googleEmbedUrl}
          />
          <div className="absolute top-14 left-3 z-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-2">
            <span>📍 Showing: <strong>{embedTarget?.name || 'Selected Government Place'}</strong></span>
            <button
              onClick={() => setViewMode('map')}
              className="text-blue-600 font-bold hover:underline cursor-pointer ml-1"
            >
              Switch to Pin View
            </button>
          </div>
        </div>
      )}

      {/* Floating Modern Map Legend */}
      <div className="absolute bottom-3 left-3 z-20 bg-white/95 backdrop-blur-md rounded-xl p-2.5 shadow-md border border-slate-200/80 text-[11px] font-medium text-slate-700 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span>Needs Confirmation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
          <span>Paused / Cap Reached</span>
        </div>
        {applicantLocation && (
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span>Your Point</span>
          </div>
        )}
      </div>

      {/* Empty State Overlay */}
      {partners.length === 0 && (
        <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-xs flex items-center justify-center p-6 text-center">
          <div className="max-w-xs space-y-1">
            <span className="text-2xl">🗺️</span>
            <p className="font-bold text-sm text-[#0A2540]">No Channel Partners on Map</p>
            <p className="text-xs text-slate-500">No centers match the active filter criteria. Try adjusting your state or partner type.</p>
          </div>
        </div>
      )}
    </div>
  );
};
