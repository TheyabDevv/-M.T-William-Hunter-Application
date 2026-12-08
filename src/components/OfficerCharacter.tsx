import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FileText } from 'lucide-react';
import { TalonBadge } from './TalonBadge';

const RAW_CHARACTER_SRC =
  '/src/assets/images/william_hunter_talon_repose_exact_1796753211473.jpg';

interface OfficerCharacterProps {
  isCvOpen: boolean;
  promptText: string;
  hoverTitle: string;
  hoverSubtitle: string;
  compactName: string;
  compactRole: string;
  onClick: () => void;
}

/**
 * Extracts a crisp, zero-halo transparent PNG cutout from the pure-white
 * studio portrait. Clears both outer background and large enclosed white
 * gaps (e.g. between arm and torso) while keeping 100% of dark clothing solid.
 */
function extractWhiteKeyCutout(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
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

        const isOuterWhite = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          return minC >= 228 && maxC - minC <= 22;
        };

        const isPureInteriorWhite = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          return minC >= 236 && maxC - minC <= 16;
        };

        // 1. BFS flood-fill from all 4 outer image borders
        let head = 0;
        let tail = 0;
        const enqueueOuter = (idx: number) => {
          if (visited[idx] === 0 && isOuterWhite(idx)) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueueOuter(x);
          enqueueOuter((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          enqueueOuter(y * w);
          enqueueOuter(y * w + (w - 1));
        }

        while (head < tail) {
          const idx = queue[head++];
          cleared[idx] = 1;
          data[idx * 4 + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) enqueueOuter(idx - 1);
          if (x < w - 1) enqueueOuter(idx + 1);
          if (y > 0) enqueueOuter(idx - w);
          if (y < h - 1) enqueueOuter(idx + w);
        }

        // 2. Clear enclosed white background gaps (e.g. between arm & torso)
        const compVisited = new Uint8Array(total);
        for (let start = 0; start < total; start++) {
          if (cleared[start] || compVisited[start] || !isPureInteriorWhite(start)) {
            continue;
          }
          let cHead = 0;
          let cTail = 0;
          compVisited[start] = 1;
          queue[cTail++] = start;

          while (cHead < cTail) {
            const idx = queue[cHead++];
            const x = idx % w;
            const y = (idx - x) / w;
            const tryPush = (nIdx: number) => {
              if (!cleared[nIdx] && !compVisited[nIdx] && isPureInteriorWhite(nIdx)) {
                compVisited[nIdx] = 1;
                queue[cTail++] = nIdx;
              }
            };
            if (x > 0) tryPush(idx - 1);
            if (x < w - 1) tryPush(idx + 1);
            if (y > 0) tryPush(idx - w);
            if (y < h - 1) tryPush(idx + w);
          }

          // Only remove genuine enclosed background gaps (>= 80 px),
          // and never clear the white undershirt at the collar
          if (cTail >= 80) {
            let touchesCollar = false;
            for (let i = 0; i < cTail; i++) {
              const idx = queue[i];
              const cx = idx % w;
              const cy = (idx - cx) / w;
              if (cx > w * 0.4 && cx < w * 0.6 && cy > h * 0.22 && cy < h * 0.38) {
                touchesCollar = true;
                break;
              }
            }
            if (!touchesCollar) {
              for (let i = 0; i < cTail; i++) {
                const idx = queue[i];
                cleared[idx] = 1;
                data[idx * 4 + 3] = 0;
              }
            }
          }
        }

        // 3. De-fringe 2px boundary adjacent to cleared white pixels to eliminate any white halo
        const isAdjacentToCleared = (x: number, y: number, radius: number) => {
          for (let dy = -radius; dy <= radius; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= h) continue;
            for (let dx = -radius; dx <= radius; dx++) {
              const nx = x + dx;
              if (nx < 0 || nx >= w) continue;
              if (cleared[ny * w + nx] === 1) return true;
            }
          }
          return false;
        };

        const fadeStartY = Math.floor(h * 0.94);

        for (let y = 0; y < h; y++) {
          const bottomFactor =
            y >= fadeStartY ? Math.max(0, 1 - (y - fadeStartY) / (h - fadeStartY)) : 1;

          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            if (cleared[idx]) continue;

            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const minC = Math.min(r, g, b);
            const maxC = Math.max(r, g, b);

            if (isAdjacentToCleared(x, y, 2) && minC >= 130 && maxC - minC <= 32) {
              const lum = (r + g + b) / 3;
              const alphaNorm = Math.max(0.05, Math.min(1, (245 - lum) / 115));
              data[p + 3] = Math.round(alphaNorm * 255);
              // Un-premultiply white matte so edges stay dark/crisp on navy canvas
              data[p] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alphaNorm)) / alphaNorm)));
              data[p + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - alphaNorm)) / alphaNorm)));
              data[p + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - alphaNorm)) / alphaNorm)));
            }

            if (bottomFactor < 1) {
              data[p + 3] = Math.round(data[p + 3] * bottomFactor);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}

