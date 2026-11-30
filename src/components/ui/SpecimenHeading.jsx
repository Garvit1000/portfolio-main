import { useCallback, useEffect, useRef, useState } from 'react';
import './SpecimenHeading.css';

// The paths and on/off-curve points come from Allo by Josh Puckett (OFL-1.1).
let outlines;
const paths = new WeakMap();

function drawGlyph(context, glyph, x, baseline, scale, stroke, accent) {
  const [path, points] = glyph;
  context.save();
  context.translate(x, baseline);
  context.scale(scale, -scale);

  context.lineWidth = 0.9 / scale;
  context.strokeStyle = stroke;
  if (!paths.has(glyph)) paths.set(glyph, new Path2D(path));
  context.stroke(paths.get(glyph));

  context.beginPath();
  let contourStart = 0;
  for (let index = 0; index < points.length; index++) {
    const [px, py, flags] = points[index];
    const next = points[flags & 2 ? contourStart : index + 1];
    if (next && (flags & 1) !== (next[2] & 1)) {
      context.moveTo(px, py);
      context.lineTo(next[0], next[1]);
    }
    if (flags & 2) contourStart = index + 1;
  }
  context.globalAlpha = 0.65;
  context.lineWidth = 0.65 / scale;
  context.strokeStyle = accent;
  context.stroke();
  context.globalAlpha = 1;

  const radius = 1.3 / scale;
  context.fillStyle = accent;
  for (const [px, py, flags] of points) {
    if (flags & 1) {
      context.strokeRect(px - radius, py - radius, 2 * radius, 2 * radius);
    } else {
      context.beginPath();
      context.arc(px, py, radius, 0, 2 * Math.PI);
      context.fill();
    }
  }
  context.restore();
}

function drawOutline(canvas, text, font) {
  const context = canvas.getContext('2d');
  if (!context || typeof Path2D !== 'function') return false;

  const bounds = canvas.getBoundingClientRect();
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height || !bounds.width || !bounds.height) return false;

  const density = Math.min(window.devicePixelRatio || 1, 2);
  const scaleX = bounds.width / width;
  const scaleY = bounds.height / height;
  canvas.width = Math.ceil(width * density);
  canvas.height = Math.ceil(height * density);
  context.setTransform(density, 0, 0, density, 0, 0);

  const style = getComputedStyle(text);
  const ink = style.getPropertyValue('--specimen-ink').trim();
  const accent = style.getPropertyValue('--specimen-point').trim();
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let drawn = false;

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement.closest('.sr-only, [aria-hidden="true"]:not([data-specimen-include])')) continue;
    const size = parseFloat(getComputedStyle(node.parentElement).fontSize);
    const scale = size / font.unitsPerEm;
    const glyphs = font.variants[size >= 32 ? 32 : size >= 24 ? 28 : 17];
    let offset = 0;
    for (const char of node.data) {
      const start = offset;
      offset += char.length;
      if (!char.trim()) continue;
      const glyph = glyphs[char];
      if (!glyph) return false;

      range.setStart(node, start);
      range.setEnd(node, offset);
      const box = range.getBoundingClientRect();
      if (!box.width || !box.height) continue;

      const x = (box.left - bounds.left) / scaleX;
      const top = (box.top - bounds.top) / scaleY;
      const baseline = top + (box.height / scaleY + (font.ascender + font.descender) * scale) / 2;
      drawGlyph(context, glyph, x, baseline, scale, ink, accent);
      drawn = true;
    }
  }
  return drawn;
}

export function SpecimenHeading({ as: Tag = 'h2', className = '', children, ...props }) {
  const heading = useRef(null);
  const text = useRef(null);
  const canvas = useRef(null);
  const touch = useRef(null);
  const [mode, setMode] = useState(null);
  const active = mode !== null;

  const close = useCallback(() => {
    const element = heading.current;
    touch.current = null;
    element.style.removeProperty('--specimen-cut');
    delete element.dataset.specimenReady;
    canvas.current.width = 0;
    canvas.current.height = 0;
    setMode(null);
  }, []);

  useEffect(() => {
    if (mode !== 'touch') return;

    const dismissOutside = (event) => {
      if (!heading.current.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', dismissOutside);
    window.addEventListener('scroll', close, { passive: true, capture: true });
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      window.removeEventListener('scroll', close, true);
    };
  }, [close, mode]);

  useEffect(() => {
    if (!active || window.matchMedia('(forced-colors: active)').matches) return;

    const element = heading.current;
    let font;
    let current = true;
    const render = () => {
      if (font && current) element.dataset.specimenReady = drawOutline(canvas.current, text.current, font);
    };

    outlines ??= import('../../assets/allo-heading-outlines.json').then((module) => module.default);
    Promise.all([outlines, document.fonts?.ready]).then(([data]) => {
      font = data;
      render();
    }).catch(() => {
      outlines = undefined;
      if (current) element.dataset.specimenReady = 'false';
    });

    const observer = new ResizeObserver(render);
    observer.observe(element);
    return () => {
      current = false;
      observer.disconnect();
    };
  }, [active, children]);

  function placeGuide(event) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (!width) return;
    const ratio = (event.clientX - left) / width;
    heading.current.style.setProperty('--specimen-cut', `${Math.max(0.05, Math.min(0.95, ratio)) * 100}%`);
  }

  function moveGuide(event) {
    if (event.pointerType !== 'touch') {
      if (mode === 'hover') placeGuide(event);
      return;
    }

    const gesture = touch.current;
    if (gesture?.id !== event.pointerId) return;

    if (!gesture.dragging) {
      const horizontal = Math.abs(event.clientX - gesture.x);
      const vertical = Math.abs(event.clientY - gesture.y);
      if (horizontal < 10 || horizontal < vertical * 1.25) return;
      gesture.dragging = true;
      setMode('touch');
    }
    placeGuide(event);
  }

  function finishTouch(event) {
    const gesture = touch.current;
    if (gesture?.id !== event.pointerId) return;
    touch.current = null;
    if (gesture.dragging || Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) >= 10) return;

    if (mode === 'touch') close();
    else {
      placeGuide(event);
      setMode('touch');
    }
  }

  return (
    <Tag
      {...props}
      ref={heading}
      className={`specimen-heading ${className}`}
      data-specimen-active={active}
      data-specimen-mode={mode}
      onPointerEnter={(event) => {
        if (event.pointerType === 'touch') return;
        placeGuide(event);
        setMode('hover');
      }}
      onPointerMove={moveGuide}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch' && mode === 'hover') close();
      }}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch' && event.isPrimary) {
          touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
        }
      }}
      onPointerUp={finishTouch}
      onPointerCancel={(event) => {
        if (touch.current?.id !== event.pointerId) return;
        touch.current = null;
        if (mode === 'touch') close();
      }}
    >
      <span className="specimen-heading__surface">
        <span className="specimen-heading__text" ref={text}>{children}</span>
        <canvas className="specimen-heading__outline" ref={canvas} aria-hidden="true" />
        <span className="specimen-heading__guide" aria-hidden="true" />
      </span>
    </Tag>
  );
}
