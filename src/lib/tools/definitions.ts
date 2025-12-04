// =============================================================================
// Tool Definitions - Following Anthropic Best Practices
// Detailed descriptions, strict schemas, and clear input validation
// =============================================================================

import Anthropic from "@anthropic-ai/sdk";

// Type for tool definitions used by Anthropic SDK
export type ToolDefinition = Anthropic.Tool;

// -----------------------------------------------------------------------------
// SEARCH TOOLS (Read-only, safe operations)
// -----------------------------------------------------------------------------

export const searchRestaurantsTool: ToolDefinition = {
  name: "search_restaurants",
  description: `Search for available restaurants by location, cuisine type, party size, and preferred date/time.
Returns a list of restaurants with real-time availability, ratings, and features.
Supports filtering by dietary restrictions (vegetarian, vegan, gluten-free, halal, kosher, nut-free, dairy-free).
Results are ordered by rating and availability match.

Use this tool when the user wants to:
- Find restaurants for a specific date/time
- Browse restaurants by cuisine type
- Filter by dietary requirements
- Compare options before booking

Note: Some restaurants may be closed on certain days. Check the availability in results.`,
  input_schema: {
    type: "object" as const,
    properties: {
      location: {
        type: "string",
        description:
          "Location or area to search (e.g., 'downtown', 'midtown', 'westside'). Optional - defaults to all areas.",
      },
      cuisine_type: {
        type: "string",
        enum: [
          "italian",
          "japanese",
          "mexican",
          "indian",
          "chinese",
          "french",
          "american",
          "thai",
          "mediterranean",
          "korean",
        ],
        description:
          "Type of cuisine to filter by. Optional - returns all cuisines if not specified.",
      },
      date: {
        type: "string",
        description:
          "Reservation date in YYYY-MM-DD format. Required for availability check.",
        pattern: "^\\d{4}-\\d{2}-\\d{2}$",
      },
      time: {
        type: "string",
        description:
          "Preferred time in HH:MM format (24-hour). Optional - returns all available times if not specified.",
        pattern: "^([0-1][0-9]|2[0-3]):[0-5][0-9]$",
      },
      party_size: {
        type: "integer",
        description: "Number of guests (1-20). Required to check table availability.",
        minimum: 1,
        maximum: 20,
      },
      price_range: {
        type: "string",
        enum: ["$", "$$", "$$$", "$$$$"],
        description:
          "Price range filter. $ = budget, $$ = moderate, $$$ = upscale, $$$$ = fine dining.",
      },
      dietary_restrictions: {
        type: "array",
        items: {
          type: "string",
          enum: [
            "vegetarian",
            "vegan",
            "gluten-free",
            "halal",
            "kosher",
            "nut-free",
            "dairy-free",
          ],
        },
        description:
          "Array of dietary restrictions to filter by. Only shows restaurants that accommodate ALL specified restrictions.",
      },
    },
    required: ["date", "party_size"],
  },
};

export const getRestaurantDetailsTool: ToolDefinition = {
  name: "get_restaurant_details",
  description: `Retrieve complete details for a specific restaurant including menu highlights, full hours,
contact information, and all available features. Use this after search to provide users with
comprehensive information before they make a booking decision.

Returns:
- Full address and contact info
- Complete weekly hours schedule
- All dietary options supported
- Special features and amenities
- Current capacity information`,
  input_schema: {
    type: "object" as const,
    properties: {
      restaurant_id: {
        type: "string",
        description:
          "The unique restaurant identifier (e.g., 'rest_001'). Obtained from search results.",
      },
    },
    required: ["restaurant_id"],
  },
};

