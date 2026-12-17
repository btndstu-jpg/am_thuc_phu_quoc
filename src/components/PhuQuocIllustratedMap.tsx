import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Clock,
  Compass,
  Eye,
  EyeOff,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  CATEGORIES,
  CulinaryCategory,
  CulinaryPlace,
  IslandZone,
  ZONES,
} from '../data/phuQuocData';
import {
  ISLAND_GEO_LABELS,
  OSM_MAP_VIEWBOX,
  PHU_QUOC_ISLAND_PATH,
  PHU_QUOC_ROAD_PATHS,
  projectLatLngToSvg,
} from '../data/phuQuocOsmMap';
import { useI18n } from '../i18n/I18nContext';
import { filterPlaces } from '../utils/placesFilter';
import { SmartImage } from './SmartImage';

interface PhuQuocIllustratedMapProps {
  focusedPlace: { place: CulinaryPlace; token: number } | null;
  onOpenDetail: (place: CulinaryPlace) => void;
}

interface CameraState {
  cx: number;
  cy: number;
  zoom: number;
}

const DEFAULT_CAMERA: CameraState = {
  cx: OSM_MAP_VIEWBOX.width / 2,
  cy: OSM_MAP_VIEWBOX.height / 2,
  zoom: 1,
};

const ZONE_CAMERAS: Record<IslandZone, CameraState> = {
  'bac-dao': (() => {
    const p = projectLatLngToSvg(10.33, 103.9);
    return { cx: p.x, cy: p.y, zoom: 2.05 };
  })(),
  'duong-dong': (() => {
    const p = projectLatLngToSvg(10.214, 103.963);
    return { cx: p.x, cy: p.y, zoom: 4.2 };
  })(),
  'duong-to': (() => {
    const p = projectLatLngToSvg(10.180, 104.008);
    return { cx: p.x, cy: p.y, zoom: 2.35 };
  })(),
  'nam-dao': (() => {
    const p = projectLatLngToSvg(10.002, 104.016);
    return { cx: p.x, cy: p.y, zoom: 2.05 };
  })(),
};

const HON_THOM_POLY = [
  [9.968, 104.015],
  [9.966, 104.022],
  [9.958, 104.028],
  [9.948, 104.024],
  [9.946, 104.016],
  [9.954, 104.012],
  [9.963, 104.011],
]
  .map(([lat, lng]) => {
    const { x, y } = projectLatLngToSvg(lat, lng);
    return `${x},${y}`;
  })
  .join(' ');

const PRIMARY_ROADS_D = PHU_QUOC_ROAD_PATHS.filter(
  (r) => r.type === 'primary' || r.type === 'trunk'
)
  .map((r) => r.d)
  .join(' ');

const SECONDARY_ROADS_D = PHU_QUOC_ROAD_PATHS.filter(
  (r) => r.type !== 'primary' && r.type !== 'trunk'
)
  .map((r) => r.d)
  .join(' ');

