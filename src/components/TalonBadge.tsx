import { useEffect, useState } from 'react';

const HD_CREST_SRC =
  '/src/assets/images/state_of_talon_crest_hd_1796750715658.jpg';
const FALLBACK_CREST_SRC = '/assets/aistudio/image_6b4c3ee8.png';

interface TalonBadgeProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

let cachedTransparentLogo: string | null = null;
let pendingLogoPromise: Promise<string> | null = null;

function extractTransparentCrest(src: string): Promise<string> {
  if (cachedTransparentLogo) return Promise.resolve(cachedTransparentLogo);
  if (pendingLogoPromise) return pendingLogoPromise;

  pendingLogoPromise = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;
        const visited = new Uint8Array(total);
        const cleared = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isOuterWhite = (idx: number) => {
          const p = idx * 4;
          const minC = Math.min(data[p], data[p + 1], data[p + 2]);
          const maxC = Math.max(data[p], data[p + 1], data[p + 2]);
          return minC >= 225 && maxC - minC <= 24;
        };

        const enqueue = (idx: number) => {
          if (visited[idx] === 0 && isOuterWhite(idx)) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueue(x);
          enqueue((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          enqueue(y * w);
          enqueue(y * w + (w - 1));
        }

        while (head < tail) {
          const idx = queue[head++];
          cleared[idx] = 1;
          data[idx * 4 + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) enqueue(idx - 1);
          if (x < w - 1) enqueue(idx + 1);
          if (y > 0) enqueue(idx - w);
          if (y < h - 1) enqueue(idx + w);
        }

        // Smooth 1px anti-aliased edge without white fringe
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            if (cleared[idx]) continue;
            const nearCleared =
              (x > 0 && cleared[idx - 1] === 1) ||
              (x < w - 1 && cleared[idx + 1] === 1) ||
              (y > 0 && cleared[idx - w] === 1) ||
              (y < h - 1 && cleared[idx + w] === 1);
            if (!nearCleared) continue;

            const p = idx * 4;
            const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
            const minC = Math.min(data[p], data[p + 1], data[p + 2]);
            if (minC >= 165) {
              const a = Math.max(0.08, Math.min(1, (245 - lum) / 80));
              data[p + 3] = Math.round(a * 255);
              data[p] = Math.max(0, Math.min(255, Math.round((data[p] - 255 * (1 - a)) / a)));
              data[p + 1] = Math.max(0, Math.min(255, Math.round((data[p + 1] - 255 * (1 - a)) / a)));
              data[p + 2] = Math.max(0, Math.min(255, Math.round((data[p + 2] - 255 * (1 - a)) / a)));
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');
        cachedTransparentLogo = pngUrl;
        resolve(pngUrl);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Crest image load failed'));
    img.src = src;
  });

  return pendingLogoPromise;
}

export function TalonBadge({
  size = 40,
  className = '',
  glow = false,
}: TalonBadgeProps) {
  const [logoSrc, setLogoSrc] = useState<string | null>(cachedTransparentLogo);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (cachedTransparentLogo) return;
    let active = true;
    extractTransparentCrest(HD_CREST_SRC)
      .then((url) => {
        if (active) setLogoSrc(url);
      })
      .catch(() => {
        if (active) setLogoSrc(FALLBACK_CREST_SRC);
      });
    return () => {
      active = false;
    };
  }, []);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center rounded-full border border-[#C5A45A] bg-[#290B12] text-[10px] font-bold text-[#C5A45A] ${className}`}
      >
        TALON
      </div>
    );
  }

  return (
    <img
      src={logoSrc ?? FALLBACK_CREST_SRC}
      alt="State of Talon Official Crest"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className={`shrink-0 object-contain select-none transition-opacity duration-200 ${
        logoSrc ? 'opacity-100' : 'opacity-0'
      } ${glow ? 'drop-shadow-[0_0_14px_rgba(197,164,90,0.38)]' : ''} ${className}`}
    />
  );
}