export const checkAvailabilityTool: ToolDefinition = {
  name: "check_availability",
  description: `Check real-time availability for a specific restaurant, date, time, and party size.
Use this to verify a time slot is still available before creating a booking.
Returns available time slots and remaining capacity.

Important: Availability can change between search and booking. Always verify before confirming.`,
  input_schema: {
    type: "object" as const,
    properties: {
      restaurant_id: {
        type: "string",
        description: "The unique restaurant identifier to check.",
      },
      date: {
        type: "string",
        description: "Date to check in YYYY-MM-DD format.",
        pattern: "^\\d{4}-\\d{2}-\\d{2}$",
      },
      time: {
        type: "string",
        description: "Specific time to verify in HH:MM format (24-hour).",
        pattern: "^([0-1][0-9]|2[0-3]):[0-5][0-9]$",
      },
      party_size: {
        type: "integer",
        description: "Number of guests to accommodate.",
        minimum: 1,
        maximum: 20,
      },
    },
    required: ["restaurant_id", "date", "time", "party_size"],
  },
};

// -----------------------------------------------------------------------------
// BOOKING TOOLS (Write operations - require validation)
// -----------------------------------------------------------------------------

export const createBookingTool: ToolDefinition = {
  name: "create_booking",
  description: `Create a new restaurant reservation. This is the main booking action.
Requires valid restaurant_id, date, time, party size, and customer contact information.

IMPORTANT: Always verify availability with check_availability before calling this tool.

Returns:
- Confirmation number (format: BOOK-XXXXXX)
- Complete reservation details
- Restaurant confirmation contact

The booking is immediately confirmed upon successful creation.
Customer will receive email confirmation at the provided address.`,
  input_schema: {
    type: "object" as const,
    properties: {
      restaurant_id: {
        type: "string",
        description: "Restaurant to book (from search or details).",
      },
      date: {
        type: "string",
        description: "Reservation date in YYYY-MM-DD format.",
        pattern: "^\\d{4}-\\d{2}-\\d{2}$",
      },
      time: {
        type: "string",
        description: "Reservation time in HH:MM format (24-hour).",
        pattern: "^([0-1][0-9]|2[0-3]):[0-5][0-9]$",
      },
      party_size: {
        type: "integer",
        description: "Number of guests (1-20).",
        minimum: 1,
        maximum: 20,
      },
      customer_name: {
        type: "string",
        description: "Full name for the reservation.",
        minLength: 2,
      },
      customer_email: {
        type: "string",
        description: "Email address for confirmation and communication.",
        format: "email",
      },
      customer_phone: {
        type: "string",
        description:
          "Phone number for restaurant to contact if needed. Optional but recommended.",
      },
      special_requests: {
        type: "string",
        description:
          "Any special requests (birthday, anniversary, seating preference, etc.). Max 500 characters.",
        maxLength: 500,
      },
      dietary_restrictions: {
        type: "array",
        items: {
          type: "string",
          enum: [
            "vegetarian",
            "vegan",
            "gluten-free",
            "halal",
            "kosher",
            "nut-free",
            "dairy-free",
          ],
        },
        description: "Dietary restrictions to note for the kitchen.",
      },
    },
    required: [
      "restaurant_id",
      "date",
      "time",
      "party_size",
      "customer_name",
      "customer_email",
    ],
  },
};

export const modifyBookingTool: ToolDefinition = {
  name: "modify_booking",
  description: `Modify an existing reservation. Can change time, party size, or special requests.
Cannot change the restaurant or date - for those changes, cancel and create new booking.

Requires confirmation number and a reason for the modification (for audit trail).
New time must be available - will verify before confirming change.`,
  input_schema: {
    type: "object" as const,
    properties: {
      confirmation_number: {
        type: "string",
        description: "The booking confirmation number (format: BOOK-XXXXXX).",
        pattern: "^BOOK-[A-Z0-9]{6}$",
      },
      new_time: {
        type: "string",
        description:
          "New reservation time in HH:MM format. Optional - only include if changing.",
        pattern: "^([0-1][0-9]|2[0-3]):[0-5][0-9]$",
      },
      new_party_size: {
        type: "integer",
        description:
          "New party size (1-20). Optional - only include if changing.",
        minimum: 1,
        maximum: 20,
      },
      special_requests: {
        type: "string",
        description:
          "Updated special requests. Replaces existing requests if provided.",
        maxLength: 500,
      },
      reason: {
        type: "string",
        description:
          "Reason for modification (required for records and restaurant notification).",
      },
    },
    required: ["confirmation_number", "reason"],
  },
};

