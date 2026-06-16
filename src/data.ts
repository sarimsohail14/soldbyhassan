/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, Testimonial, Neighborhood, TeamMember } from './types';
import hassanPhoto from './assets/hassan.png';

export const AGENT_INFO = {
  name: "Hassan Kothiwala",
  title: "Managing Partner & Realtor",
  email: "contact@soldbyhassan.com",
  phone: "+1 (778) 386-0718",
  address: "Suite 100, 15300 104 Ave, Surrey, BC V3R 1N5, Canada",
  bio: "Hassan Kothiwala has over 15 years of experience helping clients buy and sell luxury homes in Surrey and Greater Vancouver. He is known for his honest advice, deep market knowledge, and excellent service. He makes the process simple, safe, and stress-free for everyone.",
  photo: hassanPhoto
};

export const PROPERTIES: Property[] = [
  {
    id: "prop-1",
    name: "The Glass Pavilion",
    price: 3500000, // $3.5M
    location: "South Surrey",
    address: "12455 Crescent Road, Surrey, BC V4P 1M5",
    type: "villa",
    beds: 5,
    baths: 6.5,
    sqft: 6800,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
    description: "The Glass Pavilion is a beautiful modern home with huge glass windows and a strong steel design. It lets in lots of natural light and has a smooth flow between the indoor rooms and the outdoor garden.",
    featured: true,
    coordinates: [49.0520, -122.8250],
    amenities: [
      { id: "p1-a1", name: "Crescent Park", type: "park", coordinates: [49.0560, -122.8210], distance: "0.5 km" },
      { id: "p1-a2", name: "Elgin Park Secondary School", type: "school", coordinates: [49.0510, -122.8220], distance: "0.3 km" },
      { id: "p1-a3", name: "Redwood Park", type: "park", coordinates: [49.0535, -122.8285], distance: "0.4 km" },
      { id: "p1-a4", name: "Chevron Gas Station", type: "fuel", coordinates: [49.0490, -122.8290], distance: "0.6 km" },
      { id: "p1-a5", name: "Crescent Beach Bistro", type: "restaurant", coordinates: [49.0550, -122.8300], distance: "0.7 km" }
    ]
  },
  {
    id: "prop-2",
    name: "The Timberline Loft",
    price: 1250000, // $1.25M
    location: "Guildford",
    address: "15152 104 Ave, Surrey, BC V3R 0S7",
    type: "apartment",
    beds: 2,
    baths: 2,
    sqft: 1850,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    description: "This premium double-story penthouse features beautiful wooden frames, high-quality floors, and large windows that offer amazing views of Surrey's green tree tops.",
    featured: true,
    coordinates: [49.1892, -122.7996],
    amenities: [
      { id: "p2-a1", name: "Surrey Memorial Hospital", type: "hospital", coordinates: [49.1865, -122.8020], distance: "0.5 km" },
      { id: "p2-a2", name: "Guildford Park Secondary School", type: "school", coordinates: [49.1920, -122.7960], distance: "0.6 km" },
      { id: "p2-a3", name: "Green Timbers Urban Forest", type: "park", coordinates: [49.1875, -122.7945], distance: "0.3 km" },
      { id: "p2-a4", name: "Shell Gas Station", type: "fuel", coordinates: [49.1905, -122.8010], distance: "0.2 km" },
      { id: "p2-a5", name: "Bear Creek Park", type: "park", coordinates: [49.1750, -122.8100], distance: "1.2 km" }
    ]
  },
  {
    id: "prop-3",
    name: "The Crestview Estate",
    price: 4500000, // $4.5M
    location: "Cloverdale",
    address: "17750 Highway 10, Surrey, BC V3S 1C7",
    type: "villa",
    beds: 6,
    baths: 8,
    sqft: 9400,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    description: "A large, modern home located in a secure VIP area of Cloverdale. It features high concrete walls, sliding glass doors, and a private basement room for art displays.",
    featured: true,
    coordinates: [49.1221, -122.7347],
    amenities: [
      { id: "p3-a1", name: "Cloverdale Athletic Park", type: "park", coordinates: [49.1260, -122.7325], distance: "0.4 km" },
      { id: "p3-a2", name: "Kwantlen Polytechnic University (KPU)", type: "school", coordinates: [49.1250, -122.7370], distance: "0.5 km" },
      { id: "p3-a3", name: "Willowbrook Shopping Centre", type: "mall", coordinates: [49.1165, -122.7315], distance: "1.4 km" },
      { id: "p3-a4", name: "Cloverdale Youth Park", type: "park", coordinates: [49.1200, -122.7330], distance: "0.3 km" },
      { id: "p3-a5", name: "The Hawthorne Beer House", type: "restaurant", coordinates: [49.1225, -122.7395], distance: "0.7 km" }
    ]
  },
  {
    id: "prop-4",
    name: "The Obsidian Penthouse",
    price: 2150000, // $2.15M
    location: "Whalley",
    address: "13485 Central Ave, Surrey, BC V3T 0M7",
    type: "apartment",
    beds: 3,
    baths: 3.5,
    sqft: 3100,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    description: "A beautiful luxury apartment featuring high-quality black tiles, steel fittings, and wooden floors. It offers great views over the center of Surrey.",
    featured: false,
    coordinates: [49.1889, -122.8492],
    amenities: [
      { id: "p4-a1", name: "Central City Shopping Centre", type: "mall", coordinates: [49.1898, -122.8480], distance: "1.1 km" },
      { id: "p4-a2", name: "Simon Fraser University (Surrey)", type: "school", coordinates: [49.1885, -122.8475], distance: "0.4 km" },
      { id: "p4-a3", name: "City Centre Library", type: "mall", coordinates: [49.1905, -122.8495], distance: "0.2 km" },
      { id: "p4-a4", name: "Esso Gas Station", type: "fuel", coordinates: [49.1870, -122.8465], distance: "0.3 km" },
      { id: "p4-a5", name: "Surrey Memorial Hospital", type: "hospital", coordinates: [49.1825, -122.8420], distance: "0.5 km" }
    ]
  },
  {
    id: "prop-5",
    name: "Sunset Ridge Manor",
    price: 2800000, // $2.8M
    location: "Fleetwood",
    address: "8555 160 St, Surrey, BC V4N 1G3",
    type: "villa",
    beds: 4,
    baths: 5,
    sqft: 5200,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop",
    description: "A spacious modern home in Fleetwood with beautiful views of Surrey. It features a clean box-like design with soft limestone details inside.",
    featured: false,
    coordinates: [49.1433, -122.7921],
    amenities: [
      { id: "p5-a1", name: "Fleetwood Park", type: "park", coordinates: [49.1415, -122.7945], distance: "0.3 km" },
      { id: "p5-a2", name: "Fleetwood Park Secondary School", type: "school", coordinates: [49.1465, -122.7885], distance: "0.6 km" },
      { id: "p5-a3", name: "Chevron Gas Station", type: "fuel", coordinates: [49.1450, -122.7950], distance: "0.4 km" },
      { id: "p5-a4", name: "Fleetwood Community Centre", type: "mall", coordinates: [49.1385, -122.7915], distance: "0.7 km" },
      { id: "p5-a5", name: "Edith + Arthur Public House", type: "restaurant", coordinates: [49.1420, -122.7870], distance: "0.6 km" }
    ]
  },
  {
    id: "prop-6",
    name: "The Zenith Oceanview Plot",
    price: 950000, // $950K
    location: "South Surrey",
    address: "13120 Crescent Road, Surrey, BC V4P 1M5",
    type: "plot",
    beds: 0,
    baths: 0,
    sqft: 10890, // 1/4 Acre
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    description: "A beautiful plot of land located right next to Crescent Road. It is ready for building and comes with pre-approved design plans for a modern home.",
    featured: false,
    coordinates: [49.0580, -122.8180],
    amenities: [
      { id: "p6-a1", name: "Crescent Beach Park", type: "park", coordinates: [49.0541, -122.8195], distance: "0.4 km" },
      { id: "p6-a2", name: "Simon Fraser University", type: "school", coordinates: [49.0620, -122.8110], distance: "0.9 km" },
      { id: "p6-a3", name: "Ocean Park Shopping Centre", type: "mall", coordinates: [49.0550, -122.8190], distance: "0.3 km" },
      { id: "p6-a4", name: "Chevron Gas Station", type: "fuel", coordinates: [49.0510, -122.8180], distance: "0.8 km" },
      { id: "p6-a5", name: "Crescent Beach Marina", type: "restaurant", coordinates: [49.0645, -122.8210], distance: "0.9 km" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Adam & Sarah Somani",
    role: "Acquired The Glass Pavilion",
    quote: "Hassan Kothiwala works very professionally and carefully. He listened to exactly what we wanted and helped us find the perfect home without any pressure.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: "test-2",
    name: "Vikram Sen",
    role: "Sold South Surrey Penthouse",
    quote: "His presentation of our property was clean and beautiful. He found the right buyers quickly, and we sold our penthouse fast and at a great price.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: "test-3",
    name: "Dr. Rohan Kapur",
    role: "Acquired Guildford Duplex",
    quote: "Buying our home through Hassan Kothiwala was very simple, clear, and easy. He is a great negotiator and kept everything private and professional.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop"
  }
];

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: "neigh-1",
    name: "Guildford",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600&auto=format&fit=crop",
    description: "A popular residential area in Surrey with modern apartment buildings, easy transport links, good schools, and top hospitals nearby.",
    avgPrice: "$1.2M"
  },
  {
    id: "neigh-2",
    name: "Fleetwood",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=600&auto=format&fit=crop",
    description: "A well-planned area in the center of Surrey. It is a quiet, family-friendly neighborhood with clean parks and good roads.",
    avgPrice: "$950K"
  },
  {
    id: "neigh-3",
    name: "South Surrey",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600&auto=format&fit=crop",
    description: "A beautiful, green area near Crescent Beach. It is one of Surrey's best locations for building private villas close to nature.",
    avgPrice: "$1.8M"
  },
  {
    id: "neigh-4",
    name: "Cloverdale",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop",
    description: "A famous and premium residential area in Surrey, known for its open green grounds, walking paths, and beautiful private houses.",
    avgPrice: "$2.2M"
  },
  {
    id: "neigh-5",
    name: "Whalley",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=600&auto=format&fit=crop",
    description: "A lively area in the center of Surrey with many markets and shops. It is popular for professionals who want to live in modern apartments close to everything.",
    avgPrice: "$1.1M"
  },
  {
    id: "neigh-6",
    name: "Newton",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600&auto=format&fit=crop",
    description: "A well-established neighborhood with tree-lined streets, shopping malls, modern flats, and great public facilities.",
    avgPrice: "$1.4M"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    name: "Hassan Kothiwala",
    role: "Founder & Managing Partner",
    image: hassanPhoto,
    bio: "Hassan leads the firm and helps clients buy and sell properties. He specializes in private and confidential deals in BC."
  },
  {
    id: "team-2",
    name: "Devendra Mehta",
    role: "Partner & Architectural Relations",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    bio: "Devendra has a deep knowledge of design history. He carefully checks the quality, layout, and style of every property we sell."
  },
  {
    id: "team-3",
    name: "Priyah Sen",
    role: "Director of Acquisitions",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    bio: "Priyah manages property valuations and legal checks to make sure every purchase is safe and secure for our clients."
  }
];
