import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Crosshair, ExternalLink } from 'lucide-react';
import { AccessNeed, Language, Place } from '../types';
import { computePersonalizedScore } from '../services/accessService';
import { translations } from '../i18n/translations';
import { nandedStrings } from '../i18n/nandedStrings';

interface LeafletMapProps {
  places: Place[];
  needs: AccessNeed[];
  lang: Language;
  onSelectPlace: (placeId: string) => void;
  onMovePin?: (placeId: string, lat: number, lng: number) => void;
  focusTarget?: { lat: number; lng: number; zoom?: number; label?: string } | null;
  heatCounts?: Record<string, number>;
  heightClass?: string;
  showLegend?: boolean;
  hidePassportButton?: boolean;
  singleZoom?: number;
}

const NANDED_CENTER: [number, number] = [19.16, 77.315];

export const LeafletMap: React.FC<LeafletMapProps> = ({
  places,
  needs,
  lang,
  onSelectPlace,
  onMovePin,
  focusTarget,
  heatCounts,
  heightClass = 'h-[420px] md:h-[520px]',
  showLegend = false,
  hidePassportButton = false,
  singleZoom = 16,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const searchLayerRef = useRef<L.LayerGroup | null>(null);
  const [tileError, setTileError] = useState(false);

  const fitPlaces = (map: L.Map, targetPlaces: Place[]) => {
    if (targetPlaces.length === 0) {
      map.setView(NANDED_CENTER, 12, { animate: true });
      return;
    }
    if (targetPlaces.length === 1) {
      const p = targetPlaces[0];
      map.setView([p.lat, p.lng], singleZoom, { animate: true });
      return;
    }
    const bounds = L.latLngBounds(targetPlaces.map((p) => [p.lat, p.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
  };

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: places.length === 1 ? [places[0].lat, places[0].lng] : NANDED_CENTER,
      zoom: places.length === 1 ? singleZoom : 12,
      scrollWheelZoom: false,
    });

    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    });

    let errorCount = 0;
    tileLayer.on('tileerror', () => {
      errorCount += 1;
      if (errorCount >= 4) setTileError(true);
    });
    tileLayer.on('tileload', () => {
      errorCount = 0;
      setTileError(false);
    });
    tileLayer.addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    searchLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    // Ensure tiles render properly after layout shifts, mobile toggles, or tab switches
    const el = containerRef.current;
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ pan: false });
    });
    resizeObserver.observe(el);
    const timer = window.setTimeout(() => map.invalidateSize({ pan: false }), 150);

    return () => {
      window.clearTimeout(timer);
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
      searchLayerRef.current = null;
    };
    // Initialize map instance once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const searchLayer = searchLayerRef.current;
    if (!map || !searchLayer) return;

    searchLayer.clearLayers();
    if (!focusTarget) return;

    map.setView([focusTarget.lat, focusTarget.lng], focusTarget.zoom || 15, {
      animate: true,
    });

    L.circleMarker([focusTarget.lat, focusTarget.lng], {
      radius: 10,
      color: '#0f766e',
      weight: 3,
      fillColor: '#14b8a6',
      fillOpacity: 0.35,
    })
      .bindPopup(focusTarget.label || 'Search match')
      .addTo(searchLayer)
      .openPopup();
  }, [focusTarget]);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    const t = translations[lang];
    const ns = nandedStrings[lang];

    places.forEach((place) => {
      const scoreInfo = computePersonalizedScore(place, needs, lang);
      const count = heatCounts ? heatCounts[place.id] || 0 : 0;

      // Heatmap overlay mode for Manager Analytics
      if (heatCounts && count > 0) {
        L.circle([place.lat, place.lng], {
          radius: 180 + count * 140,
          color: count >= 3 ? '#B91C1C' : count === 2 ? '#D97706' : '#0F766E',
          weight: 1.5,
          fillColor: count >= 3 ? '#DC2626' : count === 2 ? '#F59E0B' : '#14B8A6',
          fillOpacity: Math.min(0.6, 0.2 + count * 0.14),
        }).addTo(group);
      }

      const bgColor =
        scoreInfo.score === null
          ? '#475569'
          : scoreInfo.score >= 80
            ? '#15803D'
            : scoreInfo.score >= 50
              ? '#B45309'
              : '#B91C1C';

      const markerLabel = heatCounts
        ? `${count}`
        : scoreInfo.score !== null
          ? `${scoreInfo.score}`
          : '—';

      const isApprox = !place.isDemoPlace && !place.isPinConfirmed;
      const borderStyle = isApprox ? '2px dashed #fde68a' : '3px solid #ffffff';

      const icon = L.divIcon({
        className: 'access360-map-marker',
        html: `<div style="background:${bgColor};color:#ffffff;width:36px;height:36px;border-radius:9999px;border:${borderStyle};box-shadow:0 2px 8px rgba(15,23,42,0.35);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;font-family:IBM Plex Mono,monospace;">${markerLabel}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const canDrag = !heatCounts && Boolean(onMovePin);
      const marker = L.marker([place.lat, place.lng], {
        icon,
        draggable: canDrag,
        title: `${place.name[lang]} (${markerLabel})`,
        keyboard: true,
      }).addTo(group);

      if (canDrag && onMovePin) {
        marker.on('dragend', () => {
          const pos = marker.getLatLng();
          onMovePin(place.id, Number(pos.lat.toFixed(6)), Number(pos.lng.toFixed(6)));
        });
      }

      const popupEl = document.createElement('div');
      popupEl.style.padding = '12px 14px';
      popupEl.style.fontFamily = 'Public Sans, system-ui, sans-serif';
      popupEl.style.color = '#0f172a';
      popupEl.style.minWidth = '210px';

      const titleEl = document.createElement('div');
      titleEl.textContent = place.name[lang];
      titleEl.style.fontWeight = '700';
      titleEl.style.fontSize = '14px';
      titleEl.style.marginBottom = '4px';

      const metaEl = document.createElement('div');
      metaEl.textContent = heatCounts
        ? `${t.categories[place.category]} · ${count} ${t.common.reports}`
        : `${t.categories[place.category]} · ${
            scoreInfo.score !== null ? `${scoreInfo.score}/100` : ns.notYetAudited
          }`;
      metaEl.style.fontSize = '12px';
      metaEl.style.color = '#475569';
      metaEl.style.marginBottom = '4px';

      const pinEl = document.createElement('div');
      pinEl.textContent = place.isDemoPlace
        ? ns.demoSampleBadge
        : place.isPinConfirmed
          ? ns.confirmedPin
          : `${ns.approximatePin} (${canDrag ? 'drag to adjust' : 'unconfirmed'})`;
      pinEl.style.fontSize = '11px';
      pinEl.style.color = place.isPinConfirmed || place.isDemoPlace ? '#0f766e' : '#b45309';
      pinEl.style.fontWeight = '600';
      pinEl.style.marginBottom = '10px';

      popupEl.appendChild(titleEl);
      popupEl.appendChild(metaEl);
      popupEl.appendChild(pinEl);

      const actionsEl = document.createElement('div');
      actionsEl.style.display = 'flex';
      actionsEl.style.flexDirection = 'column';
      actionsEl.style.gap = '6px';

      if (!hidePassportButton) {
        const btnEl = document.createElement('button');
        btnEl.type = 'button';
        btnEl.textContent = t.common.openPassport;
        btnEl.style.background = '#0f766e';
        btnEl.style.color = '#ffffff';
        btnEl.style.border = 'none';
        btnEl.style.borderRadius = '8px';
        btnEl.style.padding = '8px 12px';
        btnEl.style.fontSize = '12px';
        btnEl.style.fontWeight = '600';
        btnEl.style.cursor = 'pointer';
        btnEl.style.width = '100%';
        btnEl.onclick = () => onSelectPlace(place.id);
        actionsEl.appendChild(btnEl);
      }

      const dirLink = document.createElement('a');
      dirLink.href = `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=17/${place.lat}/${place.lng}`;
      dirLink.target = '_blank';
      dirLink.rel = 'noopener noreferrer';
      dirLink.textContent =
        lang === 'hi'
          ? 'OpenStreetMap पर देखें'
          : lang === 'mr'
            ? 'OpenStreetMap वर पहा'
            : 'Open in OpenStreetMap';
      dirLink.style.display = 'block';
      dirLink.style.textAlign = 'center';
      dirLink.style.fontSize = '11px';
      dirLink.style.fontWeight = '600';
      dirLink.style.color = '#0f766e';
      dirLink.style.padding = '4px 6px';
      dirLink.style.textDecoration = 'none';
      actionsEl.appendChild(dirLink);

      popupEl.appendChild(actionsEl);

      marker.bindPopup(popupEl);
    });

    if (!focusTarget) {
      fitPlaces(map, places);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [places, needs, lang, heatCounts, onSelectPlace, onMovePin, focusTarget, hidePassportButton, singleZoom]);

  const handleRecenter = () => {
    if (mapRef.current) fitPlaces(mapRef.current, places);
  };

  const recenterLabel =
    lang === 'hi' ? 'मैप रीसेंटर करें' : lang === 'mr' ? 'नकाशा मध्यभागी आणा' : 'Recenter map';

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      <div className="relative">
        <div
          ref={containerRef}
          className={`w-full ${heightClass}`}
          aria-label={translations[lang].explore.mapDemoNote}
        />

        <button
          type="button"
          onClick={handleRecenter}
          title={recenterLabel}
          aria-label={recenterLabel}
          className="absolute top-3 right-3 z-[400] inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 text-xs font-semibold text-slate-800 dark:text-slate-100 shadow-sm hover:bg-white dark:hover:bg-slate-800"
        >
          <Crosshair className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span className="hidden sm:inline">{recenterLabel}</span>
        </button>

        {tileError && (
          <div className="absolute inset-x-3 bottom-3 z-[400] rounded-xl bg-white/95 dark:bg-slate-900/95 border border-amber-300 dark:border-amber-700 px-3 py-2 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2 shadow-sm">
            <span>
              {lang === 'hi'
                ? 'मैप टाइल्स लोड नहीं हो सकीं। इंटरनेट जांचें या सीधे OpenStreetMap खोलें।'
                : lang === 'mr'
                  ? 'नकाशा टाइल्स लोड झाल्या नाहीत. इंटरनेट तपासा किंवा OpenStreetMap उघडा.'
                  : 'Map tiles could not load (network blocked or offline). You can still view pins or open OpenStreetMap.'}
            </span>
            <a
              href={`https://www.openstreetmap.org/#map=13/${NANDED_CENTER[0]}/${NANDED_CENTER[1]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-teal-800 dark:text-teal-300 hover:underline whitespace-nowrap"
            >
              <span>OpenStreetMap</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {showLegend && !heatCounts && (
        <div className="px-3.5 py-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'अच्छा (80+)' : lang === 'mr' ? 'उत्तम (80+)' : 'Good (80+)'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'आंशिक (50–79)' : lang === 'mr' ? 'अंशतः (50–79)' : 'Partial (50–79)'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'सीमित (<50)' : lang === 'mr' ? 'मर्यादित (<50)' : 'Limited (<50)'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#475569]" aria-hidden="true" />
            <span>{nandedStrings[lang].notYetAudited}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#475569] border-2 border-dashed border-amber-300" aria-hidden="true" />
            <span>{nandedStrings[lang].approximatePin}</span>
          </span>
        </div>
      )}
    </div>
  );
};