// -----------------------------------------------------------------------------
// CANCELLATION TOOLS (Sensitive - may require approval in production)
// -----------------------------------------------------------------------------

export const cancelBookingTool: ToolDefinition = {
  name: "cancel_booking",
  description: `Cancel an existing reservation. Requires confirmation number and cancellation reason.

CANCELLATION POLICY:
- More than 24 hours before: Full cancellation, no penalty
- Less than 24 hours: Subject to restaurant policy (some may charge)
- No-show: May affect future booking privileges

Cancellation confirmation will be sent to the customer's email.
Restaurant will be notified immediately.`,
  input_schema: {
    type: "object" as const,
    properties: {
      confirmation_number: {
        type: "string",
        description: "The booking confirmation number to cancel.",
        pattern: "^BOOK-[A-Z0-9]{6}$",
      },
      cancellation_reason: {
        type: "string",
        description:
          "Reason for cancellation. Required for records and to process any refunds.",
      },
      send_confirmation_email: {
        type: "boolean",
        description: "Whether to send cancellation confirmation email. Defaults to true.",
        default: true,
      },
    },
    required: ["confirmation_number", "cancellation_reason"],
  },
};

// -----------------------------------------------------------------------------
// RETRIEVAL TOOLS (Read-only booking queries)
// -----------------------------------------------------------------------------

export const getBookingDetailsTool: ToolDefinition = {
  name: "get_booking_details",
  description: `Retrieve full details of an existing booking using confirmation number or customer email.
Use this to look up reservation information, verify booking status, or check details before modification.

Returns complete booking information including:
- Restaurant name and address
- Date, time, and party size
- Customer information
- Special requests and dietary notes
- Current booking status`,
  input_schema: {
    type: "object" as const,
    properties: {
      confirmation_number: {
        type: "string",
        description:
          "The booking confirmation number. Preferred lookup method.",
        pattern: "^BOOK-[A-Z0-9]{6}$",
      },
      customer_email: {
        type: "string",
        description:
          "Customer email to search bookings. Use if confirmation number unknown.",
        format: "email",
      },
    },
    // At least one is required - validated in handler
  },
};

export const listCustomerBookingsTool: ToolDefinition = {
  name: "list_customer_bookings",
  description: `List all bookings for a customer by email address.
Returns both upcoming and past reservations.
Useful for customers who want to see their booking history or find a specific reservation.`,
  input_schema: {
    type: "object" as const,
    properties: {
      customer_email: {
        type: "string",
        description: "Customer email to search for bookings.",
        format: "email",
      },
      include_past: {
        type: "boolean",
        description:
          "Whether to include past (completed/cancelled) bookings. Defaults to false.",
        default: false,
      },
    },
    required: ["customer_email"],
  },
};

// -----------------------------------------------------------------------------
// Tool Collections by Permission Level (Least-Privilege Principle)
// -----------------------------------------------------------------------------

// Orchestrator - read and route only
export const orchestratorTools: ToolDefinition[] = [
  searchRestaurantsTool,
  getBookingDetailsTool,
];

// Search Agent - read-only search operations
export const searchAgentTools: ToolDefinition[] = [
  searchRestaurantsTool,
  getRestaurantDetailsTool,
  checkAvailabilityTool,
];

// Booking Agent - can create and modify
export const bookingAgentTools: ToolDefinition[] = [
  createBookingTool,
  modifyBookingTool,
  checkAvailabilityTool,
  getRestaurantDetailsTool,
];

// Cancellation Agent - can cancel (sensitive)
export const cancellationAgentTools: ToolDefinition[] = [
  cancelBookingTool,
  getBookingDetailsTool,
];

// Full tool set for direct API access
export const allTools: ToolDefinition[] = [
  searchRestaurantsTool,
  getRestaurantDetailsTool,
  checkAvailabilityTool,
  createBookingTool,
  modifyBookingTool,
  cancelBookingTool,
  getBookingDetailsTool,
  listCustomerBookingsTool,
];
