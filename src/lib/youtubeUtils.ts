export function getYouTubeVideoId(url: string | null | undefined): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // 1. Direct 11-character video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // 2. Comprehensive Youtube URL pattern (watch, embed, shorts, youtu.be, music.youtube, etc)
  const regExp = /(?:youtube(?:-nocookie)?\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = trimmed.match(regExp);

  if (match && match[1] && match[1].length === 11) {
    return match[1];
  }

  return null;
}

export function isYouTubeUrl(url: string | null | undefined): boolean {
  return getYouTubeVideoId(url) !== null;
}

export function getYouTubeEmbedUrl(
  url: string | null | undefined, 
  autoplay: boolean = true,
  startSecond?: number,
  endSecond?: number
): string | null {
  const videoId = getYouTubeVideoId(url);
  if (!videoId) return null;
  let embed = `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&controls=1&playsinline=1&enablejsapi=1&rel=0`;
  if (startSecond !== undefined && startSecond >= 0) {
    embed += `&start=${Math.floor(startSecond)}`;
  }
  if (endSecond !== undefined && endSecond > 0 && (startSecond === undefined || endSecond > startSecond)) {
    embed += `&end=${Math.floor(endSecond)}`;
  }
  return embed;
}
