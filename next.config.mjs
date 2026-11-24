/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/templates/thankyou',
        destination: '/templates/thank-you',
        permanent: true,
      },
      {
        source: '/templates/thanksgiving',
        destination: '/templates/thank-you',
        permanent: true,
      },
      {
        source: '/templates/getwell',
        destination: '/templates/get-well',
        permanent: true,
      },
      {
        source: '/templates/goodluck',
        destination: '/templates/good-luck',
        permanent: true,
      },
      {
        source: '/templates/christmas',
        destination: '/templates/holidays-christmas',
        permanent: true,
      },
      {
        source: '/templates/holiday',
        destination: '/templates/holidays-christmas',
        permanent: true,
      },
      {
        source: '/templates/holidays',
        destination: '/templates/holidays-christmas',
        permanent: true,
      },
      {
        source: '/templates/mothersday',
        destination: '/templates/family-days',
        permanent: true,
      },
      {
        source: '/templates/mothers-day',
        destination: '/templates/family-days',
        permanent: true,
      },
      {
        source: '/templates/mother-day',
        destination: '/templates/family-days',
        permanent: true,
      },
      {
        source: '/templates/fathersday',
        destination: '/templates/family-days',
        permanent: true,
      },
      {
        source: '/templates/fathers-day',
        destination: '/templates/family-days',
        permanent: true,
      },
      {
        source: '/templates/father-day',
        destination: '/templates/family-days',
        permanent: true,
      },
      {
        source: '/templates/diwali',
        destination: '/templates/festivals',
        permanent: true,
      },
      {
        source: '/templates/deepawali',
        destination: '/templates/festivals',
        permanent: true,
      },
      {
        source: '/templates/eid',
        destination: '/templates/festivals',
        permanent: true,
      },
      {
        source: '/templates/girlfriend',
        destination: '/templates/anniversary',
        permanent: true,
      },
      {
        source: '/templates/girlfriend-day',
        destination: '/templates/anniversary',
        permanent: true,
      },
      {
        source: '/templates/girlfriends-day',
        destination: '/templates/anniversary',
        permanent: true,
      },
      {
        source: '/templates/baby',
        destination: '/templates/congratulations',
        permanent: true,
      },
      {
        source: '/templates/new-baby',
        destination: '/templates/congratulations',
        permanent: true,
      },
      {
        source: '/templates/apology',
        destination: '/templates/sympathy',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
