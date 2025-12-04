// =============================================================================
// Restaurant Booking Agent - Type Definitions
// Following Anthropic Best Practices for structured data
// =============================================================================

// -----------------------------------------------------------------------------
// Restaurant Types
// -----------------------------------------------------------------------------

export interface Restaurant {
  id: string;
  name: string;
  cuisine: CuisineType;
  priceRange: PriceRange;
  rating: number;
  address: string;
  phone: string;
  openingHours: OpeningHours;
  capacity: number;
  dietaryOptions: DietaryOption[];
  features: string[];
  imageUrl?: string;
}

export type CuisineType =
  | "italian"
  | "japanese"
  | "mexican"
  | "indian"
  | "chinese"
  | "french"
  | "american"
  | "thai"
  | "mediterranean"
  | "korean";

export type PriceRange = "$" | "$$" | "$$$" | "$$$$";

export type DietaryOption =
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "halal"
  | "kosher"
  | "nut-free"
  | "dairy-free";

export interface OpeningHours {
  [day: string]: { open: string; close: string } | null;
}

// -----------------------------------------------------------------------------
// Booking Types
// -----------------------------------------------------------------------------

export interface Booking {
  id: string;
  confirmationNumber: string;
  restaurantId: string;
  restaurantName: string;
  date: string; // ISO format YYYY-MM-DD
  time: string; // HH:MM format
  partySize: number;
  customer: CustomerInfo;
  specialRequests?: string;
  dietaryRestrictions: DietaryOption[];
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus =
  | "confirmed"
  | "pending"
  | "cancelled"
  | "completed"
  | "no-show";

export interface CustomerInfo {
  name: string;
  email: string;
  phone?: string;
}

// -----------------------------------------------------------------------------
// Availability Types
// -----------------------------------------------------------------------------

export interface TimeSlot {
  time: string;
  available: boolean;
  remainingCapacity: number;
}

export interface DayAvailability {
  date: string;
  timeSlots: TimeSlot[];
}

export interface RestaurantAvailability {
  restaurantId: string;
  restaurantName: string;
  availability: DayAvailability[];
}

// -----------------------------------------------------------------------------
// Search Types
// -----------------------------------------------------------------------------

export interface SearchFilters {
  location?: string;
  cuisine?: CuisineType;
  date: string;
  time?: string;
  partySize: number;
  priceRange?: PriceRange;
  dietaryRestrictions?: DietaryOption[];
  minRating?: number;
}

export interface SearchResult {
  restaurant: Restaurant;
  availableTimeSlots: string[];
  distance?: number;
  matchScore: number;
}

// -----------------------------------------------------------------------------
// API Response Types (Following Anthropic's structured error pattern)
// -----------------------------------------------------------------------------

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  metadata: ResponseMetadata;
}

export interface ApiError {
  code: ErrorCode;
  message: string;
  details?: Record<string, unknown>;
  recoverable: boolean;
  suggestedAction?: string;
}

export type ErrorCode =
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "AVAILABILITY_ERROR"
  | "BOOKING_CONFLICT"
  | "CAPACITY_EXCEEDED"
  | "CANCELLATION_POLICY_VIOLATION"
  | "UNAUTHORIZED"
  | "INTERNAL_ERROR";

export interface ResponseMetadata {
  operationId: string;
  timestamp: string;
  processingTimeMs?: number;
}

// -----------------------------------------------------------------------------
// Agent Types
// -----------------------------------------------------------------------------

export type AgentType =
  | "orchestrator"
  | "search"
  | "booking"
  | "cancellation"
  | "support";

export interface AgentContext {
  sessionId: string;
  conversationHistory: ConversationMessage[];
  currentBooking?: Partial<Booking>;
  searchResults?: SearchResult[];
}

export interface ConversationMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  toolCalls?: ToolCall[];
}

export interface ToolCall {
  id: string;
  name: string;
  input: Record<string, unknown>;
  output?: Record<string, unknown>;
}

// -----------------------------------------------------------------------------
// Tool Input/Output Types
// -----------------------------------------------------------------------------

export interface SearchRestaurantsInput {
  location?: string;
  cuisineType?: CuisineType;
  date: string;
  time?: string;
  partySize: number;
  priceRange?: PriceRange;
  dietaryRestrictions?: DietaryOption[];
}

export interface CreateBookingInput {
  restaurantId: string;
  date: string;
  time: string;
  partySize: number;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  specialRequests?: string;
  dietaryRestrictions?: DietaryOption[];
}

export interface ModifyBookingInput {
  confirmationNumber: string;
  newTime?: string;
  newPartySize?: number;
  specialRequests?: string;
  reason: string;
}

export interface CancelBookingInput {
  confirmationNumber: string;
  cancellationReason: string;
  sendConfirmationEmail?: boolean;
}

export interface GetBookingInput {
  confirmationNumber?: string;
  customerEmail?: string;
}
