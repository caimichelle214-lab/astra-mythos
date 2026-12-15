import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import type {
  BilingualText,
  Character,
  Relation,
} from '../../types/data';
import { pickBilingual, useLanguage } from '../../i18n/LanguageContext';
import { useMythologyCopy } from '../../i18n/mythology';
import { glossaryCharacterName } from '../../lib/glossary';
import { characterTypeLabel } from '../../i18n/detail';
import {
  RELATION_CATEGORIES,
  characterTypeColor,
  relationCategory,
  relationCategoryColor,
  relationCategoryLabel,
  relationTypeLabel,
} from '../../lib/mythology';
import {
  layoutNetwork,
  type LayoutNode,
} from '../../lib/graphLayout';

interface RelationshipGraphProps {
  characters: Character[];
  relations: Relation[];
  relationshipTypes: Record<string, BilingualText>;
  constellationOrder: string[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

interface ViewState {
  x: number;
  y: number;
  k: number;
}

type PointerState =
  | {
      mode: 'pan';
      pointerId: number;
      startClientX: number;
      startClientY: number;
      startSvg: { x: number; y: number };
      startView: ViewState;
    }
  | {
      mode: 'node';
      pointerId: number;
      nodeId: string;
      offsetX: number;
      offsetY: number;
    };

interface ContentBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

const INITIAL_VIEW: ViewState = { x: 0, y: 0, k: 1.08 };
const MIN_ZOOM = 0.45;
const MAX_ZOOM = 3.5;
const GRAPH_PAN_PADDING = 32;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function clampGraphView(
  view: ViewState,
  bounds: ContentBounds | null,
  viewportWidth: number,
  viewportHeight: number,
): ViewState {
  if (!bounds) {
    return view;
  }

  const viewWidth = viewportWidth / view.k;
  const viewHeight = viewportHeight / view.k;
  const contentWidth = bounds.maxX - bounds.minX;
  const contentHeight = bounds.maxY - bounds.minY;

  const startX =
    viewWidth >= contentWidth
      ? (bounds.minX + bounds.maxX) / 2 - viewWidth / 2
      : clamp(
          (0 - view.x) / view.k,
          bounds.minX - GRAPH_PAN_PADDING,
          bounds.maxX + GRAPH_PAN_PADDING - viewWidth,
        );
  const startY =
    viewHeight >= contentHeight
      ? (bounds.minY + bounds.maxY) / 2 - viewHeight / 2
      : clamp(
          (0 - view.y) / view.k,
          bounds.minY - GRAPH_PAN_PADDING,
          bounds.maxY + GRAPH_PAN_PADDING - viewHeight,
        );

  const x = -startX * view.k;
  const y = -startY * view.k;
  return x === view.x && y === view.y
    ? view
    : { x, y, k: view.k };
}

function edgeGeometry(
  from: LayoutNode,
  to: LayoutNode,
): { x1: number; y1: number; x2: number; y2: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.max(Math.hypot(dx, dy), 1);
  const ux = dx / length;
  const uy = dy / length;
  return {
    x1: from.x + ux * (from.radius + 2),
    y1: from.y + uy * (from.radius + 2),
    x2: to.x - ux * (to.radius + 3),
    y2: to.y - uy * (to.radius + 3),
  };
}

export function RelationshipGraph({
  characters,
  relations,
  relationshipTypes,
  constellationOrder,
  selectedId,
  onSelect,
}: RelationshipGraphProps) {
  const { language } = useLanguage();
  const t = useMythologyCopy();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const contentRef = useRef<SVGGElement | null>(null);
  const contentBoundsRef = useRef<ContentBounds | null>(null);
  const viewRef = useRef<ViewState>(INITIAL_VIEW);
  const pointerRef = useRef<PointerState | null>(null);
  const [stageWidth, setStageWidth] = useState(800);
  const [view, setView] = useState<ViewState>(INITIAL_VIEW);
  const [contentBounds, setContentBounds] = useState<ContentBounds | null>(null);
  const [nodes, setNodes] = useState<LayoutNode[]>([]);
  const [edgeTooltip, setEdgeTooltip] = useState<{
    relation: Relation;
    x: number;
    y: number;
  } | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const layout = useMemo(
    () => layoutNetwork(characters, relations, constellationOrder),
    [characters, constellationOrder, relations],
  );

  useEffect(() => {
    setNodes(layout.nodes);
    viewRef.current = INITIAL_VIEW;
    setView(INITIAL_VIEW);
  }, [layout]);

  useLayoutEffect(() => {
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

  const clientToGraph = useCallback(
    (clientX: number, clientY: number) => {
      const point = clientToSvg(clientX, clientY);
      const current = viewRef.current;
      return {
        x: (point.x - current.x) / current.k,
        y: (point.y - current.y) / current.k,
      };
    },
    [clientToSvg],
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      // Ordinary two-finger scrolling is intentionally left to the browser
      // so the webpage scrolls naturally over the graph. Only a trackpad
      // pinch (exposed as ctrlKey+wheel) is handled by the graph.
      if (!event.ctrlKey) {
        return;
      }

      event.preventDefault();

      // Spreading the fingers produces a negative deltaY and therefore a
      // larger scale (zoom in); closing the fingers does the reverse.
      const point = clientToSvg(event.clientX, event.clientY);
      const factor = Math.exp(-event.deltaY * 0.002);
      setView((current) => {
        const nextK = clamp(current.k * factor, MIN_ZOOM, MAX_ZOOM);
        const graphX = (point.x - current.x) / current.k;
        const graphY = (point.y - current.y) / current.k;
        return clampGraphView(
          {
            x: point.x - graphX * nextK,
            y: point.y - graphY * nextK,
            k: nextK,
          },
          contentBoundsRef.current,
          layout.width,
          layout.height,
        );
      });
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, [clientToSvg, layout.height, layout.width]);

  const handlePointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    const target = event.target as Element | null;
    const nodeElement = target?.closest?.('[data-character-node]') ?? null;
    const nodeId = nodeElement?.getAttribute('data-character-node') ?? null;
    event.currentTarget.setPointerCapture(event.pointerId);

    if (nodeId) {
      const node = nodes.find((item) => item.id === nodeId);
      if (!node) {
        return;
      }
      const point = clientToGraph(event.clientX, event.clientY);
      pointerRef.current = {
        mode: 'node',
        pointerId: event.pointerId,
        nodeId,
        offsetX: point.x - node.x,
        offsetY: point.y - node.y,
      };
      onSelect(nodeId);
      return;
    }

    // Background presses always pan the whole graph. Prevent the browser from
    // starting a native drag/selection before pointer capture takes over.
    event.preventDefault();
    pointerRef.current = {
      mode: 'pan',
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startSvg: clientToSvg(event.clientX, event.clientY),
      startView: { ...viewRef.current },
    };
    setEdgeTooltip(null);
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.pointerId !== event.pointerId) {
      return;
    }
    if (pointer.mode === 'node') {
      const point = clientToGraph(event.clientX, event.clientY);
      setNodes((current) =>
        current.map((node) =>
          node.id === pointer.nodeId
            ? {
                ...node,
                x: clamp(point.x - pointer.offsetX, 30, layout.width - 30),
                y: clamp(point.y - pointer.offsetY, 30, layout.height - 30),
              }
            : node,
        ),
      );
      return;
    }

    const current = clientToSvg(event.clientX, event.clientY);
    setView(
      clampGraphView(
        {
          x: pointer.startView.x + (current.x - pointer.startSvg.x),
          y: pointer.startView.y + (current.y - pointer.startSvg.y),
          k: pointer.startView.k,
        },
        contentBounds,
        layout.width,
        layout.height,
      ),
    );
  };

  const endPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Capture may already be released.
    }
    pointerRef.current = null;
  };

