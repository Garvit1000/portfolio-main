import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import opentype from 'opentype.js';

/* Signature, from componentry.dev (componentry.dev/docs/components/signature),
   ported to plain JSX. Turns text into glyph outlines with opentype.js and
   draws them stroke by stroke, then fills them in through a mask.
   Font: public/LastoriaBoldRegular.otf. Under reduced motion it is drawn
   complete straight away. */

const DEFAULT_FONTS = ['/LastoriaBoldRegular.otf'];

export function Signature({
  text = 'Signature',
  color = 'currentColor',
  fontSize = 32,
  duration = 1.5,
  delay = 0,
  className = '',
  inView = false,
  once = true,
  fontUrl,
  label,
}) {
  const reduce = useReducedMotion();
  const [paths, setPaths] = useState([]);
  const [width, setWidth] = useState(text.length * fontSize * 0.6);
  const height = fontSize * 3;
  const horizontalPadding = fontSize * 0.1;
  const baseline = fontSize * 1.5;
  const maskId = `signature-reveal-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    let cancelled = false;
    async function load() {
      let font;
      for (const path of fontUrl ? [fontUrl] : DEFAULT_FONTS) {
        try {
          const res = await fetch(path);
          if (!res.ok) throw new Error(`${res.status}`);
          font = opentype.parse(await res.arrayBuffer());
          break;
        } catch {
          // try the next path
        }
      }
      if (cancelled) return;
      if (!font) {
        setPaths([]);
        return;
      }
      let x = horizontalPadding;
      const next = [];
      for (const char of text) {
        const glyph = font.charToGlyph(char);
        next.push(glyph.getPath(x, baseline, fontSize).toPathData(3));
        x += (glyph.advanceWidth ?? font.unitsPerEm) * (fontSize / font.unitsPerEm);
      }
      setPaths(next);
      setWidth(x + horizontalPadding);
    }
    load();
    return () => { cancelled = true; };
  }, [text, fontSize, baseline, horizontalPadding, fontUrl]);

  const variants = {
    hidden: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    visible: { pathLength: 1, opacity: 1 },
  };
  const timing = (i) => ({
    pathLength: { delay: delay + i * 0.2, duration: reduce ? 0 : duration, ease: 'easeInOut' },
    opacity: { delay: reduce ? 0 : delay + i * 0.2 + 0.01, duration: 0.01 },
  });

  return (
    <motion.svg
      key={paths.length}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={`overflow-visible ${className}`}
      initial="hidden"
      whileInView={inView ? 'visible' : undefined}
      animate={inView ? undefined : 'visible'}
      viewport={{ once }}
      role="img"
      aria-label={label ?? text}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="white"
              strokeWidth={fontSize * 0.22}
              fill="none"
              variants={variants}
              transition={timing(i)}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </mask>
      </defs>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={color}
          strokeWidth={2}
          fill="none"
          variants={variants}
          transition={timing(i)}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
      ))}
      <g mask={`url(#${maskId})`}>
        {paths.map((d, i) => <path key={i} d={d} fill={color} />)}
      </g>
    </motion.svg>
  );
}

export default Signature;
