import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ConstellationProfile, StarRecord } from '../../types/data';
import { pickBilingual, pickOptionalBilingual, useLanguage } from '../../i18n/LanguageContext';
import { useDetailCopy } from '../../i18n/detail';
import {
  projectRaDec,
  starOpacity,
  starRadius,
  type ProjectedPoint,
} from '../map/projection';

interface ConstellationChartProps {
  profile: ConstellationProfile;
  stars: StarRecord[];
}

interface ChartStar {
  star: StarRecord;
  x: number;
  y: number;
  selected: boolean;
}

interface ChartView {
  x: number;
  y: number;
  size: number;
}

interface ChartDrag {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  startView: ChartView;
  width: number;
  height: number;
}

function chartViewBox(profile: ConstellationProfile) {
  const points = profile.astronomy.stars.map((star) =>
    projectRaDec(star.raHours, star.decDeg),
  );
  const minX = Math.min(...points.map((point) => point.x));
  const maxX = Math.max(...points.map((point) => point.x));
  const minY = Math.min(...points.map((point) => point.y));
  const maxY = Math.max(...points.map((point) => point.y));
  const span = Math.max(maxX - minX, maxY - minY, 12);
  const padding = Math.max(8, span * 0.22);
  const size = span + padding * 2;
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  return {
    x: centerX - size / 2,
    y: centerY - size / 2,
    size,
    fontSize: Math.max(1.5, size * 0.015),
  };
}

// Keep the view window inside the chart's computed content bounds. The chart
// viewBox acts as the viewport; when the whole chart fits, it stays centered.
function clampChartView(view: ChartView, content: ChartView): ChartView {
  const minimumSize = content.size / 8;
  const size = Math.min(content.size, Math.max(minimumSize, view.size));
  let x: number;
  let y: number;

  if (size >= content.size) {
    x = content.x + (content.size - size) / 2;
    y = content.y + (content.size - size) / 2;
  } else {
    const maxX = content.x + content.size - size;
    const maxY = content.y + content.size - size;
    x = Math.min(maxX, Math.max(content.x, view.x));
    y = Math.min(maxY, Math.max(content.y, view.y));
  }

  return x === view.x && y === view.y && size === view.size
    ? view
    : { x, y, size };
}