  const zoomBy = (factor: number) => {
    const center = { x: layout.width / 2, y: layout.height / 2 };
    setView((current) => {
      const nextK = clamp(current.k * factor, MIN_ZOOM, MAX_ZOOM);
      const graphX = (center.x - current.x) / current.k;
      const graphY = (center.y - current.y) / current.k;
      return clampGraphView(
        {
          x: center.x - graphX * nextK,
          y: center.y - graphY * nextK,
          k: nextK,
        },
        contentBounds,
        layout.width,
        layout.height,
      );
    });
  };

  const resetView = () => {
    setView(clampGraphView(INITIAL_VIEW, contentBounds, layout.width, layout.height));
  };

  const nodesById = useMemo(
    () => new Map(nodes.map((node) => [node.id, node])),
    [nodes],
  );

  const selectedRelations = useMemo(() => {
    if (!selectedId) {
      return [];
    }
    return relations.filter(
      (relation) => relation.from === selectedId || relation.to === selectedId,
    );
  }, [relations, selectedId]);

  const connectedIds = useMemo(() => {
    const set = new Set<string>();
    if (selectedId) {
      set.add(selectedId);
      for (const relation of selectedRelations) {
        set.add(relation.from);
        set.add(relation.to);
      }
    }
    return set;
  }, [selectedId, selectedRelations]);

