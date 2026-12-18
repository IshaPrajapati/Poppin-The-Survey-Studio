import type { CSSProperties } from 'react';
import type { BoxStyle, ButtonStyle, CornerRadius, MarginBox, TextStyle } from '../types/survey';

export function cornerRadiusToCSS(radius: CornerRadius): string {
  return `${radius.tl}px ${radius.tr}px ${radius.br}px ${radius.bl}px`;
}

export function marginToCSS(margin: MarginBox): string {
  return `${margin.top}px ${margin.right}px ${margin.bottom}px ${margin.left}px`;
}

export function textStyleToCSS(style: TextStyle): CSSProperties {
  const effectiveWeight = style.bold ? Math.max(style.fontWeight, 700) : style.fontWeight;
  return {
    color: style.color,
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    fontWeight: effectiveWeight,
    fontStyle: style.italic ? 'italic' : 'normal',
    textDecoration: style.underline ? 'underline' : 'none',
    textAlign: style.align,
    margin: marginToCSS(style.margin),
    wordBreak: 'break-word',
    overflowWrap: 'anywhere',
  };
}

export function boxStyleToCSS(style: BoxStyle): CSSProperties {
  return {
    borderColor: style.borderColor,
    color: style.textColor,
    backgroundColor: style.backgroundColor,
    borderWidth: `${style.borderWidth}px`,
    borderStyle: 'solid',
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    fontWeight: style.fontWeight,
    fontStyle: style.italic ? 'italic' : 'normal',
    textAlign: style.align,
  };
}

export function buttonStyleToCSS(style: ButtonStyle): CSSProperties {
  return {
    width: style.fullWidth ? '100%' : `${style.width}px`,
    maxWidth: '100%',
    height: `${style.height}px`,
    borderColor: style.borderColor,
    color: style.textColor,
    backgroundColor: style.backgroundColor,
    borderWidth: `${style.borderWidth}px`,
    borderStyle: style.borderWidth > 0 ? 'solid' : 'none',
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    fontWeight: style.fontWeight,
    fontStyle: style.italic ? 'italic' : 'normal',
    borderRadius: cornerRadiusToCSS(style.radius),
    margin: marginToCSS(style.margin),
  };
}

export function hexToRgba(hex: string, opacityPercent: number): string {
  const alpha = Math.max(0, Math.min(100, opacityPercent)) / 100;
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean.charAt(0) + clean.charAt(0), 16);
    const g = parseInt(clean.charAt(1) + clean.charAt(1), 16);
    const b = parseInt(clean.charAt(2) + clean.charAt(2), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  if (clean.length === 8) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const baseAlpha = parseInt(clean.slice(6, 8), 16) / 255;
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${Number((baseAlpha * alpha).toFixed(3))})`;
    }
  }
  return hex;
}

export function setByPath(target: Record<string, unknown>, path: string, value: unknown): void {
  const parts = path.split('.');
  let current: Record<string, unknown> = target;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    if (!key) continue;
    const next = current[key];
    if (typeof next !== 'object' || next === null) {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }
  const leafKey = parts[parts.length - 1];
  if (leafKey) {
    current[leafKey] = value;
  }
}

export function getByPath<T = unknown>(target: unknown, path: string): T | undefined {
  const parts = path.split('.');
  let current: unknown = target;
  for (const part of parts) {
    if (typeof current !== 'object' || current === null) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }
  return current as T;
}
