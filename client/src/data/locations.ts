export interface Location {
  slug: string;
  name: string;
  fullName: string;
  description: string;
  distance: string;
  zipCodes: string[];
  highlights: string[];
  neighborhoods?: string[];
  landmarks?: string[];
}

export const mainLineLocations: Location[] = [
  {
    slug: "ardmore",
    name: "Ardmore",
    fullName: "Ardmore, PA",
    description: "Ardmore is a vibrant Main Line community known for its walkable downtown, excellent restaurants, and the historic Ardmore Music Hall. Our Villanova dental office is just minutes away, making it convenient for Ardmore residents to receive exceptional dental care.",
    distance: "5 minutes",
    zipCodes: ["19003"],
    highlights: [
      "Suburban Square shopping center",
      "Ardmore Music Hall",
      "Excellent public and private schools",
      "SEPTA Regional Rail access"
    ],
    neighborhoods: ["South Ardmore", "North Ardmore"],
    landmarks: ["Suburban Square", "Ardmore Farmers Market"]
  },
  {
    slug: "bryn-mawr",
    name: "Bryn Mawr",
    fullName: "Bryn Mawr, PA",
    description: "Bryn Mawr is home to the prestigious Bryn Mawr College and features beautiful tree-lined streets with historic architecture. Our dental practice proudly serves Bryn Mawr families with comprehensive dental care just a short drive from this charming community.",
    distance: "3 minutes",
    zipCodes: ["19010"],
    highlights: [
      "Bryn Mawr College campus",
      "Historic Victorian architecture",
      "Bryn Mawr Hospital",
      "Upscale boutiques and dining"
    ],
    neighborhoods: ["Bryn Mawr Park", "Ashbridge Park"],
    landmarks: ["Bryn Mawr College", "The Baldwin School"]
  },
  {
    slug: "wayne",
    name: "Wayne",
    fullName: "Wayne, PA",
    description: "Wayne is the heart of the Main Line, featuring the beloved Wayne Train Station and a thriving downtown with local shops and restaurants. Villanova Dental Offices is conveniently located to serve Wayne residents with modern dental care.",
    distance: "5 minutes",
    zipCodes: ["19087"],
    highlights: [
      "Historic Wayne Hotel",
      "Chanticleer Garden",
      "Excellent school district",
      "Active community events"
    ],
    neighborhoods: ["North Wayne", "Strafford"],
    landmarks: ["Chanticleer Garden", "Wayne Art Center"]
  },
  {
    slug: "radnor",
    name: "Radnor",
    fullName: "Radnor Township, PA",
    description: "Radnor Township encompasses Villanova and is known for its exceptional schools, beautiful parks, and prestigious institutions. Our dental office is located right in the heart of Radnor, making us your neighborhood dentist.",
    distance: "2 minutes",
    zipCodes: ["19087", "19085"],
    highlights: [
      "Radnor Trail for walking and biking",
      "Top-rated Radnor Township School District",
      "Villanova University",
      "Beautiful residential neighborhoods"
    ],
    neighborhoods: ["Villanova", "St. Davids", "Wayne"],
    landmarks: ["Villanova University", "Radnor Memorial Library"]
  },
  {
    slug: "haverford",
    name: "Haverford",
    fullName: "Haverford, PA",
    description: "Haverford is a prestigious Main Line community home to Haverford College and beautiful estates. Our Villanova dental practice is just minutes from Haverford, offering convenient access to comprehensive dental services.",
    distance: "4 minutes",
    zipCodes: ["19041"],
    highlights: [
      "Haverford College campus",
      "Historic estates and architecture",
      "Haverford Reserve park",
      "Strong sense of community"
    ],
    neighborhoods: ["Haverford Park", "Merion Golf Manor"],
    landmarks: ["Haverford College", "Haverford Reserve"]
  },
  {
    slug: "rosemont",
    name: "Rosemont",
    fullName: "Rosemont, PA",
    description: "Rosemont is a charming residential community adjacent to Villanova, known for Rosemont College and beautiful tree-lined streets. Our dental office is just steps away from Rosemont, making dental visits effortless.",
    distance: "2 minutes",
    zipCodes: ["19010"],
    highlights: [
      "Rosemont College",
      "Agnes Irwin School",
      "Quiet residential streets",
      "Easy access to Villanova"
    ],
    landmarks: ["Rosemont College", "Agnes Irwin School"]
  },
  {
    slug: "st-davids",
    name: "St. Davids",
    fullName: "St. Davids, PA",
    description: "St. Davids is an upscale Main Line community known for its beautiful homes and proximity to Eastern University. Villanova Dental Offices proudly serves St. Davids residents with exceptional dental care.",
    distance: "3 minutes",
    zipCodes: ["19087"],
    highlights: [
      "Eastern University campus",
      "St. Davids Golf Club",
      "Beautiful residential areas",
      "SEPTA Regional Rail station"
    ],
    landmarks: ["Eastern University", "St. Davids Golf Club"]
  },
  {
    slug: "wynnewood",
    name: "Wynnewood",
    fullName: "Wynnewood, PA",
    description: "Wynnewood is a beautiful Main Line community with excellent schools and the renowned Lankenau Medical Center. Our Villanova dental practice provides convenient dental care for Wynnewood families.",
    distance: "8 minutes",
    zipCodes: ["19096"],
    highlights: [
      "Lankenau Medical Center",
      "Wynnewood Valley Park",
      "Lower Merion School District",
      "Easy access to Philadelphia"
    ],
    neighborhoods: ["Wynnewood Park", "Wynnewood Valley"],
    landmarks: ["Lankenau Medical Center", "Wynnewood Shopping Center"]
  },
  {
    slug: "narberth",
    name: "Narberth",
    fullName: "Narberth, PA",
    description: "Narberth is a charming walkable borough with a vibrant downtown, local shops, and a strong community spirit. Our Villanova dental office welcomes Narberth residents seeking quality dental care.",
    distance: "10 minutes",
    zipCodes: ["19072"],
    highlights: [
      "Walkable downtown with local shops",
      "Narberth Theatre",
      "Strong community events",
      "Family-friendly atmosphere"
    ],
    landmarks: ["Narberth Theatre", "Haverford Avenue shops"]
  },
  {
    slug: "merion",
    name: "Merion",
    fullName: "Merion, PA",
    description: "Merion is one of the oldest Main Line communities, home to the famous Merion Golf Club and the Barnes Foundation. Our dental practice is easily accessible from Merion for comprehensive dental services.",
    distance: "12 minutes",
    zipCodes: ["19066"],
    highlights: [
      "Merion Golf Club (US Open host)",
      "Barnes Foundation",
      "Historic architecture",
      "Lower Merion School District"
    ],
    landmarks: ["Merion Golf Club", "Barnes Foundation"]
  },
  {
    slug: "gladwyne",
    name: "Gladwyne",
    fullName: "Gladwyne, PA",
    description: "Gladwyne is one of the most exclusive and affluent communities on the Main Line, featuring large estates and beautiful natural settings along the Schuylkill River. Our Villanova dental office provides premium dental care for Gladwyne residents.",
    distance: "10 minutes",
    zipCodes: ["19035"],
    highlights: [
      "Exclusive residential estates",
      "Rolling Hill Park",
      "Scenic Schuylkill River views",
      "Top-rated schools"
    ],
    landmarks: ["Rolling Hill Park", "Gladwyne Free Library"]
  },
  {
    slug: "devon",
    name: "Devon",
    fullName: "Devon, PA",
    description: "Devon is famous for the Devon Horse Show, one of the oldest outdoor horse shows in the United States. Our Villanova dental practice welcomes Devon residents for exceptional dental care.",
    distance: "7 minutes",
    zipCodes: ["19333"],
    highlights: [
      "Devon Horse Show grounds",
      "Beautiful equestrian community",
      "Tredyffrin-Easttown School District",
      "Historic character"
    ],
    landmarks: ["Devon Horse Show", "Devon Yard"]
  },
  {
    slug: "berwyn",
    name: "Berwyn",
    fullName: "Berwyn, PA",
    description: "Berwyn is a welcoming Main Line community with excellent schools and a strong sense of community. Villanova Dental Offices is conveniently located to serve Berwyn families.",
    distance: "8 minutes",
    zipCodes: ["19312"],
    highlights: [
      "Tredyffrin-Easttown schools",
      "Berwyn Devon Trail",
      "Local shopping and dining",
      "Family-friendly community"
    ],
    landmarks: ["Berwyn Station", "Berwyn Devon Trail"]
  },
  {
    slug: "paoli",
    name: "Paoli",
    fullName: "Paoli, PA",
    description: "Paoli marks the western gateway to the Main Line and is a hub for the SEPTA Paoli/Thorndale Line. Our Villanova dental practice serves Paoli residents with convenient, quality dental care.",
    distance: "12 minutes",
    zipCodes: ["19301"],
    highlights: [
      "Paoli Battlefield historic site",
      "Major SEPTA transit hub",
      "Great Valley Corporate Center nearby",
      "Growing restaurant scene"
    ],
    landmarks: ["Paoli Battlefield", "Paoli Station"]
  },
  {
    slug: "malvern",
    name: "Malvern",
    fullName: "Malvern, PA",
    description: "Malvern is a vibrant borough at the western edge of the Main Line, known for its charming downtown, local businesses, and community events. Our dental office welcomes Malvern residents.",
    distance: "15 minutes",
    zipCodes: ["19355"],
    highlights: [
      "Historic downtown Malvern",
      "Malvern Farmers Market",
      "Great Valley School District",
      "Burke Park and local trails"
    ],
    landmarks: ["Malvern Farmers Market", "Victory Brewing Company"]
  },
  {
    slug: "bala-cynwyd",
    name: "Bala Cynwyd",
    fullName: "Bala Cynwyd, PA",
    description: "Bala Cynwyd is a thriving community at the eastern edge of the Main Line, known for excellent schools and easy access to Philadelphia. Our Villanova dental office serves Bala Cynwyd families.",
    distance: "15 minutes",
    zipCodes: ["19004"],
    highlights: [
      "Lower Merion School District",
      "Close to Center City Philadelphia",
      "Diverse dining options",
      "Bala Golf Club"
    ],
    landmarks: ["Bala Cynwyd Shopping Center", "Rock School"]
  },
  {
    slug: "overbrook",
    name: "Overbrook",
    fullName: "Overbrook, PA",
    description: "Overbrook is a historic community known for Overbrook School for the Blind and beautiful early 20th-century homes. Our dental practice welcomes Overbrook residents seeking quality care.",
    distance: "18 minutes",
    zipCodes: ["19151", "19131"],
    highlights: [
      "Overbrook School for the Blind",
      "Historic architecture",
      "SEPTA Regional Rail access",
      "Close to Fairmount Park"
    ],
    landmarks: ["Overbrook Station", "St. Charles Seminary"]
  },
  {
    slug: "strafford",
    name: "Strafford",
    fullName: "Strafford, PA",
    description: "Strafford is a quiet, residential Main Line community between Wayne and Devon. Our Villanova dental office provides convenient dental care for Strafford families.",
    distance: "6 minutes",
    zipCodes: ["19087"],
    highlights: [
      "Quiet residential streets",
      "SEPTA Regional Rail station",
      "Proximity to Wayne",
      "Beautiful homes"
    ],
    landmarks: ["Strafford Station"]
  }
];

export const getLocationBySlug = (slug: string): Location | undefined => {
  return mainLineLocations.find(location => location.slug === slug);
};

export const getAllLocationSlugs = (): string[] => {
  return mainLineLocations.map(location => location.slug);
};
