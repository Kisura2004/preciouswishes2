export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
  return res.status(200).json({
    branding: {
      siteName: 'PreciousWishes',
      tagline: 'Digital Greeting Cards & Personalized Wishes',
      logoSvg: '',
      faviconSvg: ''
    },
    features: {
      interactiveWishCardEnabled: true,
      halloweenWishCardEnabled: true,
      deepawaliWishCardEnabled: true,
      festivalYear: 'auto'
    },
    templates: [],
    elements: [],
    stats: {
      totalSharedCards: 0,
      customTemplatesCount: 0,
      customElementsCount: 0,
      adminUsersCount: 1
    }
  });
}
