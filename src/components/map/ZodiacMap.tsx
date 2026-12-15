import { useNavigate } from 'react-router-dom';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import type { ConstellationProfile, StarRecord } from '../../types/data';
import { pickOptionalBilingual, useLanguage } from '../../i18n/LanguageContext';
import { glossaryConstellationName } from '../../lib/glossary';
import { useCopy } from '../../i18n/ui';
import { MapControls } from './MapControls';
import {
  ECLIPTIC_RING_RADIUS,
  VIEWBOX_MIN,
  VIEWBOX_SIZE,
  projectRaDec,
  starOpacity,
  starRadius,
  type ProjectedPoint,
} from './projection';

interface ZodiacMapProps {
  constellations: ConstellationProfile[];
  stars: StarRecord[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

interface ViewTransform {
  x: number;
  y: number;
  k: number;
}

interface ClientPoint {
  x: number;
  y: number;
}

interface DragState {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  startView: ViewTransform;
  moved: boolean;
  pressedConstellationId: string | null;
  pressedStarHip: number | null;
}

interface PinchState {
  startDistance: number;
  startView: ViewTransform;
  groupCenter: { x: number; y: number };
}

interface TooltipState {
  star: StarRecord;
  x: number;
  y: number;
  constellation: ConstellationProfile | null;
}

interface ProjectedStar {
  star: StarRecord;
  point: ProjectedPoint;
  constellationIds: string[];
}

interface ConstellationGeometry {
  profile: ConstellationProfile;
  paths: string[];
  labelPoint: { x: number; y: number };
  leader: { x1: number; y1: number; x2: number; y2: number };
  unmatchedLines: number;
}

const LABEL_RADIUS = 378;

const MIN_ZOOM = 0.55;
const MAX_ZOOM = 6;
const DEFAULT_VIEW: ViewTransform = { x: 0, y: 0, k: 1 };
const MAP_CONTENT_RADIUS = 456;
const MAP_PAN_PADDING = 24;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function clampMapView(view: ViewTransform): ViewTransform {
  const viewWidth = VIEWBOX_SIZE / view.k;
  const viewHeight = VIEWBOX_SIZE / view.k;
  const extent = MAP_CONTENT_RADIUS + MAP_PAN_PADDING;
  const contentWidth = extent * 2;
  const contentHeight = extent * 2;

  const startX =
    viewWidth >= contentWidth
      ? -viewWidth / 2
      : clamp(
          (VIEWBOX_MIN - view.x) / view.k,
          -extent,
          extent - viewWidth,
        );
  const startY =
    viewHeight >= contentHeight
      ? -viewHeight / 2
      : clamp(
          (VIEWBOX_MIN - view.y) / view.k,
          -extent,
          extent - viewHeight,
        );

  return {
    x: VIEWBOX_MIN - startX * view.k,
    y: VIEWBOX_MIN - startY * view.k,
    k: view.k,
  };
}

function meanPoint(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) {
    return { x: 0, y: 0 };
  }
  return {
    x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
    y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
  };
}

export function ZodiacMap({
  constellations,
  stars,
  selectedId,
  onSelect,
}: ZodiacMapProps) {
  const navigate = useNavigate();
  const t = useCopy();
  const { language } = useLanguage();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const groupRef = useRef<SVGGElement | null>(null);
  const viewRef = useRef<ViewTransform>({ ...DEFAULT_VIEW });
  const pointersRef = useRef<Map<number, ClientPoint>>(new Map());
  const dragRef = useRef<DragState | null>(null);
  const pinchRef = useRef<PinchState | null>(null);
  const pinchGestureRef = useRef(false);
  const lastHoverStarHipRef = useRef<number | null>(null);
  const hoverClearTimerRef = useRef<number | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [unitsPerPixel, setUnitsPerPixel] = useState(1000 / 790);

  const constellationById = useMemo(
    () => new Map(constellations.map((profile) => [profile.id, profile])),
    [constellations],
  );

  const abbrToId = useMemo(
    () =>
      new Map(
        constellations.map((profile) => [profile.iau.abbreviation, profile.id]),
      ),
    [constellations],
  );

  const projectedStars = useMemo<ProjectedStar[]>(() => {
    return stars.map((star) => {
      const ids = new Set(star.constellationIds);
      if (ids.size === 0 && star.hygConstellation) {
        const id = abbrToId.get(star.hygConstellation);
        if (id) {
          ids.add(id);
        }
      }
      return {
        star,
        point: projectRaDec(star.raHours, star.decDeg),
        constellationIds: [...ids],
      };
    });
  }, [abbrToId, stars]);

  const projectedByHip = useMemo(
    () => new Map(projectedStars.map((item) => [item.star.hip, item.point])),
    [projectedStars],
  );

  const starByHip = useMemo(
    () => new Map(stars.map((star) => [star.hip, star])),
    [stars],
  );

  const geometries = useMemo<ConstellationGeometry[]>(() => {
    return constellations.map((profile) => {
      const paths: string[] = [];
      let unmatchedLines = 0;

      for (const line of profile.astronomy.stickFigure.lines) {
        const linePoints = line.map((hip) => projectedByHip.get(hip));
        if (linePoints.some((point) => !point)) {
          // Never bridge a missing star with an invented connection.
          unmatchedLines += 1;
          continue;
        }
        const points = linePoints as ProjectedPoint[];
        paths.push(
          points
            .map(
              (point, index) =>
                `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`,
            )
            .join(' '),
        );
      }

      const vertexPoints = profile.astronomy.stars
        .map((star) => projectedByHip.get(star.hip))
        .filter((point): point is ProjectedPoint => Boolean(point));
      const center = meanPoint(vertexPoints);
      const distance = Math.hypot(center.x, center.y) || 1;
      const unitX = center.x / distance;
      const unitY = center.y / distance;
      const labelPoint = {
        x: unitX * LABEL_RADIUS,
        y: unitY * LABEL_RADIUS,
      };
      const leader = {
        x1: unitX * (LABEL_RADIUS - 34),
        y1: unitY * (LABEL_RADIUS - 34),
        x2: unitX * (LABEL_RADIUS - 8),
        y2: unitY * (LABEL_RADIUS - 8),
      };

      return { profile, paths, labelPoint, leader, unmatchedLines };
    });
  }, [constellations, projectedByHip]);

  const unmatchedLineCount = geometries.reduce(
    (sum, geometry) => sum + geometry.unmatchedLines,
    0,
  );
  const activeId = hoveredId ?? selectedId;

  const applyTransform = useCallback(() => {
    const group = groupRef.current;
    if (!group) {
      return;
    }
    const view = viewRef.current;
    group.setAttribute(
      'transform',
      `translate(${view.x.toFixed(2)} ${view.y.toFixed(2)}) scale(${view.k.toFixed(4)})`,
    );
  }, []);

  useEffect(() => {
    applyTransform();
  }, [applyTransform]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const update = () => {
      const width = stage.getBoundingClientRect().width;
      if (width > 0) {
        setUnitsPerPixel(VIEWBOX_SIZE / width);
        viewRef.current = clampMapView(viewRef.current);
        applyTransform();
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [applyTransform]);

  const clientToSvg = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) {
      return { x: 0, y: 0 };
    }
    const point = svg.createSVGPoint();
    point.x = clientX;
    point.y = clientY;
    const matrix = svg.getScreenCTM();
    if (!matrix) {
      return { x: 0, y: 0 };
    }
    const transformed = point.matrixTransform(matrix.inverse());
    return { x: transformed.x, y: transformed.y };
  }, []);