  const visibleCategories = useMemo(() => {
    const present = new Set(relations.map((relation) => relationCategory(relation.type)));
    return RELATION_CATEGORIES.filter((category) => present.has(category.id));
  }, [relations]);

  const compactLabels = stageWidth < 640;
  const compactLabelIds = useMemo(
    () =>
      new Set(
        [...nodes]
          .sort((a, b) => b.degree - a.degree || a.id.localeCompare(b.id))
          .slice(0, 6)
          .map((node) => node.id),
      ),
    [nodes],
  );

  const labelFont = Math.max(
    6,
    (10 * layout.width) / Math.max(stageWidth, 1),
  );
  const labelStroke = Math.max(1.5, labelFont * 0.2);

  useEffect(() => {
    contentBoundsRef.current = contentBounds;
  }, [contentBounds]);

  // Measure the un-padded bounds of every node, edge and label so the
  // fitted/centered decision uses real content. All labels remain rendered
  // (hidden ones at zero opacity), so label visibility cannot change the
  // bounds mid-gesture. The small pan cushion is applied only when an axis
  // actually overflows the viewport.
  useLayoutEffect(() => {
    const group = contentRef.current;
    if (!group) {
      return;
    }
    const box = group.getBBox();
    if (
      !Number.isFinite(box.x) ||
      !Number.isFinite(box.y) ||
      !Number.isFinite(box.width) ||
      !Number.isFinite(box.height) ||
      box.width === 0 ||
      box.height === 0
    ) {
      return;
    }
    const next: ContentBounds = {
      minX: box.x,
      minY: box.y,
      maxX: box.x + box.width,
      maxY: box.y + box.height,
    };
    setContentBounds((current) =>
      current &&
      current.minX === next.minX &&
      current.minY === next.minY &&
      current.maxX === next.maxX &&
      current.maxY === next.maxY
        ? current
        : next,
    );
  }, [language, layout.width, nodes, relations, stageWidth]);

  useEffect(() => {
    if (!contentBounds) {
      return;
    }
    setView((current) =>
      clampGraphView(current, contentBounds, layout.width, layout.height),
    );
  }, [contentBounds, layout.height, layout.width]);