export function PhuQuocIllustratedMap({
  focusedPlace,
  onOpenDetail,
}: PhuQuocIllustratedMapProps) {
  const { dict, localizedPlaces, placesById } = useI18n();
  const [camera, setCamera] = useState<CameraState>(DEFAULT_CAMERA);
  const [selectedZone, setSelectedZone] = useState<IslandZone | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CulinaryCategory | 'all'>('all');
  const [showRoads, setShowRoads] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [activePlaceId, setActivePlaceId] = useState<string>(localizedPlaces[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const lastFocusedTokenRef = useRef<number | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startCx: number;
    startCy: number;
  }>({ active: false, startX: 0, startY: 0, startCx: 0, startCy: 0 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!focusedPlace) return;
    if (lastFocusedTokenRef.current === focusedPlace.token) return;
    lastFocusedTokenRef.current = focusedPlace.token;
    const { place } = focusedPlace;
    setSelectedZone('all');
    setSelectedCategory('all');
    setActivePlaceId(place.id);
    const p = projectLatLngToSvg(place.lat, place.lng);
    setCamera({
      cx: p.x,
      cy: p.y,
      zoom: place.zone === 'duong-dong' ? 4.4 : 2.9,
    });
  }, [focusedPlace]);

  const activePlace = useMemo(
    () => placesById.get(activePlaceId) ?? localizedPlaces[0],
    [placesById, activePlaceId, localizedPlaces]
  );

  const filteredPlaces = useMemo(
    () =>
      filterPlaces(localizedPlaces, {
        zone: selectedZone,
        category: selectedCategory,
      }),
    [localizedPlaces, selectedZone, selectedCategory]
  );

  const markerScale = 1 / Math.pow(camera.zoom, 0.72);

  const projectedPlaces = useMemo(() => {
    const base = filteredPlaces.map((place) => {
      const pt = projectLatLngToSvg(place.lat, place.lng);
      return { place, x: pt.x, y: pt.y };
    });

    const minDist = camera.zoom >= 4.0 ? 12.5 : Math.max(12.5, 28 * markerScale);
    const adjusted = base.map((item) => ({ ...item }));

    for (let iter = 0; iter < 40; iter++) {
      for (let i = 0; i < adjusted.length; i++) {
        for (let j = i + 1; j < adjusted.length; j++) {
          const dx = adjusted[j].x - adjusted[i].x;
          const dy = adjusted[j].y - adjusted[i].y;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist < minDist) {
            const push = (minDist - dist) / 2;
            const nx = dx / dist;
            const ny = dy / dist;
            adjusted[i].x -= nx * push;
            adjusted[i].y -= ny * push;
            adjusted[j].x += nx * push;
            adjusted[j].y += ny * push;
          }
        }
      }
    }
    return adjusted;
  }, [filteredPlaces, camera.zoom, markerScale]);

  const viewBox = useMemo(() => {
    const vw = OSM_MAP_VIEWBOX.width / camera.zoom;
    const vh = OSM_MAP_VIEWBOX.height / camera.zoom;
    const minX = Math.max(-80, Math.min(OSM_MAP_VIEWBOX.width - vw + 80, camera.cx - vw / 2));
    const minY = Math.max(-80, Math.min(OSM_MAP_VIEWBOX.height - vh + 80, camera.cy - vh / 2));
    return `${minX.toFixed(1)} ${minY.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;
  }, [camera]);

  const handleZoneSelect = (zone: IslandZone | 'all') => {
    setSelectedZone(zone);
    setCamera(zone === 'all' ? DEFAULT_CAMERA : ZONE_CAMERAS[zone]);
    const nextPlaces = filterPlaces(localizedPlaces, {
      zone,
      category: selectedCategory,
    });
    if (nextPlaces.length > 0 && !nextPlaces.some((p) => p.id === activePlace.id)) {
      setActivePlaceId(nextPlaces[0].id);
    }
  };

  const handleZoomStep = (delta: number) => {
    setCamera((prev) => ({
      ...prev,
      zoom: Math.max(1, Math.min(5.2, Number((prev.zoom + delta).toFixed(2)))),
    }));
  };

  const handleSelectPlace = (place: CulinaryPlace) => {
    setActivePlaceId(place.id);
    const p = projectLatLngToSvg(place.lat, place.lng);
    setCamera((prev) => ({
      cx: p.x,
      cy: p.y,
      zoom: Math.max(prev.zoom, place.zone === 'duong-dong' ? 4.1 : 3.2),
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('[data-pin="true"]')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startCx: camera.cx,
      startCy: camera.cy,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const vw = OSM_MAP_VIEWBOX.width / camera.zoom;
    const vh = OSM_MAP_VIEWBOX.height / camera.zoom;
    const dxSvg = ((e.clientX - dragRef.current.startX) / rect.width) * vw;
    const dySvg = ((e.clientY - dragRef.current.startY) / rect.height) * vh;

    setCamera((prev) => ({
      ...prev,
      cx: Math.max(60, Math.min(OSM_MAP_VIEWBOX.width - 60, dragRef.current.startCx - dxSvg)),
      cy: Math.max(60, Math.min(OSM_MAP_VIEWBOX.height - 60, dragRef.current.startCy - dySvg)),
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const activeCat = CATEGORIES[activePlace.category];
  const activeCatTr = dict.categories[activePlace.category];

  const cableStart = projectLatLngToSvg(10.0254, 104.0082);
  const cableEnd = projectLatLngToSvg(9.961, 104.018);
  const parkCenter = projectLatLngToSvg(10.355, 104.005);
  const hamNinhHills = projectLatLngToSvg(10.22, 104.02);

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#162E35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141718] tracking-tight">
              {dict.map.titlePrefix}{' '}
              <span className="text-[#E1674C]">{dict.map.titleHighlight}</span>{' '}
              {dict.map.titleSuffix}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowRoads((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                showRoads
                  ? 'bg-[#FFF5F2] text-[#162E35] border-[#E1674C]/40'
                  : 'bg-white text-[#516B73] border-[#162E35]/12'
              }`}
            >
              {showRoads ? (
                <Eye className="w-3.5 h-3.5 text-[#E1674C]" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              <span>{dict.map.roadsToggle}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                showLabels
                  ? 'bg-[#FFF5F2] text-[#162E35] border-[#E1674C]/40'
                  : 'bg-white text-[#516B73] border-[#162E35]/12'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[#E1674C]" />
              <span>{dict.map.labelsToggle}</span>
            </button>
          </div>
        </div>

        {/* Zone tabs + Category dropdown */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 pq-scroll">
            <button
              type="button"
              onClick={() => handleZoneSelect('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedZone === 'all'
                  ? 'bg-[#E1674C] text-white'
                  : 'bg-[#FAF8F2] text-[#162E35] hover:bg-[#FDE9E3]'
              }`}
            >
              {dict.map.allIsland} ({localizedPlaces.length})
            </button>
            {(Object.keys(ZONES) as IslandZone[]).map((zId) => {
              const zoneTr = dict.zones[zId];
              const count = localizedPlaces.filter((p) => p.zone === zId).length;
              return (
                <button
                  key={zId}
                  type="button"
                  onClick={() => handleZoneSelect(zId)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedZone === zId
                      ? 'bg-[#E1674C] text-white'
                      : 'bg-[#FAF8F2] text-[#162E35] hover:bg-[#FDE9E3]'
                  }`}
                >
                  {zoneTr.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="map-category-select" className="text-xs font-bold text-[#516B73]">
              {dict.map.cuisineLabel}
            </label>
            <select
              id="map-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as CulinaryCategory | 'all')}
              className="text-xs font-bold bg-[#FAF8F2] border border-[#162E35]/12 rounded-xl px-3 py-2 text-[#162E35] focus:outline-none focus:border-[#E1674C] cursor-pointer"
            >
              <option value="all">{dict.map.allCuisines}</option>
              {(Object.keys(CATEGORIES) as CulinaryCategory[]).map((catId) => (
                <option key={catId} value={catId}>
                  {dict.categories[catId].shortLabel}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Interactive Map + Active Place Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[#24A4D3]/25 bg-[#E6F6FC] min-h-[460px] sm:min-h-[580px] lg:min-h-[640px] flex flex-col">
            <div className="absolute top-3.5 right-3.5 z-20 flex flex-col gap-1 bg-white/95 p-1 rounded-xl border border-[#162E35]/10">
              <button
                type="button"
                onClick={() => handleZoomStep(0.75)}
                aria-label={dict.map.zoomInAria}
                className="w-9 h-9 rounded-lg hover:bg-[#F4FAF8] text-[#162E35] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleZoomStep(-0.75)}
                aria-label={dict.map.zoomOutAria}
                className="w-9 h-9 rounded-lg hover:bg-[#F4FAF8] text-[#162E35] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleZoneSelect('all')}
                aria-label={dict.map.resetViewAria}
                className="w-9 h-9 rounded-lg hover:bg-[#F4FAF8] text-[#24A4D3] flex items-center justify-center transition-colors cursor-pointer border-t border-[#162E35]/8"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute top-3.5 left-3.5 z-20 bg-white/95 px-3 py-1.5 rounded-xl border border-[#162E35]/10 text-xs text-[#162E35] pointer-events-none">
              <span className="font-extrabold">{dict.map.islandBadge}</span>
              <span className="text-[#516B73] mx-1.5">·</span>
              <span className="text-[#516B73] tabular-nums">{camera.zoom.toFixed(1)}x</span>
            </div>

            <svg
              ref={svgRef}
              viewBox={viewBox}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="img"
              aria-label={dict.map.svgAriaLabel}
              className={`w-full h-full flex-1 select-none touch-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <defs>
                <radialGradient id="pqOceanGrad" cx="50%" cy="46%" r="65%">
                  <stop offset="0%" stopColor="#EFF9FD" />
                  <stop offset="100%" stopColor="#D6EEF8" />
                </radialGradient>

                <linearGradient id="pqLandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF7" />
                  <stop offset="100%" stopColor="#F5F2E4" />
                </linearGradient>

                <clipPath id="pqIslandClip">
                  <path d={PHU_QUOC_ISLAND_PATH} />
                </clipPath>
              </defs>

              <rect
                x="-300"
                y="-300"
                width={OSM_MAP_VIEWBOX.width + 600}
                height={OSM_MAP_VIEWBOX.height + 600}
                fill="url(#pqOceanGrad)"
              />

              <path
                d={PHU_QUOC_ISLAND_PATH}
                fill="none"
                stroke="#92D7F0"
                strokeOpacity="0.32"
                strokeWidth="22"
                strokeLinejoin="round"
              />

              <path
                d={PHU_QUOC_ISLAND_PATH}
                fill="url(#pqLandGrad)"
                stroke="#42AE85"
                strokeWidth={2.2 / Math.sqrt(camera.zoom)}
                strokeLinejoin="round"
              />

              <g clipPath="url(#pqIslandClip)">
                <ellipse
                  cx={parkCenter.x}
                  cy={parkCenter.y}
                  rx="145"
                  ry="165"
                  fill="#98C44C"
                  fillOpacity="0.18"
                />
                <ellipse
                  cx={hamNinhHills.x}
                  cy={hamNinhHills.y}
                  rx="78"
                  ry="135"
                  fill="#98C44C"
                  fillOpacity="0.14"
                />

                {showRoads && (
                  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path
                      d={SECONDARY_ROADS_D}
                      stroke="#FFFFFF"
                      strokeWidth={2.6 / Math.pow(camera.zoom, 0.55)}
                      strokeOpacity="0.9"
                    />
                    <path
                      d={PRIMARY_ROADS_D}
                      stroke="#FFFFFF"
                      strokeWidth={4.2 / Math.pow(camera.zoom, 0.55)}
                      strokeOpacity="0.9"
                    />
                    <path
                      d={SECONDARY_ROADS_D}
                      stroke="#DFD3B6"
                      strokeWidth={1.1 / Math.pow(camera.zoom, 0.55)}
                    />
                    <path
                      d={PRIMARY_ROADS_D}
                      stroke="#F3C757"
                      strokeWidth={2 / Math.pow(camera.zoom, 0.55)}
                    />
                  </g>
                )}
              </g>

              <line
                x1={cableStart.x}
                y1={cableStart.y}
                x2={cableEnd.x}
                y2={cableEnd.y}
                stroke="#E1674C"
                strokeWidth={1.5 / Math.sqrt(camera.zoom)}
                strokeDasharray="4 4"
                strokeOpacity="0.65"
              />
              <polygon
                points={HON_THOM_POLY}
                fill="#FFFDF7"
                stroke="#42AE85"
                strokeWidth={1.7 / Math.sqrt(camera.zoom)}
              />

              {showLabels && (
                <g pointerEvents="none">
                  {ISLAND_GEO_LABELS.map((lbl) => {
                    const pt = projectLatLngToSvg(lbl.lat, lbl.lng);
                    const isCity = lbl.kind === 'city';
                    const isPark = lbl.kind === 'park';
                    const fontSize = (isCity ? 13 : 10.5) * markerScale;
                    const translatedGeo = dict.geoLabels[lbl.name] ?? lbl.name;
                    return (
                      <text
                        key={lbl.name}
                        x={pt.x}
                        y={pt.y}
                        textAnchor="middle"
                        fontSize={fontSize}
                        fontWeight={isCity ? 800 : 600}
                        fill={
                          isPark
                            ? '#3C7A33'
                            : isCity
                            ? '#162E35'
                            : lbl.kind === 'beach'
                            ? '#1A799C'
                            : '#516B73'
                        }
                        paintOrder="stroke"
                        stroke="#FFFFFF"
                        strokeWidth={3.2 * markerScale}
                        strokeLinejoin="round"
                      >
                        {translatedGeo}
                      </text>
                    );
                  })}
                </g>
              )}

              {/* Culinary Pins (stable DOM order so hover/focus never cancels clicks) */}
              <g>
                {projectedPlaces.map(({ place, x, y }) => {
                  const cat = CATEGORIES[place.category];
                  const catTr = dict.categories[place.category];
                  const isActive = activePlace.id === place.id;
                  const isHovered = hoveredId === place.id;
                  const r = (isActive ? 15.5 : isHovered ? 14 : 12) * markerScale;
                  const label = place.rank ? String(place.rank) : '★';

                  return (
                    <g
                      key={place.id}
                      data-pin="true"
                      transform={`translate(${x}, ${y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlace(place);
                      }}
                      onMouseEnter={() => setHoveredId(place.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      style={{ cursor: 'pointer', outline: 'none' }}
                      className="outline-none focus:outline-none"
                      role="button"
                      tabIndex={0}
                      aria-label={`${place.name} - ${catTr.shortLabel}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectPlace(place);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          r={r + 5.5 * markerScale}
                          fill={cat.color}
                          fillOpacity="0.24"
                        />
                      )}

                      <circle
                        r={r}
                        fill={cat.color}
                        stroke={isActive ? '#141718' : '#FFFFFF'}
                        strokeWidth={(isActive ? 2.6 : 2.2) * markerScale}
                      />

                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={(isActive ? 11 : 9.5) * markerScale}
                        fontWeight={800}
                        fill={cat.textOnColor}
                        pointerEvents="none"
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Floating Pin Labels Layer (non-interactive overlay) */}
              <g pointerEvents="none">
                {projectedPlaces
                  .filter(({ place }) => place.id === activePlace.id || place.id === hoveredId)
                  .map(({ place, x, y }) => {
                    const isActive = activePlace.id === place.id;
                    const r = (isActive ? 15.5 : 14) * markerScale;
                    return (
                      <g
                        key={`lbl-${place.id}`}
                        transform={`translate(${x}, ${y - r - 9 * markerScale})`}
                      >
                        <text
                          textAnchor="middle"
                          fontSize={11.5 * markerScale}
                          fontWeight={800}
                          fill="#162E35"
                          paintOrder="stroke"
                          stroke="#FFFFFF"
                          strokeWidth={4 * markerScale}
                          strokeLinejoin="round"
                        >
                          {place.shortName}
                        </text>
                      </g>
                    );
                  })}
              </g>

              <g transform="translate(78, 1020)" pointerEvents="none" opacity="0.72">
                <circle r="21" fill="#FFFFFF" fillOpacity="0.8" stroke="#24A4D3" strokeWidth="1.2" />
                <polygon points="0,-14 4,0 0,-2.5 -4,0" fill="#E1674C" />
                <polygon points="0,14 4,0 0,2.5 -4,0" fill="#24A4D3" />
                <text
                  y="-25"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#162E35"
                >
                  {dict.map.compassNorth}
                </text>
              </g>
            </svg>

            <div className="px-4 py-2 bg-white/95 border-t border-[#24A4D3]/20 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#516B73]">
              <span>{dict.map.osmSourceLabel}</span>
              <span className="font-semibold text-[#162E35]">
                {dict.map.dragHint}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={activePlace.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                data-testid="map-inspector-card"
                className="bg-white rounded-2xl border border-[#162E35]/10 p-4 sm:p-5"
              >
                <div className="flex items-start gap-4 mb-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(activePlace)}
                    className="shrink-0 cursor-pointer"
                  >
                    <SmartImage
                      src={activePlace.images[0]}
                      alt={activePlace.name}
                      accent={activeCat.color}
                      className="w-24 h-24 rounded-xl"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#516B73] mb-1">
                      <span
                        className="font-bold"
                        style={{
                          color:
                            activeCat.color === '#FFCC00' ? '#AD8900' : activeCat.color,
                        }}
                      >
                        {activePlace.rank ? `#${activePlace.rank} · ` : ''}
                        {activeCatTr.shortLabel}
                      </span>
                      {' · '}
                      {activePlace.zoneLabel}
                    </p>
                    <h2 className="text-lg font-extrabold text-[#162E35] leading-snug mb-1">
                      {activePlace.name}
                    </h2>
                    <p className="text-xs text-[#516B73] flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#E1674C] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{activePlace.address}</span>
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#516B73] leading-relaxed mb-3">
                  {activePlace.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#516B73] pb-3.5 border-b border-[#162E35]/8">
                  {activePlace.hours && (
                    <span className="inline-flex items-center gap-1 tabular-nums font-medium text-[#162E35]">
                      <Clock className="w-3.5 h-3.5 text-[#E1674C]" />
                      {activePlace.hours}
                    </span>
                  )}
                  <span className="font-semibold text-[#162E35]">
                    {dict.map.mustTryPrefix}
                    {activePlace.signatureDishes[0]}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(activePlace)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E1674C] hover:bg-[#cc553b] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{dict.map.readDetails}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="bg-white rounded-2xl border border-[#162E35]/10 flex-1 flex flex-col overflow-hidden min-h-[260px] max-h-[360px]">
              <div className="px-4 py-2.5 border-b border-[#162E35]/8 flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F2]">
                <span className="text-xs font-extrabold text-[#162E35]">
                  {dict.map.directoryTitle} ({filteredPlaces.length})
                </span>
                <span className="text-[11px] font-medium text-[#516B73]">
                  {dict.map.directoryHint}
                </span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-[#162E35]/8 pq-scroll">
                {filteredPlaces.map((place) => {
                  const cat = CATEGORIES[place.category];
                  const catTr = dict.categories[place.category];
                  const isAct = place.id === activePlace.id;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => handleSelectPlace(place)}
                      className={`w-full text-left px-4 py-2.5 flex items-center gap-3 transition-colors cursor-pointer ${
                        isAct ? 'bg-[#FFF5F2]' : 'hover:bg-[#FAF8F2]'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 tabular-nums"
                        style={{
                          backgroundColor: cat.color,
                          color: cat.textOnColor,
                        }}
                      >
                        {place.rank ?? '★'}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-bold text-[#162E35] truncate">
                          {place.shortName}
                        </p>
                        <p className="text-[11px] text-[#516B73] truncate">
                          {catTr.shortLabel} · {place.zoneLabel}
                        </p>
                      </div>
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isAct ? 'text-[#E1674C]' : 'text-[#516B73]/35'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
