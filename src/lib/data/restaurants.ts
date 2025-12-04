// =============================================================================
// Mock Restaurant Data
// Production-ready sample data for the booking agent demo
// =============================================================================

import { Restaurant, Booking, TimeSlot } from "../types";

export const RESTAURANTS: Restaurant[] = [
  {
    id: "rest_001",
    name: "La Trattoria Bella",
    cuisine: "italian",
    priceRange: "$$$",
    rating: 4.7,
    address: "123 Main Street, Downtown",
    phone: "(555) 123-4567",
    openingHours: {
      monday: { open: "11:00", close: "22:00" },
      tuesday: { open: "11:00", close: "22:00" },
      wednesday: { open: "11:00", close: "22:00" },
      thursday: { open: "11:00", close: "23:00" },
      friday: { open: "11:00", close: "23:00" },
      saturday: { open: "10:00", close: "23:00" },
      sunday: { open: "10:00", close: "21:00" },
    },
    capacity: 80,
    dietaryOptions: ["vegetarian", "vegan", "gluten-free"],
    features: ["Private dining room", "Wine cellar", "Outdoor seating"],
    imageUrl: "/images/trattoria.jpg",
  },
  {
    id: "rest_002",
    name: "Sakura Japanese Kitchen",
    cuisine: "japanese",
    priceRange: "$$$$",
    rating: 4.9,
    address: "456 Oak Avenue, Midtown",
    phone: "(555) 234-5678",
    openingHours: {
      monday: null, // Closed on Mondays
      tuesday: { open: "17:00", close: "22:00" },
      wednesday: { open: "17:00", close: "22:00" },
      thursday: { open: "17:00", close: "22:00" },
      friday: { open: "17:00", close: "23:00" },
      saturday: { open: "12:00", close: "23:00" },
      sunday: { open: "12:00", close: "21:00" },
    },
    capacity: 45,
    dietaryOptions: ["vegetarian", "gluten-free"],
    features: ["Omakase counter", "Private tatami room", "Sake bar"],
    imageUrl: "/images/sakura.jpg",
  },
  {
    id: "rest_003",
    name: "El Mariachi Cantina",
    cuisine: "mexican",
    priceRange: "$$",
    rating: 4.5,
    address: "789 Elm Street, Westside",
    phone: "(555) 345-6789",
    openingHours: {
      monday: { open: "11:00", close: "22:00" },
      tuesday: { open: "11:00", close: "22:00" },
      wednesday: { open: "11:00", close: "22:00" },
      thursday: { open: "11:00", close: "23:00" },
      friday: { open: "11:00", close: "00:00" },
      saturday: { open: "10:00", close: "00:00" },
      sunday: { open: "10:00", close: "22:00" },
    },
    capacity: 120,
    dietaryOptions: ["vegetarian", "vegan", "gluten-free"],
    features: ["Live mariachi", "Rooftop bar", "Family-friendly"],
    imageUrl: "/images/mariachi.jpg",
  },
  {
    id: "rest_004",
    name: "Spice Palace",
    cuisine: "indian",
    priceRange: "$$",
    rating: 4.6,
    address: "321 Pine Road, Eastside",
    phone: "(555) 456-7890",
    openingHours: {
      monday: { open: "11:30", close: "22:00" },
      tuesday: { open: "11:30", close: "22:00" },
      wednesday: { open: "11:30", close: "22:00" },
      thursday: { open: "11:30", close: "22:00" },
      friday: { open: "11:30", close: "23:00" },
      saturday: { open: "11:00", close: "23:00" },
      sunday: { open: "11:00", close: "22:00" },
    },
    capacity: 90,
    dietaryOptions: ["vegetarian", "vegan", "halal", "gluten-free"],
    features: ["Lunch buffet", "Tandoor oven", "Private events"],
    imageUrl: "/images/spice-palace.jpg",
  },
  {
    id: "rest_005",
    name: "Golden Dragon",
    cuisine: "chinese",
    priceRange: "$$",
    rating: 4.4,
    address: "567 Maple Lane, Chinatown",
    phone: "(555) 567-8901",
    openingHours: {
      monday: { open: "11:00", close: "22:30" },
      tuesday: { open: "11:00", close: "22:30" },
      wednesday: { open: "11:00", close: "22:30" },
      thursday: { open: "11:00", close: "22:30" },
      friday: { open: "11:00", close: "23:30" },
      saturday: { open: "10:30", close: "23:30" },
      sunday: { open: "10:30", close: "22:00" },
    },
    capacity: 150,
    dietaryOptions: ["vegetarian", "vegan"],
    features: ["Dim sum", "Banquet hall", "Family-style seating"],
    imageUrl: "/images/golden-dragon.jpg",
  },
  {
    id: "rest_006",
    name: "Le Petit Bistro",
    cuisine: "french",
    priceRange: "$$$$",
    rating: 4.8,
    address: "890 Boulevard Street, Uptown",
    phone: "(555) 678-9012",
    openingHours: {
      monday: null,
      tuesday: { open: "18:00", close: "22:00" },
      wednesday: { open: "18:00", close: "22:00" },
      thursday: { open: "18:00", close: "22:00" },
      friday: { open: "18:00", close: "23:00" },
      saturday: { open: "17:00", close: "23:00" },
      sunday: { open: "17:00", close: "21:00" },
    },
    capacity: 40,
    dietaryOptions: ["vegetarian", "gluten-free"],
    features: ["Tasting menu", "Wine pairing", "Chef's table"],
    imageUrl: "/images/petit-bistro.jpg",
  },
  {
    id: "rest_007",
    name: "The American Grill",
    cuisine: "american",
    priceRange: "$$",
    rating: 4.3,
    address: "234 Broadway, Downtown",
    phone: "(555) 789-0123",
    openingHours: {
      monday: { open: "11:00", close: "23:00" },
      tuesday: { open: "11:00", close: "23:00" },
      wednesday: { open: "11:00", close: "23:00" },
      thursday: { open: "11:00", close: "23:00" },
      friday: { open: "11:00", close: "00:00" },
      saturday: { open: "10:00", close: "00:00" },
      sunday: { open: "10:00", close: "22:00" },
    },
    capacity: 200,
    dietaryOptions: ["vegetarian", "gluten-free"],
    features: ["Sports bar", "Outdoor patio", "Kids menu"],
    imageUrl: "/images/american-grill.jpg",
  },
  {
    id: "rest_008",
    name: "Thai Orchid",
    cuisine: "thai",
    priceRange: "$$",
    rating: 4.5,
    address: "456 River Road, Riverside",
    phone: "(555) 890-1234",
    openingHours: {
      monday: { open: "11:30", close: "21:30" },
      tuesday: { open: "11:30", close: "21:30" },
      wednesday: { open: "11:30", close: "21:30" },
      thursday: { open: "11:30", close: "22:00" },
      friday: { open: "11:30", close: "22:30" },
      saturday: { open: "12:00", close: "22:30" },
      sunday: { open: "12:00", close: "21:00" },
    },
    capacity: 65,
    dietaryOptions: ["vegetarian", "vegan", "gluten-free", "nut-free"],
    features: ["Fresh curry paste", "Waterfront view", "Cooking classes"],
    imageUrl: "/images/thai-orchid.jpg",
  },
  {
    id: "rest_009",
    name: "Olive & Vine",
    cuisine: "mediterranean",
    priceRange: "$$$",
    rating: 4.6,
    address: "678 Garden Way, Hillside",
    phone: "(555) 901-2345",
    openingHours: {
      monday: { open: "17:00", close: "22:00" },
      tuesday: { open: "17:00", close: "22:00" },
      wednesday: { open: "17:00", close: "22:00" },
      thursday: { open: "17:00", close: "22:00" },
      friday: { open: "17:00", close: "23:00" },
      saturday: { open: "11:00", close: "23:00" },
      sunday: { open: "11:00", close: "21:00" },
    },
    capacity: 70,
    dietaryOptions: ["vegetarian", "vegan", "gluten-free", "dairy-free"],
    features: ["Wood-fired grill", "Garden terrace", "Mezze platters"],
    imageUrl: "/images/olive-vine.jpg",
  },
  {
    id: "rest_010",
    name: "Seoul Kitchen",
    cuisine: "korean",
    priceRange: "$$",
    rating: 4.7,
    address: "901 Pacific Avenue, K-Town",
    phone: "(555) 012-3456",
    openingHours: {
      monday: { open: "11:00", close: "22:00" },
      tuesday: { open: "11:00", close: "22:00" },
      wednesday: { open: "11:00", close: "22:00" },
      thursday: { open: "11:00", close: "23:00" },
      friday: { open: "11:00", close: "00:00" },
      saturday: { open: "11:00", close: "00:00" },
      sunday: { open: "12:00", close: "22:00" },
    },
    capacity: 85,
    dietaryOptions: ["vegetarian", "vegan", "gluten-free"],
    features: ["BBQ grills at table", "Private karaoke rooms", "Soju bar"],
    imageUrl: "/images/seoul-kitchen.jpg",
  },
];