  const zoomAt = useCallback(
    (local: { x: number; y: number }, factor: number) => {
      const view = viewRef.current;
      const nextK = clamp(view.k * factor, MIN_ZOOM, MAX_ZOOM);
      const groupX = (local.x - view.x) / view.k;
      const groupY = (local.y - view.y) / view.k;
      viewRef.current = clampMapView({
        x: local.x - groupX * nextK,
        y: local.y - groupY * nextK,
        k: nextK,
      });
      applyTransform();
      setHasInteracted(true);
    },
    [applyTransform],
  );

  const zoomBy = useCallback(
    (factor: number) => zoomAt({ x: 0, y: 0 }, factor),
    [zoomAt],
  );

  const resetView = useCallback(() => {
    viewRef.current = clampMapView({ ...DEFAULT_VIEW });
    applyTransform();
    setHasInteracted(true);
  }, [applyTransform]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();

      // macOS pinch arrives as ctrlKey+wheel. Ctrl+wheel is the explicit
      // mouse-wheel zoom gesture for the overall map; ordinary wheel input
      // pans, preserving the established two-finger trackpad behavior.
      const isPinch = event.ctrlKey;
      if (isPinch) {
        const local = clientToSvg(event.clientX, event.clientY);
        const factor = Math.exp(-event.deltaY * 0.0025);
        zoomAt(local, factor);
        return;
      }

      // Ordinary two-finger trackpad scrolling and plain wheel events pan the
      // overall map. deltaMode normalisation covers line/page wheel devices.
      const unit =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? 400
            : 1;
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      const dx = (event.deltaX * unit * VIEWBOX_SIZE) / rect.width;
      const dy = (event.deltaY * unit * VIEWBOX_SIZE) / rect.height;
      const view = viewRef.current;
      viewRef.current = clampMapView({
        x: view.x - dx,
        y: view.y - dy,
        k: view.k,
      });
      applyTransform();
      setHasInteracted(true);
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, [clientToSvg, zoomAt]);

