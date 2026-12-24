export interface ShiiroinuReel {
  id: string;
  title: string;
  brand: string;
  url: string;
  client: string;
  role: string;
  /** Optional local cover image path if you later switch to a preview facade. */
  coverSrc?: string;
}

const IG_REEL_CODE = /\/reel\/([A-Za-z0-9_-]+)/i;

/**
 * Converts a full Instagram reel URL (including username path) into the
 * canonical embed iframe URL. Set showCaption=true to include post captions.
 */
export function getInstagramEmbedUrl(
  reelUrl: string,
  showCaption = false
): string | null {
  const match = reelUrl.match(IG_REEL_CODE);
  if (!match?.[1]) return null;
  const suffix = showCaption ? 'embed/captioned/' : 'embed/';
  return `https://www.instagram.com/reel/${match[1]}/${suffix}`;
}

export const SHIIROINU_PROFILE_URL = 'https://www.instagram.com/shiiroinu.halo/';

export const shiiroinuReels: ShiiroinuReel[] = [
  {
    id: 'shiiroinu-gravastar-mercury-k1-v1',
    title: 'GravaStar Mercury K1 Video 1',
    brand: 'GravaStar',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DeNePUMyxyG/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-gravastar-mercury-k1-v2',
    title: 'GravaStar Mercury K1 Video 2',
    brand: 'GravaStar',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DgeGomvyFEl/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-gravastar-s1-pro',
    title: 'GravaStar S1 Pro',
    brand: 'GravaStar',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DhHaaQjy2Jl/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-insta360-go-ultra-hello-kitty-v1',
    title: 'Insta360 GO Ultra Hello Kitty Limited Sunshine Edition Video 1',
    brand: 'Insta360',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DhC13sHSsd0/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-insta360-go-ultra-hello-kitty-v2',
    title: 'Insta360 GO Ultra Hello Kitty Limited Sunshine Edition Video 2',
    brand: 'Insta360',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DhAyNi-SqHo/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-insta360-go-ultra-v1',
    title: 'Insta360 GO Ultra Video 1',
    brand: 'Insta360',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DeKh24VTJWB/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-kawiplay-kuromi-my-melody',
    title: 'Kawiplay Kuromi & My Melody',
    brand: 'Kawiplay',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/Dg0ZfqvSkwv/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-razer-deathadder-v4-pro-carbon',
    title: 'Razer Deathadder V4 Pro Carbon Edition',
    brand: 'Razer',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/Df2cdBGqL-y/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-razer-barracuda-x-chroma-white',
    title: 'Razer Barracuda X Chroma in White',
    brand: 'Razer',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DexZyQ4uFb2/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-keychron-q1-he-8k',
    title: 'Keychron Q1 HE 8K',
    brand: 'Keychron',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DcflgsVpDXO/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
  {
    id: 'shiiroinu-chilkey-nd104',
    title: 'Chilkey ND104',
    brand: 'Chilkey',
    url: 'https://www.instagram.com/shiiroinu.halo/reel/DbpjV1ryzx3/',
    client: 'Shiiroinu',
    role: 'Video Producer · Editor',
  },
];