// In-memory booking store (would be a database in production)
export const bookings: Map<string, Booking> = new Map();

// Generate time slots for a restaurant
export function generateTimeSlots(
  restaurantId: string,
  date: string
): TimeSlot[] {
  const restaurant = RESTAURANTS.find((r) => r.id === restaurantId);
  if (!restaurant) return [];

  const dayOfWeek = new Date(date)
    .toLocaleDateString("en-US", { weekday: "lowercase" })
    .toLowerCase();
  const hours = restaurant.openingHours[dayOfWeek as keyof typeof restaurant.openingHours];

  if (!hours) return []; // Restaurant closed

  const slots: TimeSlot[] = [];
  const [openHour, openMin] = hours.open.split(":").map(Number);
  const [closeHour] = hours.close.split(":").map(Number);

  // Generate 30-minute time slots
  for (let hour = openHour; hour < closeHour; hour++) {
    for (const min of [0, 30]) {
      if (hour === openHour && min < openMin) continue;

      const time = `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;

      // Simulate varying availability (random for demo)
      const baseCapacity = Math.floor(restaurant.capacity / 4);
      const bookedCount = Math.floor(Math.random() * baseCapacity);
      const remaining = baseCapacity - bookedCount;

      slots.push({
        time,
        available: remaining > 0,
        remainingCapacity: remaining,
      });
    }
  }

  return slots;
}

// Get restaurant by ID
export function getRestaurantById(id: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.id === id);
}

// Search restaurants with filters
export function searchRestaurants(filters: {
  cuisine?: string;
  priceRange?: string;
  dietaryRestrictions?: string[];
  minRating?: number;
  partySize?: number;
}): Restaurant[] {
  return RESTAURANTS.filter((restaurant) => {
    if (filters.cuisine && restaurant.cuisine !== filters.cuisine) {
      return false;
    }
    if (filters.priceRange && restaurant.priceRange !== filters.priceRange) {
      return false;
    }
    if (filters.minRating && restaurant.rating < filters.minRating) {
      return false;
    }
    if (filters.partySize && restaurant.capacity < filters.partySize) {
      return false;
    }
    if (filters.dietaryRestrictions && filters.dietaryRestrictions.length > 0) {
      const hasAllRestrictions = filters.dietaryRestrictions.every((restriction) =>
        restaurant.dietaryOptions.includes(restriction as any)
      );
      if (!hasAllRestrictions) return false;
    }
    return true;
  });
}