  const cancelHoverClear = useCallback(() => {
    if (hoverClearTimerRef.current !== null) {
      window.clearTimeout(hoverClearTimerRef.current);
      hoverClearTimerRef.current = null;
    }
  }, []);

  const scheduleHoverClear = useCallback(() => {
    cancelHoverClear();
    hoverClearTimerRef.current = window.setTimeout(() => {
      setHoveredId(null);
      lastHoverStarHipRef.current = null;
      hoverClearTimerRef.current = null;
    }, 80);
  }, [cancelHoverClear]);

  useEffect(() => () => cancelHoverClear(), [cancelHoverClear]);

  const beginPinch = useCallback(() => {
    const points = [...pointersRef.current.values()];
    if (points.length < 2) {
      return;
    }
    const a = clientToSvg(points[0].x, points[0].y);
    const b = clientToSvg(points[1].x, points[1].y);
    const center = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const view = viewRef.current;
    pinchGestureRef.current = true;
    pinchRef.current = {
      startDistance: Math.max(Math.hypot(b.x - a.x, b.y - a.y), 0.001),
      startView: { ...view },
      groupCenter: {
        x: (center.x - view.x) / view.k,
        y: (center.y - view.y) / view.k,
      },
    };
    dragRef.current = null;
  }, [clientToSvg]);

  const handlePointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    // Pointer capture is required for reliable dragging outside the SVG, but
    // it also retargets the eventual click to the SVG. Record the actual
    // pressed target here so pointer-up can resolve the gesture itself.
    const target = event.target as Element | null;
    const pressedTarget =
      target?.closest?.('[data-constellation-id]') ?? null;
    const pressedConstellationId =
      pressedTarget?.getAttribute('data-constellation-id') ?? null;
    const starHipAttribute = pressedTarget?.getAttribute('data-star-hip');
    const pressedStarHip =
      starHipAttribute !== null && starHipAttribute !== undefined
        ? Number(starHipAttribute)
        : null;

    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    setHasInteracted(true);
    cancelHoverClear();
    setTooltip(null);
    lastHoverStarHipRef.current = null;
    setIsDragging(true);

