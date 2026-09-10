import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ChannelPartner, LocationCoordinates } from '../types';

interface PartnerMapProps {
  partners: ChannelPartner[];
  activePartner: ChannelPartner | null;
  onSelectPartner: (partner: ChannelPartner) => void;
  applicantLocation?: LocationCoordinates | null;
  applicantLocationLabel?: string;
  className?: string;
}

export const PartnerMap: React.FC<PartnerMapProps> = ({
  partners,
  activePartner,
  onSelectPartner,
  applicantLocation,
  applicantLocationLabel = 'Your Location',
  className = 'h-[440px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative'
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Default center on India
    const map = L.map(mapContainerRef.current, {
      center: [22.5937, 78.9629],
      zoom: 5,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: true,
    });

    // Add high-contrast OpenStreetMap tiles with proper attribution
    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    });

    tileLayer.addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      userMarkerRef.current = null;
    };
  }, []);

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
            <div class="w-6 h-6 rounded-full bg-blue-600 border-2 border-white shadow-lg flex items-center justify-center text-white text-[11px] font-black z-10">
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
          <div class="text-xs p-1">
            <strong class="font-bold text-blue-700 block">${applicantLocationLabel}</strong>
            <span class="text-slate-500 text-[10px]">Reference point for straight-line distances</span>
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
          <div class="relative cursor-pointer transition-transform duration-200 hover:scale-110 ${isSelected ? 'scale-125 z-50' : 'z-20'}">
            ${isSelected ? '<span class="absolute -inset-2 rounded-full bg-orange-400/40 animate-ping"></span>' : ''}
            <div style="background-color: ${pinBg}; border-color: ${isSelected ? '#FF9933' : '#FFFFFF'};" 
                 class="px-2 py-0.5 rounded-full text-white font-extrabold text-[10px] shadow-md border-2 flex items-center gap-1 whitespace-nowrap">
              <span>${pinType}</span>
              ${partner.isDemo ? '<span class="text-[8px] opacity-90">• DEMO</span>' : ''}
            </div>
          </div>
        `,
        iconSize: [60, 26],
        iconAnchor: [30, 13],
      });

      const marker = L.marker([partner.lat, partner.lng], { icon: customIcon });

      marker.on('click', () => {
        onSelectPartner(partner);
      });

      marker.bindPopup(`
        <div class="text-xs p-1 max-w-[220px] font-sans">
          <div class="flex items-center gap-1.5 mb-1">
            <span style="background-color: ${pinBg};" class="w-2 h-2 rounded-full inline-block"></span>
            <span class="font-black text-slate-800 text-[11px] uppercase">${partner.typeName || partner.type}</span>
          </div>
          <h4 class="font-bold text-slate-900 text-xs mb-1">${partner.name}</h4>
          <p class="text-slate-500 text-[11px] mb-2">${partner.district ? `${partner.district}, ` : ''}${partner.state}</p>
          ${partner.distanceKm ? `<div class="text-emerald-700 font-bold text-[10px]">~${partner.distanceKm.toFixed(1)} km straight-line estimate</div>` : ''}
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

  return (
    <div className={className}>
      <div ref={mapContainerRef} className="w-full h-full z-10" />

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