  return (
    <div className="relationship-graph" ref={stageRef}>
      <div className="relationship-graph__topline">
        <p className="eyebrow">{t('graphTitle')}</p>
      </div>

      <div className="relationship-graph__stage" ref={surfaceRef}>
        <svg
          ref={svgRef}
          className="relationship-graph__svg"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          role="group"
          aria-label={t('networkAria')}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
        >
          <defs>
            {RELATION_CATEGORIES.map((category) => (
              <marker
                key={category.id}
                id={`graph-arrow-${category.id}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill={category.color} />
              </marker>
            ))}
          </defs>

          <rect
            className="graph-pan-surface"
            x={0}
            y={0}
            width={layout.width}
            height={layout.height}
            fill="transparent"
            pointerEvents="all"
            aria-hidden="true"
          />

          <g
            ref={contentRef}
            transform={`translate(${view.x} ${view.y}) scale(${view.k})`}
          >
            <g className="graph-edges">
              {relations.map((relation) => {
                const from = nodesById.get(relation.from);
                const to = nodesById.get(relation.to);
                if (!from || !to) {
                  return null;
                }
                const isActive =
                  !selectedId ||
                  relation.from === selectedId ||
                  relation.to === selectedId;
                const geometry = edgeGeometry(from, to);
                const category = relationCategory(relation.type);
                const color = relationCategoryColor(relation.type);
                return (
                  <g
                    key={relation.id}
                    className={`graph-edge-group${isActive ? '' : ' is-dimmed'}`}
                  >
                    <title>
                      {pickBilingual(relation.label, language)}
                    </title>
                    <line
                      className="graph-edge"
                      x1={geometry.x1}
                      y1={geometry.y1}
                      x2={geometry.x2}
                      y2={geometry.y2}
                      stroke={color}
                      markerEnd={
                        relation.directed
                          ? `url(#graph-arrow-${category})`
                          : undefined
                      }
                    />
                    <line
                      className="graph-edge-hit"
                      x1={geometry.x1}
                      y1={geometry.y1}
                      x2={geometry.x2}
                      y2={geometry.y2}
                      onPointerEnter={(event) => {
                        const surface = surfaceRef.current;
                        if (!surface) {
                          return;
                        }
                        const rect = surface.getBoundingClientRect();
                        setEdgeTooltip({
                          relation,
                          x: event.clientX - rect.left,
                          y: event.clientY - rect.top,
                        });
                      }}
                      onPointerLeave={() => setEdgeTooltip(null)}
                    />
                  </g>
                );
              })}
            </g>

            <g className="graph-nodes">
              {nodes.map((node) => {
                const isSelected = selectedId === node.id;
                const isConnected = connectedIds.has(node.id);
                const isDimmed = Boolean(selectedId) && !isConnected;
                const name = glossaryCharacterName(
                  node.id,
                  language,
                  pickBilingual(node.character.names, language),
                );
                const anchor = node.x > layout.width * 0.72 ? 'end' : 'start';
                const labelX =
                  anchor === 'end' ? -node.radius - 5 : node.radius + 5;
                const showLabel =
                  !compactLabels ||
                  isSelected ||
                  isConnected ||
                  compactLabelIds.has(node.id) ||
                  hoveredNodeId === node.id;
                return (
                  <g
                    key={node.id}
                    className={`graph-node${isSelected ? ' is-selected' : ''}${
                      isDimmed ? ' is-dimmed' : ''
                    }${isConnected && selectedId !== node.id ? ' is-connected' : ''}`}
                    data-character-node={node.id}
                    transform={`translate(${node.x} ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${name}, ${characterTypeLabel(
                      node.character.type,
                      language,
                    )}, ${node.degree} ${t('relationships')}`}
                    aria-pressed={isSelected}
                    onPointerEnter={() => setHoveredNodeId(node.id)}
                    onPointerLeave={() => setHoveredNodeId(null)}
                    onFocus={() => setHoveredNodeId(node.id)}
                    onBlur={() => setHoveredNodeId(null)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSelect(node.id);
                      }
                    }}
                  >
                    <title>
                      {name} · {node.degree} {t('relationships')}
                    </title>
                    <circle
                      className="graph-node__circle"
                      r={node.radius}
                      fill={characterTypeColor(node.character.type)}
                    />
                    <text
                      className="graph-node__label"
                      x={labelX}
                      y={labelFont * 0.35}
                      textAnchor={anchor}
                      fontSize={labelFont}
                      strokeWidth={labelStroke}
                      lang={language}
                      opacity={showLabel ? 1 : 0}
                      aria-hidden={showLabel ? undefined : true}
                    >
                      {name}
                    </text>
                  </g>
                );
              })}
            </g>
          </g>
        </svg>

        <div className="graph-controls" role="group" aria-label={t('graphTitle')}>
          <button
            type="button"
            className="graph-controls__button"
            aria-label={t('zoomIn')}
            title={t('zoomIn')}
            onClick={() => zoomBy(1.3)}
          >
            +
          </button>
          <button
            type="button"
            className="graph-controls__button"
            aria-label={t('zoomOut')}
            title={t('zoomOut')}
            onClick={() => zoomBy(1 / 1.3)}
          >
            −
          </button>
          <button
            type="button"
            className="graph-controls__button"
            aria-label={t('resetView')}
            title={t('resetView')}
            onClick={resetView}
          >
            ⌂
          </button>
        </div>

        {edgeTooltip ? (
          <div
            className="graph-edge-tooltip"
            style={{ left: edgeTooltip.x, top: edgeTooltip.y }}
            lang={language}
          >
            <strong>{pickBilingual(edgeTooltip.relation.label, language)}</strong>
            <span>
              {relationTypeLabel(
                edgeTooltip.relation.type,
                relationshipTypes,
                language,
              )}{' '}
              ·{' '}
              {relationCategoryLabel(
                relationCategory(edgeTooltip.relation.type),
                language,
              )}
            </span>
          </div>
        ) : null}
      </div>

      <div className="graph-legend" aria-label={t('graphLegend')}>
        <span className="graph-legend__title">{t('graphLegend')}</span>
        {visibleCategories.map((category) => (
          <span className="graph-legend__item" key={category.id}>
            <span
              className="myth-category-dot"
              style={{ backgroundColor: category.color }}
              aria-hidden="true"
            />
            {relationCategoryLabel(category.id, language)}
          </span>
        ))}
      </div>

      <p className="graph-help">
        {t('graphDescription')} {t('graphInstructions')}
        {compactLabels ? ` ${t('graphCompactHint')}` : ''}
      </p>
    </div>
  );
}