    if (pointersRef.current.size === 1) {
      dragRef.current = {
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        startView: { ...viewRef.current },
        moved: false,
        pressedConstellationId,
        pressedStarHip,
      };
      pinchRef.current = null;
    } else if (pointersRef.current.size === 2) {
      beginPinch();
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (pointersRef.current.size === 0) {
      const target = event.target as Element | null;
      const constellationElement =
        target?.closest?.('[data-constellation-id]') ?? null;
      const nextId = constellationElement?.getAttribute('data-constellation-id') ?? null;

      if (nextId) {
        cancelHoverClear();
        setHoveredId((current) => (current === nextId ? current : nextId));
      } else {
        scheduleHoverClear();
      }

      const hipAttribute = constellationElement?.getAttribute('data-star-hip');
      if (hipAttribute) {
        const hip = Number(hipAttribute);
        if (lastHoverStarHipRef.current !== hip) {
          lastHoverStarHipRef.current = hip;
          const star = starByHip.get(hip);
          const stage = stageRef.current;
          if (star && stage) {
            const rect = stage.getBoundingClientRect();
            setTooltip({
              star,
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
              constellation: nextId ? constellationById.get(nextId) ?? null : null,
            });
          }
        }
      } else {
        lastHoverStarHipRef.current = null;
        setTooltip(null);
      }
      return;
    }

    pointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (pointersRef.current.size >= 2) {
      if (!pinchRef.current) {
        beginPinch();
      }
      const pinch = pinchRef.current;
      const points = [...pointersRef.current.values()];
      if (!pinch || points.length < 2) {
        return;
      }
      const a = clientToSvg(points[0].x, points[0].y);
      const b = clientToSvg(points[1].x, points[1].y);
      const center = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const distance = Math.max(Math.hypot(b.x - a.x, b.y - a.y), 0.001);
      const nextK = clamp(
        pinch.startView.k * (distance / pinch.startDistance),
        MIN_ZOOM,
        MAX_ZOOM,
      );
      viewRef.current = clampMapView({
        x: center.x - pinch.groupCenter.x * nextK,
        y: center.y - pinch.groupCenter.y * nextK,
        k: nextK,
      });
      applyTransform();
      return;
    }

    const drag = dragRef.current;
    if (!drag) {
      return;
    }
    const start = clientToSvg(drag.startClientX, drag.startClientY);
    const current = clientToSvg(event.clientX, event.clientY);
    const dx = current.x - start.x;
    const dy = current.y - start.y;
    if (
      Math.hypot(
        event.clientX - drag.startClientX,
        event.clientY - drag.startClientY,
      ) > 5
    ) {
      drag.moved = true;
    }
    viewRef.current = clampMapView({
      x: drag.startView.x + dx,
      y: drag.startView.y + dy,
      k: drag.startView.k,
    });
    applyTransform();
  };

  const endPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    const releasedPointer = event.pointerId;
    pointersRef.current.delete(releasedPointer);
    try {
      event.currentTarget.releasePointerCapture(releasedPointer);
    } catch {
      // Pointer capture may already have been released.
    }

    if (pointersRef.current.size < 2) {
      pinchRef.current = null;
    }

