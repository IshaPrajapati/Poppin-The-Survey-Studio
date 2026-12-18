import type { Styling } from '../../types/survey';

interface CrossButtonProps {
  config: Styling['cross'];
  onClose: () => void;
}

export function CrossButton({ config, onClose }: CrossButtonProps) {
  if (!config.enabled) return null;

  const size = Math.max(18, config.size);

  const renderGlyph = () => {
    if (config.style === 'custom' && config.customIcon) {
      return (
        <img
          src={config.customIcon}
          alt="Close survey"
          style={{ width: `${size * 0.65}px`, height: `${size * 0.65}px` }}
          className="object-contain"
        />
      );
    }

    const strokeWidth = config.style === 'thin' ? 1.4 : config.style === 'bold' ? 3 : 2;
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        style={{ width: `${size * 0.55}px`, height: `${size * 0.55}px` }}
        aria-hidden="true"
      >
        <path
          d="M6 6L18 18M18 6L6 18"
          stroke={config.crossColor}
          strokeWidth={strokeWidth}
          strokeLinecap={config.style === 'square' ? 'square' : 'round'}
        />
      </svg>
    );
  };

  const getContainerStyle = () => {
    const base = {
      width: `${size}px`,
      height: `${size}px`,
      marginTop: `${config.margin.top}px`,
      marginRight: `${config.margin.right}px`,
      marginBottom: `${config.margin.bottom}px`,
      marginLeft: `${config.margin.left}px`,
    };

    switch (config.style) {
      case 'classic':
      case 'thin':
      case 'bold':
        return {
          ...base,
          backgroundColor: 'transparent',
          border: 'none',
          borderRadius: '9999px',
        };
      case 'rounded':
        return {
          ...base,
          backgroundColor: config.fillColor,
          border: `1.5px solid ${config.strokeColor}`,
          borderRadius: '8px',
        };
      case 'circle-filled':
        return {
          ...base,
          backgroundColor: config.fillColor,
          border: `1px solid ${config.strokeColor}`,
          borderRadius: '9999px',
        };
      case 'square':
        return {
          ...base,
          backgroundColor: config.fillColor,
          border: `1.5px solid ${config.strokeColor}`,
          borderRadius: '3px',
        };
      case 'custom':
        return {
          ...base,
          backgroundColor: config.fillColor,
          border: `1px solid ${config.strokeColor}`,
          borderRadius: '9999px',
        };
    }
  };

  return (
    <button
      type="button"
      aria-label="Close survey"
      onClick={onClose}
      style={getContainerStyle()}
      className="flex shrink-0 cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95"
    >
      {renderGlyph()}
    </button>
  );
}
