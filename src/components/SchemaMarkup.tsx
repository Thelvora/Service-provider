import React from 'react';

const SchemaMarkup = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    name: 'Electrical Services Nigeria',
    description: 'Top-quality electrical services, solar panel installation, and maintenance in Nigeria.',
    url: 'https://your-website.com', // Replace with actual URL
    telephone: '+2340000000000', // Replace with actual phone number
    address: {
      '@type': 'PostalAddress',
      'streetAddress': '123 Electrical Avenue',
      'addressLocality': 'Lagos',
      'addressRegion': 'LA',
      'postalCode': '100001',
      'addressCountry': 'NG',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '16:00',
      },
    ],
    image: 'https://your-website.com/logo.png', // Replace with actual logo URL
    'priceRange': '$$',
    'areaServed': {
      '@type': 'City',
      'name': 'Lagos',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default SchemaMarkup;
