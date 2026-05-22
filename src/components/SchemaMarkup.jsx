import React, { useEffect } from 'react';

export default function SchemaMarkup() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "DentalClinic",
      "name": "Smile Clinic",
      "image": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
      "telePhone": "(305) 682-1414",
      "url": window.location.origin,
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "18851 NE 29th Avenue Suite 301",
        "addressLocality": "Aventura",
        "addressRegion": "FL",
        "postalCode": "33180",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.9501,
        "longitude": -80.1438
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "524"
      },
      "department": [
        {
          "@type": "DentalClinic",
          "name": "Smile Clinic - Bay Harbor",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1031 Kane Concourse",
            "addressLocality": "Bay Harbor Islands",
            "addressRegion": "FL",
            "postalCode": "33154",
            "addressCountry": "US"
          }
        },
        {
          "@type": "DentalClinic",
          "name": "Smile Clinic - Coral Gables",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "6705 S Red Rd Suite 614",
            "addressLocality": "Coral Gables",
            "addressRegion": "FL",
            "postalCode": "33143",
            "addressCountry": "US"
          }
        }
      ],
      "employee": [
        {
          "@type": "Dentist",
          "name": "Dr. Adrian Alvarez, DMD"
        },
        {
          "@type": "Dentist",
          "name": "Dr. Elena Rostova, DDS"
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    script.id = 'dental-clinic-schema';
    
    // Remove if already exists
    const existing = document.getElementById('dental-clinic-schema');
    if (existing) {
      existing.remove();
    }
    
    document.head.appendChild(script);

    return () => {
      const added = document.getElementById('dental-clinic-schema');
      if (added) {
        added.remove();
      }
    };
  }, []);

  return null;
}
