export const hotel = {
  name: 'Avadh Ratna',
  tagline: 'Experience Luxury & Comfort',
  location: 'Lucknow, Uttar Pradesh',
  address: '12 Hazratganj Lane, Lucknow 226001',
  phone: '+91 522 400 2180',
  email: 'stay@avadhratna.com',
}

export const images = {
  hero: '/images/hotel-exterior-day-wide.jpg?v=4',
  heroWide: '/images/hotel-exterior-day-wide.jpg?v=4',
  lobby: '/images/hotel-exterior-day.jpg?v=4',
  about: '/images/hotel-exterior-day.jpg?v=4',
  aboutBanner: '/images/hotel-exterior-day-wide.jpg?v=4',
  hallway: '/images/pool-garden.jpg',
  corridor: '/images/pool-lounge.jpg',
  contactBg: '/images/hotel-exterior-day-wide.jpg?v=4',
}

function roomGallery(n, { skip = [] } = {}) {
  const base = `/images/rooms/room-${n}`
  const v = '?v=5'
  const skipSet = new Set(skip)
  // omit soft/blurry source shots from the detail gallery
  const files = ['cover.jpg', 'g1.jpg', 'g2.jpg', 'g3.jpg', 'g4.jpg', 'g5.jpg'].filter(
    (file) => !skipSet.has(file),
  )
  return {
    // landscape thumb for cards; full portrait stays in gallery
    image: `${base}/thumb.jpg${v}`,
    gallery: files.map((file) => `${base}/${file}${v}`),
  }
}

const baseFeatures = [
  { label: 'Comfort Bed', icon: 'bed' },
  { label: 'Room Service', icon: 'service' },
  { label: 'Free Wi-Fi', icon: 'wifi' },
  { label: 'Smart TV', icon: 'tv' },
  { label: 'Air Conditioning', icon: 'ac' },
  { label: 'Daily Housekeeping', icon: 'spa' },
]

export const rooms = [
  {
    id: 'room-1',
    name: 'Deluxe Room',
    short: 'Warm lighting and soft linen for a calm overnight stay.',
    description:
      'A serene deluxe room with plush bedding, warm ambient light, and thoughtful amenities — ideal for couples and quiet getaways.',
    price: 5500,
    rating: 4.7,
    size: '26 sq m',
    guests: 2,
    beds: '1 King Bed',
    amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
    featureIcons: baseFeatures,
    ...roomGallery(1, { skip: ['g4.jpg'] }),
  },
  {
    id: 'room-2',
    name: 'Premium Room',
    short: 'Spacious comfort with refined finishes and soft light.',
    description:
      'A premium room with extra space, refined wood details, and quiet lighting for longer, unhurried stays.',
    price: 6500,
    rating: 4.8,
    size: '30 sq m',
    guests: 2,
    beds: '1 King Bed',
    amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
    featureIcons: baseFeatures,
    ...roomGallery(2),
  },
  {
    id: 'room-3',
    name: 'Executive Room',
    short: 'Bright and polished — made for work-and-rest days.',
    description:
      'An executive-ready room with a clean layout, bright finishes, and everything you need for a comfortable business stay.',
    price: 7500,
    rating: 4.8,
    size: '32 sq m',
    guests: 2,
    beds: '1 King Bed',
    amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
    featureIcons: [
      ...baseFeatures.slice(0, 5),
      { label: 'Work Desk', icon: 'dining' },
    ],
    ...roomGallery(3),
  },
  {
    id: 'room-4',
    name: 'Classic Twin',
    short: 'Twin beds with calm tones for friends or family.',
    description:
      'A classic twin layout with soft linen, warm light, and a restful atmosphere for two guests travelling together.',
    price: 6000,
    rating: 4.7,
    size: '28 sq m',
    guests: 2,
    beds: '2 Twin Beds',
    amenities: ['Wi-Fi', 'TV', 'AC'],
    featureIcons: baseFeatures,
    ...roomGallery(4, { skip: ['g4.jpg'] }),
  },
  {
    id: 'room-5',
    name: 'Family Suite',
    short: 'Extra space for families who want to stay together.',
    description:
      'A family-friendly suite with more room to stretch out, soft lighting, and a welcoming layout for longer visits.',
    price: 9500,
    rating: 4.9,
    size: '42 sq m',
    guests: 4,
    beds: '1 King + Twin',
    amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
    featureIcons: [
      { label: 'Family Layout', icon: 'bed' },
      { label: 'Room Service', icon: 'service' },
      { label: 'Free Wi-Fi', icon: 'wifi' },
      { label: 'Smart TV', icon: 'tv' },
      { label: 'Air Conditioning', icon: 'ac' },
      { label: 'Lounge Seating', icon: 'sofa' },
    ],
    ...roomGallery(5),
  },
  {
    id: 'room-6',
    name: 'Luxury Suite',
    short: 'Our elevated suite with curated finishes and calm space.',
    description:
      'A luxury suite designed for celebrations and weekends that feel unhurried — curated textiles, soft light, and generous space.',
    price: 12000,
    rating: 4.9,
    size: '48 sq m',
    guests: 3,
    beds: '1 King Bed',
    amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
    featureIcons: [
      { label: 'King Bed', icon: 'bed' },
      { label: 'Room Service', icon: 'service' },
      { label: 'Free Wi-Fi', icon: 'wifi' },
      { label: 'Smart TV', icon: 'tv' },
      { label: 'Lounge Seating', icon: 'sofa' },
      { label: 'Welcome Amenity', icon: 'spa' },
    ],
    ...roomGallery(6),
  },
  {
    id: 'room-7',
    name: 'Royal Suite',
    short: 'Our signature stay — spacious, polished, and memorable.',
    description:
      'The signature royal suite at Avadh Ratna: open, carefully finished, and made for guests who want the fullest sense of comfort.',
    price: 15000,
    rating: 5.0,
    size: '58 sq m',
    guests: 4,
    beds: '1 King + Sofa',
    amenities: ['Wi-Fi', 'TV', 'AC', 'Mini Bar'],
    featureIcons: [
      { label: 'King Bed', icon: 'bed' },
      { label: 'Room Service', icon: 'service' },
      { label: 'Free Wi-Fi', icon: 'wifi' },
      { label: 'Smart TV', icon: 'tv' },
      { label: 'Lounge Seating', icon: 'sofa' },
      { label: 'Welcome Amenity', icon: 'spa' },
    ],
    ...roomGallery(7, { skip: ['g4.jpg'] }),
  },
]

export const aboutHighlights = [
  { title: 'Luxury Rooms', text: 'Seven thoughtfully designed rooms and suites.' },
  { title: 'Fine Dining', text: 'Seasonal plates in a calm, warm setting.' },
  { title: 'Attentive Care', text: 'Service that feels personal, never rushed.' },
  { title: 'Prime Location', text: 'Steps from the heart of Lucknow.' },
]

export function getRoomById(id) {
  return rooms.find((room) => room.id === id)
}

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
