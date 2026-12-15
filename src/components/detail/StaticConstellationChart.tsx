import type { StaticStarChart } from '../../data/staticStarCharts';

export function StaticConstellationChart({ chart }: { chart: StaticStarChart }) {
  return (
    <figure className="detail-static-chart">
      <img
        className="detail-static-chart__image"
        src={chart.path}
        alt={chart.alt}
        width={chart.width}
        height={chart.height}
        decoding="async"
      />
    </figure>
  );
}