export function ConstellationChart({ profile, stars }: ConstellationChartProps) {
  const { language } = useLanguage();
  const t = useDetailCopy();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const viewRef = useRef<ChartView>({ x: 0, y: 0, size: 1 });
  const dragRef = useRef<ChartDrag | null>(null);
  const baseView = useMemo(() => chartViewBox(profile), [profile]);
  const [view, setView] = useState<ChartView>(baseView);
  const [stageWidth, setStageWidth] = useState(700);
  const [tooltip, setTooltip] = useState<{
    star: StarRecord;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    setView(baseView);
    viewRef.current = baseView;
  }, [baseView]);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const update = () => {
      const width = stage.getBoundingClientRect().width;
      if (width > 0) {
        setStageWidth(width);
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setView((current) => clampChartView(current, baseView));
  }, [baseView, stageWidth]);

  const chart = useMemo(() => {
    const view = baseView;
    const projected = new Map(
      stars.map((star) => [star.hip, projectRaDec(star.raHours, star.decDeg)]),
    );

    const selectedIds = new Set(profile.astronomy.stars.map((star) => star.hip));
    const selectedStars = stars.filter(
      (star) =>
        star.hygConstellation === profile.iau.abbreviation ||
        star.constellationIds.includes(profile.id),
    );
    const selectedHips = new Set(selectedStars.map((star) => star.hip));

    const allStars: ChartStar[] = stars
      .map((star) => {
        const point = projected.get(star.hip);
        if (!point) {
          return null;
        }
        return {
          star,
          x: point.x,
          y: point.y,
          selected: selectedHips.has(star.hip) || selectedIds.has(star.hip),
        };
      })
      .filter((item): item is ChartStar => Boolean(item));

    const paths: string[] = [];
    for (const line of profile.astronomy.stickFigure.lines) {
      const linePoints = line
        .map((hip) => projected.get(hip))
        .filter((point): point is ProjectedPoint => Boolean(point));
      if (linePoints.length === line.length) {
        paths.push(
          linePoints
            .map(
              (point, index) =>
                `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`,
            )
            .join(' '),
        );
      }
    }

    const labels = selectedStars
      .filter(
        (star) => star.nameSource === 'proper' || star.magnitude <= 3.5,
      )
      .sort((a, b) => a.magnitude - b.magnitude)
      .slice(0, 8);

    const starScale = Math.max(0.08, view.size / 300);
    return {
      view,
      allStars,
      selectedStars,
      paths,
      labels,
      selectedIds,
      starScale,
    };
  }, [baseView, profile, stars]);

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
    (point: { x: number; y: number }, factor: number) => {
      setView((current) => {
        const nextSize = Math.max(
          baseView.size / 8,
          Math.min(baseView.size, current.size / factor),
        );
        const scale = nextSize / current.size;
        return clampChartView(
          {
            x: point.x - (point.x - current.x) * scale,
            y: point.y - (point.y - current.y) * scale,
            size: nextSize,
          },
          baseView,
        );
      });
    },
    [baseView],
  );

  const zoomBy = (factor: number) => {
    const current = viewRef.current;
    zoomAt(
      {
        x: current.x + current.size / 2,
        y: current.y + current.size / 2,
      },
      factor,
    );
  };

  const resetView = () => {
    setView(baseView);
    viewRef.current = baseView;
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();

      // macOS trackpad pinch is exposed as ctrlKey+wheel. Spreading the
      // fingers produces a negative deltaY and therefore a smaller viewBox
      // (zoom in); closing the fingers does the reverse.
      if (event.ctrlKey) {
        const point = clientToSvg(event.clientX, event.clientY);
        const factor = Math.exp(-event.deltaY * 0.002);
        zoomAt(point, factor);
        return;
      }

      // Ordinary two-finger scrolling pans in both directions and never
      // changes zoom. deltaMode normalisation handles line/page devices.
      const svg = svgRef.current;
      if (!svg) {
        return;
      }
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      const unit =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? 400
            : 1;
      // The /map view translates its rendered group, while this chart pans
      // through the SVG viewBox. The coordinate conventions are opposite, so
      // add the wheel delta here to make the chart follow the fingers.
      setView((current) =>
        clampChartView(
          {
            x: current.x + (event.deltaX * unit * current.size) / rect.width,
            y: current.y + (event.deltaY * unit * current.size) / rect.height,
            size: current.size,
          },
          baseView,
        ),
      );
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, [baseView, clientToSvg, zoomAt]);

  const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startView: { ...viewRef.current },
      width: Math.max(rect.width, 1),
      height: Math.max(rect.height, 1),
    };
    setTooltip(null);
  };

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    const dx = ((event.clientX - drag.startClientX) * drag.startView.size) / drag.width;
    const dy = ((event.clientY - drag.startClientY) * drag.startView.size) / drag.height;
    setView(
      clampChartView(
        {
          x: drag.startView.x - dx,
          y: drag.startView.y - dy,
          size: drag.startView.size,
        },
        baseView,
      ),
    );
  };

  const handlePointerUp = (event: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) {
      return;
    }
    dragRef.current = null;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Capture may already be released.
    }
  };

  const handleEnter = (
    event: React.PointerEvent<SVGCircleElement>,
    star: StarRecord,
  ) => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    setTooltip({
      star,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const labelFontSize = Math.max(
    0.22,
    (9 * chart.view.size) / Math.max(stageWidth, 1),
  );

  const formatDistance = (star: StarRecord) => {
    if (star.distancePc === null || star.distanceStatus !== 'reported') {
      return t('distanceUnknown');
    }
    return `${star.distancePc.toFixed(1)} pc`;
  };

  return (
    <figure className="constellation-chart">
      <div className="constellation-chart__stage" ref={stageRef}>
        <svg
          ref={svgRef}
          className="constellation-chart__svg"
          viewBox={`${view.x} ${view.y} ${view.size} ${view.size}`}
          role="img"
          aria-label={`${t('chartAlt')} ${profile.iau.name}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <g className="constellation-chart__background">
            {chart.allStars
              .filter((item) => !item.selected)
              .map((item) => (
                <circle
                  key={`bg-${item.star.hip}`}
                  cx={item.x}
                  cy={item.y}
                  r={Math.max(0.18, starRadius(item.star.magnitude) * chart.starScale * 1.2)}
                  fillOpacity={starOpacity(item.star.magnitude) * 0.5}
                />
              ))}
          </g>

          <g className="constellation-chart__lines">
            {chart.paths.map((path, index) => (
              <path key={index} d={path} />
            ))}
          </g>

          <g className="constellation-chart__stars">
            {chart.selectedStars.map((star) => {
              const point = projectRaDec(star.raHours, star.decDeg);
              return (
                <circle
                  key={star.hip}
                  cx={point.x}
                  cy={point.y}
                  r={Math.max(0.35, starRadius(star.magnitude) * chart.starScale * 1.8)}
                  fillOpacity={starOpacity(star.magnitude)}
                  className={chart.selectedIds.has(star.hip) ? 'is-vertex' : ''}
                  onPointerEnter={(event) => handleEnter(event, star)}
                  onPointerLeave={() => setTooltip(null)}
                />
              );
            })}
          </g>

          <g className="constellation-chart__labels">
            {chart.labels.map((star) => {
              const point = projectRaDec(star.raHours, star.decDeg);
              return (
                <text
                  key={`label-${star.hip}`}
                  x={point.x}
                  y={point.y}
                  dx={labelFontSize * 0.55}
                  dy={-labelFontSize * 0.35}
                  fontSize={labelFontSize}
                  strokeWidth={labelFontSize * 0.18}
                  lang={language}
                >
                  {pickOptionalBilingual(star.name.en, star.name['zh-Hans'], language)}
                </text>
              );
            })}
          </g>

          <g className="constellation-chart__constellation-label">
            <text
              x={chart.view.x + chart.view.size * 0.04}
              y={chart.view.y + chart.view.size * 0.06}
              fontSize={chart.view.size * 0.032}
              strokeWidth={chart.view.size * 0.006}
              lang={language}
            >
              {pickBilingual(profile.iau.nameZh ? { en: profile.iau.name, 'zh-Hans': profile.iau.nameZh } : { en: profile.iau.name, 'zh-Hans': null }, language)}
            </text>
          </g>
        </svg>

        <div
          className="constellation-chart__controls"
          role="group"
          aria-label={t('chartControls')}
        >
          <button
            type="button"
            aria-label={t('chartZoomIn')}
            title={t('chartZoomIn')}
            onClick={() => zoomBy(1.35)}
          >
            +
          </button>
          <button
            type="button"
            aria-label={t('chartZoomOut')}
            title={t('chartZoomOut')}
            onClick={() => zoomBy(1 / 1.35)}
          >
            −
          </button>
          <button
            type="button"
            aria-label={t('chartReset')}
            title={t('chartReset')}
            onClick={resetView}
          >
            ↺
          </button>
        </div>

        {tooltip ? (
          <div
            className={`constellation-chart__tooltip${
              tooltip.y < 100 ? ' is-below' : ''
            }`}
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
              HIP {tooltip.star.hip} · {tooltip.star.magnitude.toFixed(2)}{' '}
              {t('magnitude')}
            </span>
            <span>
              {tooltip.star.spectralType ?? '—'} · {formatDistance(tooltip.star)}
            </span>
          </div>
        ) : null}
      </div>

    </figure>
  );
}
