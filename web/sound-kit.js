// Pure helpers used by the alarm and by the offline tests.
const SoundKit = (() => {
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const clock = (n) =>
    Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
  function link(input) {
    let u;
    try {
      u = new URL(input.trim());
    } catch {
      return null;
    }
    if (u.protocol !== "https:" || u.port || u.username || u.password)
      return null;
    const host = u.hostname.replace(/^www\./, ""),
      parts = u.pathname.split("/").filter(Boolean);
    if (host === "open.spotify.com") {
      if (/^intl-[a-z-]+$/.test(parts[0])) parts.shift();
      const [type, id] = parts;
      if (
        !["track", "album", "playlist", "episode", "show"].includes(type) ||
        !/^\w{22}$/.test(id)
      )
        return null;
      return {
        kind: "spotify",
        id,
        url: "https://open.spotify.com/" + type + "/" + id,
      };
    }
    let id;
    if (host === "youtu.be") id = parts[0];
    else if (
      ["youtube.com", "m.youtube.com", "music.youtube.com"].includes(host)
    ) {
      if (parts[0] === "watch") id = u.searchParams.get("v");
      else if (["shorts", "embed", "live"].includes(parts[0])) id = parts[1];
    }
    if (!/^[\w-]{11}$/.test(id || "")) return null;
    return {
      kind: "youtube",
      id,
      url: "https://www.youtube.com/watch?v=" + id,
    };
  }
  const limits = Object.freeze({
    bytes: 10000000,
    seconds: 300,
    initial: 30,
    clip: 60,
  });
  function checkAudio(blob, duration) {
    if (blob.size > limits.bytes) return "size";
    if (!blob.size || blob.type?.startsWith("video/")) return "format";
    if (duration !== undefined) {
      if (!Number.isFinite(duration) || duration <= 0) return "format";
      if (duration > limits.seconds) return "duration";
    }
    return "";
  }
  function clip(row, duration) {
    const min = Math.min(duration, 1),
      start = clamp(Number(row.start) || 0, 0, duration - min);
    return {
      start,
      end: clamp(
        Number(row.end) || duration,
        start + min,
        row.shortClip ? Math.min(duration, start + limits.clip) : duration,
      ),
    };
  }
  function moveCut(row, edge, value) {
    const { duration } = row,
      gap = Math.min(1, duration);
    const { start, end } = clip(row, duration);
    const span = row.shortClip ? limits.clip : duration;
    if (edge === "start") {
      row.start = clamp(value, 0, duration - gap);
      row.end = Math.min(duration, row.start + (end - start));
    } else {
      row.end = clamp(value, start + gap, Math.min(duration, start + span));
    }
    return clip(row, duration);
  }
  function pick(rows, key, random = Math.random) {
    if (!rows.length) return null;
    return key === "random"
      ? rows[Math.floor(random() * rows.length)]
      : rows.find((r) => r.key === key) || null;
  }
  // Read bounded ID3v2.3/2.4 tags locally. Unrecognised tags fall back to the file name.
  async function metadata(file) {
    const info = {
      title: file.name.replace(/\.[^.]+$/, "").slice(0, 140),
      artist: "",
      cover: null,
    };
    try {
      const data = new Uint8Array(await file.slice(0, 2097152).arrayBuffer());
      const ascii = (at, n) =>
        String.fromCharCode(...data.subarray(at, at + n));
      const size = (at, sync) =>
        data.slice(at, at + 4).reduce((n, x) => n * (sync ? 128 : 256) + x, 0);
      if (ascii(0, 3) !== "ID3" || ![3, 4].includes(data[3]) || data[5] & 192)
        return info;
      const limit = Math.min(data.length, 10 + size(6, true));
      for (let pos = 10, n = 0; pos + 10 <= limit && n < 256; n++) {
        const name = ascii(pos, 4),
          len = size(pos + 4, data[3] === 4);
        pos += 10;
        if (!len || pos + len > limit) break;
        const bytes = data.subarray(pos, pos + len);
        pos += len;
        const encoding = bytes[0];
        if (name === "TIT2" || name === "TPE1") {
          const enc = [
            "windows-1252",
            bytes[1] === 254 ? "utf-16be" : "utf-16le",
            "utf-16be",
            "utf-8",
          ][encoding];
          const value = new TextDecoder(enc)
            .decode(bytes.subarray(1, 2048))
            .split("\0")[0]
            .trim();
          if (value)
            info[name === "TIT2" ? "title" : "artist"] = value.slice(0, 140);
        }
        if (name === "APIC" && len < 1572864) {
          let i = bytes.indexOf(0, 1) + 2;
          if (i < 3) continue;
          const step = encoding === 1 || encoding === 2 ? 2 : 1;
          while (i < len && (bytes[i] || (step === 2 && bytes[i + 1])))
            i += step;
          i += step;
          const mime =
            bytes[i] === 255 && bytes[i + 1] === 216
              ? "image/jpeg"
              : bytes[i] === 137 && bytes[i + 1] === 80
                ? "image/png"
                : "";
          if (mime) info.cover = new Blob([bytes.subarray(i)], { type: mime });
        }
      }
    } catch {}
    return info;
  }
  const patterns = [
    [300, 180, 300],
    [120, 80, 120, 80, 120],
    [650, 180, 480],
    [130, 130, 500, 130, 130],
  ];
  return {
    link,
    clock,
    clamp,
    clip,
    pick,
    metadata,
    patterns,
    limits,
    checkAudio,
    moveCut,
  };
})();
if (typeof module !== "undefined" && module.exports) module.exports = SoundKit;
