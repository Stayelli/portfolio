import { PortfolioProject } from '../data/portfolioData';

const SCHEMA_SCRIPT_ID = 'stayelli-video-schema';

/**
 * Generates ItemList + VideoObject JSON-LD from video entries in portfolioData.ts.
 * Note: uploadDate uses Jan 1 of the project year until exact YouTube publish dates are added.
 */
export function buildVideoItemListSchema(projects: PortfolioProject[]) {
  const videoProjects = projects.filter(
    (project) =>
      project.category === 'Videos' &&
      project.images.some((img) => Boolean(img.youtubeId))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Stayelli Video Production & Post-Production Portfolio',
    itemListElement: videoProjects.map((project, idx) => {
      const primaryVideo = project.images.find((img) => Boolean(img.youtubeId));
      const youtubeId = primaryVideo?.youtubeId ?? '';
 const parsedYear = /^\d{4}$/.test(project.year) ? project.year : '2026';
      const uploadDate = project.uploadDate
        ? `${project.uploadDate}T00:00:00+08:00`
        : `${parsedYear}-01-01T00:00:00+08:00`;

      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'VideoObject',
          name: project.title,
          description: project.description,
          thumbnailUrl: [project.coverImage],
          uploadDate,
          ...(project.duration ? { duration: project.duration } : {}),
          embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}`,
          contentUrl: primaryVideo?.src ?? `https://youtu.be/${youtubeId}`,
          url: `https://stayelli.com/?project=${encodeURIComponent(project.id)}`,
          creator: {
            '@type': 'Person',
            name: 'Stanley John Paul Latonero',
            alternateName: 'Stayelli',
            url: 'https://stayelli.com',
          },
        },
      };
    }),
  };
}

export function injectVideoSchema(projects: PortfolioProject[]): () => void {
  const existing = document.getElementById(SCHEMA_SCRIPT_ID);
  if (existing) existing.remove();

  const script = document.createElement('script');
  script.id = SCHEMA_SCRIPT_ID;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(buildVideoItemListSchema(projects));
  document.head.appendChild(script);

  return () => {
    const node = document.getElementById(SCHEMA_SCRIPT_ID);
    if (node) node.remove();
  };
}