export function OfficerCharacter({
  isCvOpen,
  promptText,
  hoverTitle,
  hoverSubtitle,
  compactName,
  compactRole,
  onClick,
}: OfficerCharacterProps) {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    extractWhiteKeyCutout(RAW_CHARACTER_SRC)
      .then((pngUrl) => {
        if (active) setTransparentSrc(pngUrl);
      })
      .catch(() => {
        if (active) setImgFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle circular State of Talon crest behind character */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
          isCvOpen ? 'scale-90 opacity-40' : 'scale-100 opacity-65'
        }`}
      >
        <div className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-[#C5A45A]/15 bg-[radial-gradient(circle,rgba(110,16,32,0.38)_0%,rgba(33,8,14,0.16)_55%,transparent_75%)] sm:h-[430px] sm:w-[430px]">
          <div className="opacity-[0.14]">
            <TalonBadge size={260} />
          </div>
        </div>
      </div>

      {/* Clickable Independent Transparent PNG Character */}
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={promptText}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="group relative z-10 flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A45A]"
      >
        {/* Character Silhouette Container */}
        <div
          className={`relative flex items-end justify-center transition-all duration-500 ${
            isCvOpen
              ? 'h-[340px] w-[260px] sm:h-[395px] sm:w-[300px] lg:h-[455px] lg:w-[345px]'
              : 'h-[405px] w-[305px] sm:h-[490px] sm:w-[370px] lg:h-[560px] lg:w-[425px]'
          }`}
        >
          {!imgFailed ? (
            <img
              src={transparentSrc ?? RAW_CHARACTER_SRC}
              alt="William Hunter — State of Talon Police Officer Applicant"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`h-full w-full object-contain object-bottom transition-all duration-300 select-none ${
                transparentSrc
                  ? 'opacity-100 drop-shadow-[0_12px_28px_rgba(92,17,29,0.5)] group-hover:drop-shadow-[0_0_26px_rgba(197,164,90,0.48)]'
                  : 'opacity-0'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center border border-[#C5A45A]/30 bg-[#21080E]/80 p-6 text-center">
              <TalonBadge size={88} glow />
              <span className="mt-4 font-display text-xl font-bold tracking-wider text-[#F4F1F2]">
                {compactName}
              </span>
              <span className="mt-1 text-xs tracking-widest text-[#C5A45A]">
                {hoverSubtitle}
              </span>
            </div>
          )}

          {/* Subtle gold/crimson hover reveal plate */}
          <div
            className="pointer-events-none absolute inset-x-4 bottom-6 flex translate-y-1 items-center justify-center opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
            aria-hidden="true"
          >
            <div className="flex items-center gap-2.5 border border-[#C5A45A]/70 bg-[#160509]/92 px-4 py-2 shadow-[0_8px_24px_rgba(22,5,9,0.9)] backdrop-blur-sm">
              <FileText className="h-3.5 w-3.5 text-[#C5A45A]" />
              <div className="flex flex-col text-start leading-tight">
                <span className="font-display text-xs font-bold tracking-[0.14em] text-[#F4F1F2]">
                  {hoverTitle}
                </span>
                <span className="text-[9px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                  {hoverSubtitle}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Instruction Prompt */}
        <div className="mt-2 flex flex-col items-center gap-1">
          <div className="border border-[#C5A45A]/50 bg-[#21080E]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A] transition-colors duration-200 group-hover:border-[#C5A45A] group-hover:bg-[#2E0C14] group-hover:text-[#F4F1F2]">
            {promptText}
          </div>

          {isCvOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-2 text-center"
            >
              <p className="font-display text-lg font-bold tracking-[0.12em] text-[#F4F1F2]">
                {compactName}
              </p>
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#C5A45A]">
                {compactRole}
              </p>
            </motion.div>
          )}
        </div>
      </motion.button>
    </div>
  );
}