    if (pointersRef.current.size === 0) {
      const moved = drag?.moved ?? false;
      const wasPinch = pinchGestureRef.current;
      const pressedConstellationId = drag?.pressedConstellationId ?? null;
      const pressedStarHip = drag?.pressedStarHip ?? null;
      dragRef.current = null;
      pinchGestureRef.current = false;
      setIsDragging(false);

      // A click is a completed pointerup with no meaningful movement. This
      // check runs after capture is released, so it works even though the
      // browser retargets click events to the SVG.
      if (
        event.type === 'pointerup' &&
        !moved &&
        !wasPinch &&
        pressedConstellationId
      ) {
        if (pressedStarHip !== null) {
          const targetProfile = constellationById.get(pressedConstellationId);
          if (targetProfile) {
            navigate(targetProfile.route);
          }
        } else {
          onSelect(pressedConstellationId);
        }
      }
    } else if (pointersRef.current.size === 1) {
      const [pointerId, position] = [...pointersRef.current.entries()][0];
      dragRef.current = {
        pointerId,
        startClientX: position.x,
        startClientY: position.y,
        startView: { ...viewRef.current },
        moved: false,
        pressedConstellationId: null,
        pressedStarHip: null,
      };
    }
  };

  const constellationName = (profile: ConstellationProfile) =>
    glossaryConstellationName(
      profile.id,
      language,
      language === 'zh-Hans' ? profile.iau.nameZh : profile.iau.name,
    );

  return (
    <div
      ref={stageRef}
      className={`zodiac-map${isDragging ? ' is-dragging' : ''}`}
    >
      <svg
        ref={svgRef}
        className="zodiac-map__svg"
        viewBox={`${VIEWBOX_MIN} ${VIEWBOX_MIN} ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
        role="group"
        aria-label="Interactive zodiac star map / 互动黄道星图"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onPointerLeave={() => {
          if (pointersRef.current.size === 0) {
            cancelHoverClear();
            setHoveredId(null);
            setTooltip(null);
            lastHoverStarHipRef.current = null;
          }
        }}
      >
        <g ref={groupRef}>
          <g className="map-grid" aria-hidden="true">
            <circle
              className="map-grid__circle map-grid__circle--outer"
              cx="0"
              cy="0"
              r={MAP_CONTENT_RADIUS}
            />
            <circle
              className="map-grid__circle map-grid__circle--mid"
              cx="0"
              cy="0"
              r="150"
            />
            <circle
              className="map-grid__ecliptic"
              cx="0"
              cy="0"
              r={ECLIPTIC_RING_RADIUS}
            />
            {Array.from({ length: 12 }, (_, index) => {
              const angle = ((90 - index * 30) * Math.PI) / 180;
              const inner = ECLIPTIC_RING_RADIUS - 9;
              const outer = ECLIPTIC_RING_RADIUS + 9;
              return (
                <line
                  key={index}
                  className="map-grid__tick"
                  x1={inner * Math.cos(angle)}
                  y1={-inner * Math.sin(angle)}
                  x2={outer * Math.cos(angle)}
                  y2={-outer * Math.sin(angle)}
                />
              );
            })}
            <circle className="map-grid__pole" cx="0" cy="0" r="5" />
            <text className="map-grid__pole-label" x="0" y="22" textAnchor="middle">
              NEP
            </text>
          </g>

          <g className="map-constellation-lines">
            {geometries.map((geometry) => {
              const isActive = activeId === geometry.profile.id;
              const isDimmed = Boolean(activeId && !isActive);
              return (
                <g
                  key={geometry.profile.id}
                  className={`map-constellation${
                    isActive ? ' is-active' : ''
                  }${isDimmed ? ' is-dimmed' : ''}`}
                >
                  <path
                    className="map-constellation__line"
                    d={geometry.paths.join(' ')}
                    aria-label={`${constellationName(geometry.profile)} stick figure`}
                  />
                </g>
              );
            })}
          </g>

          <g className="map-stars">
            {projectedStars.map(({ star, point, constellationIds }) => {
              const isActive =
                Boolean(activeId) && constellationIds.includes(activeId as string);
              const isDimmed = Boolean(activeId && !isActive);
              return (
                <circle
                  key={star.hip}
                  className={`map-star${
                    star.isStickFigureVertex ? ' is-vertex' : ''
                  }${isActive ? ' is-active' : ''}${isDimmed ? ' is-dimmed' : ''}`}
                  cx={point.x}
                  cy={point.y}
                  r={starRadius(star.magnitude)}
                  fillOpacity={starOpacity(star.magnitude)}
                  aria-hidden="true"
                />
              );
            })}
          </g>

          <g className="map-hit-layer">
            {geometries.map((geometry) =>
              geometry.paths.length > 0 ? (
                <path
                  key={`hit-line-${geometry.profile.id}`}
                  className="map-hit-line"
                  d={geometry.paths.join(' ')}
                  data-constellation-id={geometry.profile.id}
                />
              ) : null,
            )}
            {projectedStars.map(({ star, point, constellationIds }) => {
              // A star may be shared by more than one record. Use the
              // star's HYG constellation as the primary association when the
              // archive exposes more than one; never select an arbitrary
              // array element. Ambiguous stars without a primary are left
              // non-clickable rather than routed to a guess.
              const uniqueIds = [...new Set(constellationIds)];
              const primaryId = star.hygConstellation
                ? abbrToId.get(star.hygConstellation)
                : undefined;
              const constellationId =
                uniqueIds.length === 1 ? uniqueIds[0] : primaryId ?? null;
              if (!constellationId) {
                return null;
              }
              return (
                <circle
                  key={`hit-star-${star.hip}`}
                  className="map-hit-star"
                  cx={point.x}
                  cy={point.y}
                  r={Math.max(
                    9 * unitsPerPixel,
                    starRadius(star.magnitude) + 4 * unitsPerPixel,
                  )}
                  data-constellation-id={constellationId}
                  data-star-hip={star.hip}
                />
              );
            })}
          </g>

          <g className="map-labels">
            {geometries.map((geometry) => {
              const isActive = activeId === geometry.profile.id;
              const isDimmed = Boolean(activeId && !isActive);
              const label = constellationName(geometry.profile).replace(/（.*?）/g, '');
              return (
                <g
                  key={geometry.profile.id}
                  className={`map-label-group${
                    isActive ? ' is-active' : ''
                  }${isDimmed ? ' is-dimmed' : ''}`}
                  tabIndex={0}
                  role="button"
                  data-constellation-id={geometry.profile.id}
                  aria-label={`${label}, ${geometry.profile.iau.englishName}`}
                  aria-pressed={selectedId === geometry.profile.id}
                  onFocus={() => setHoveredId(geometry.profile.id)}
                  onBlur={() => setHoveredId(null)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelect(geometry.profile.id);
                    }
                  }}
                >
                  <line
                    className="map-label__leader"
                    x1={geometry.leader.x1}
                    y1={geometry.leader.y1}
                    x2={geometry.leader.x2}
                    y2={geometry.leader.y2}
                  />
                  <text
                    className="map-label"
                    lang={language}
                    x={geometry.labelPoint.x}
                    y={geometry.labelPoint.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </g>
        </g>
      </svg>

      <MapControls
        onZoomIn={() => zoomBy(1.3)}
        onZoomOut={() => zoomBy(1 / 1.3)}
        onReset={resetView}
      />

      <div className={`map-hint${hasInteracted ? ' is-hidden' : ''}`}>
        {t('dragHint')}
      </div>

      <div className="map-legend">
        <span className="map-legend__item">
          <span className="map-legend__star" aria-hidden="true" />
          {t('legendStars')}
        </span>
        <span className="map-legend__item">
          <span className="map-legend__ecliptic" aria-hidden="true" />
          {t('legendEcliptic')}
        </span>
      </div>

      {unmatchedLineCount > 0 ? (
        <div className="map-warning" role="status">
          {unmatchedLineCount} {t('unmatchedLines')}
        </div>
      ) : null}

      {tooltip ? (
        <div
          className={`star-tooltip${tooltip.y < 96 ? ' is-below' : ''}`}
          style={{ left: tooltip.x, top: tooltip.y }}
          lang={language}
        >
          <strong>
            {pickOptionalBilingual(
              tooltip.star.name.en,
              tooltip.star.name['zh-Hans'],
              language,
            )}
          </strong>
          <span>
            {t('starHip')} {tooltip.star.hip} · {tooltip.star.magnitude.toFixed(2)}{' '}
            {t('starMagnitude')}
          </span>
          {tooltip.constellation ? (
            <span>{constellationName(tooltip.constellation)}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
