import { useCopy } from '../../i18n/ui';

interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export function MapControls({ onZoomIn, onZoomOut, onReset }: MapControlsProps) {
  const t = useCopy();

  return (
    <div
      className="map-controls"
      role="group"
      aria-label="Map view controls / 星图视图控制"
    >
      <button
        type="button"
        className="map-controls__button"
        aria-label={t('zoomIn')}
        title={t('zoomIn')}
        onClick={onZoomIn}
      >
        +
      </button>
      <button
        type="button"
        className="map-controls__button"
        aria-label={t('zoomOut')}
        title={t('zoomOut')}
        onClick={onZoomOut}
      >
        −
      </button>
      <button
        type="button"
        className="map-controls__button map-controls__button--reset"
        aria-label={t('resetView')}
        title={t('resetView')}
        onClick={onReset}
      >
        ↺
      </button>
    </div>
  );
}
