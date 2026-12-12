// Lightweight Zero-Dependency QR Code Model 2 SVG Generator (Byte mode, ECC Level L, Versions 1-14)
// Runs 100% locally in browser — tokens/progress NEVER leave the device to any external QR API.
(() => {
  "use strict";

  // ECC Level L parameters per version (1..14): [totalCodewords, ecCodewordsPerBlock, group1Blocks, group1DataCW, group2Blocks, group2DataCW]
  const VERSIONS = [
    null,
    [26, 7, 1, 19, 0, 0],       // V1  (21x21)  cap 17 bytes
    [44, 10, 1, 34, 0, 0],      // V2  (25x25)  cap 32 bytes
    [70, 15, 1, 55, 0, 0],      // V3  (29x29)  cap 53 bytes
    [100, 20, 1, 80, 0, 0],     // V4  (33x33)  cap 78 bytes
    [134, 26, 1, 108, 0, 0],    // V5  (37x37)  cap 106 bytes
    [172, 18, 2, 68, 0, 0],     // V6  (41x41)  cap 134 bytes
    [196, 20, 2, 78, 0, 0],     // V7  (45x45)  cap 154 bytes
    [242, 24, 2, 97, 0, 0],     // V8  (49x49)  cap 192 bytes
    [292, 30, 2, 116, 0, 0],    // V9  (53x53)  cap 230 bytes
    [346, 18, 2, 68, 2, 69],    // V10 (57x57)  cap 271 bytes
    [404, 20, 4, 81, 0, 0],     // V11 (61x61)  cap 321 bytes
    [466, 24, 2, 92, 2, 93],    // V12 (65x65)  cap 367 bytes
    [532, 26, 4, 107, 0, 0],    // V13 (69x69)  cap 425 bytes
    [581, 30, 3, 115, 1, 116]   // V14 (73x73)  cap 458 bytes
  ];

  const ALIGN_POS = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66]
  ];

  // GF(256) log/exp tables with primitive polynomial 0x11D
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  }

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecCount - 1; j++) rem[j] = rem[j + 1];
      rem[ecCount - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecCount; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  function encodeUtf8(str) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(str);
    const out = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
      else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    return new Uint8Array(out);
  }

  function pickVersion(byteLen) {
    for (let v = 1; v < VERSIONS.length; v++) {
      const [, , b1, d1, b2, d2] = VERSIONS[v];
      const totalDataCW = b1 * d1 + b2 * d2;
      const countBits = v <= 9 ? 8 : 16;
      const neededBits = 4 + countBits + byteLen * 8;
      if (neededBits <= totalDataCW * 8) return v;
    }
    throw new Error("QR payload too long (max ~455 bytes)");
  }

  function buildCodewords(bytes, version) {
    const [, ecPerBlock, b1, d1, b2, d2] = VERSIONS[version];
    const totalDataCW = b1 * d1 + b2 * d2;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Mode indicator: Byte = 0100
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    // Terminator up to 4 zero bits
    const maxBits = totalDataCW * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCW = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCW.push(byte);
    }

    const padBytes = [0xec, 0x11];
    let p = 0;
    while (dataCW.length < totalDataCW) {
      dataCW.push(padBytes[p]);
      p ^= 1;
    }

    // Split into RS blocks
    const blocks = [];
    const ecs = [];
    let offset = 0;
    for (let i = 0; i < b1; i++) {
      const blk = dataCW.slice(offset, offset + d1);
      offset += d1;
      blocks.push(blk);
      ecs.push(rsRemainder(blk, ecPerBlock));
    }
    for (let i = 0; i < b2; i++) {
      const blk = dataCW.slice(offset, offset + d2);
      offset += d2;
      blocks.push(blk);
      ecs.push(rsRemainder(blk, ecPerBlock));
    }

    // Interleave data codewords, then EC codewords
    const out = [];
    const maxDataLen = Math.max(d1, d2);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].length) out.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecs.length; b++) {
        out.push(ecs[b][i]);
      }
    }
    return out;
  }

  function buildMatrix(text) {
    const bytes = encodeUtf8(text);
    const version = pickVersion(bytes.length);
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Int8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    // Finder patterns + separators
    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr, c = tc + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inOuter && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFunc(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const pos = ALIGN_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
        const cr = pos[i], cc = pos[j];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(cr + dr, cc + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Reserve format info areas + dark module
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, false);
      setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Version info for v >= 7
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const bits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const dark = ((bits >>> i) & 1) !== 0;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, dark);
        setFunc(b, a, dark);
      }
    }

    // Place data codewords in zig-zag columns
    const codewords = buildCodewords(bytes, version);
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? size - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (isFunc[r][c]) continue;
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
            bitIdx++;
          }
          modules[r][c] = dark ? 1 : 0;
        }
      }
    }

    // Apply Mask 0: (r + c) % 2 === 0 (clean & universally supported; evaluate best of masks 0..7)
    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    function writeFormatBits(grid, maskId) {
      // ECC Level L = 01
      const data = (0b01 << 3) | maskId;
      let rem = data;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const bits = ((data << 10) | rem) ^ 0x5412;

      for (let i = 0; i <= 5; i++) grid[8][i] = (bits >>> (14 - i)) & 1;
      grid[8][7] = (bits >>> 8) & 1;
      grid[8][8] = (bits >>> 7) & 1;
      grid[7][8] = (bits >>> 6) & 1;
      for (let i = 9; i < 15; i++) grid[14 - i][8] = (bits >>> (14 - i)) & 1;

      for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (bits >>> i) & 1;
      for (let i = 0; i < 7; i++) grid[size - 7 + i][8] = (bits >>> (14 - i)) & 1;
    }

    function penaltyScore(grid) {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) run++;
          else { if (run >= 5) score += run - 2; run = 1; }
        }
        if (run >= 5) score += run - 2;
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === grid[r - 1][c]) run++;
          else { if (run >= 5) score += run - 2; run = 1; }
        }
        if (run >= 5) score += run - 2;
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = grid[r][c];
          if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
        }
      }
      return score;
    }

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const grid = modules.map(row => new Int8Array(row));
      const fn = maskFns[m];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && fn(r, c)) grid[r][c] ^= 1;
        }
      }
      writeFormatBits(grid, m);
      const sc = penaltyScore(grid);
      if (sc < bestScore) {
        bestScore = sc;
        bestGrid = grid;
      }
    }

    return { size, grid: bestGrid };
  }

  function toSvg(text, quietZone = 3) {
    const { size, grid } = buildMatrix(text);
    const total = size + quietZone * 2;
    let path = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          path += `M${c + quietZone},${r + quietZone}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="Mã QR đồng bộ"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${path}" fill="#111827"/></svg>`;
  }

  window.QRGen = { buildMatrix, toSvg };
})();
