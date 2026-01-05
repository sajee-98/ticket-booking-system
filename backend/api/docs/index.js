import express from "express";

const router = express.Router();

const apiDocs = {
  name: "Ticket Booking System API",
  version: "1.0.0",
  description: "API documentation for the Ticket Booking System",
  baseUrl: "/api",
  endpoints: {
    auth: {
      signin: {
        path: "/auth/signin",
        method: "POST",
        description: "Authenticate user and get access token",
        requestBody: {
          email: "string",
          password: "string",
        },
        responses: {
          200: {
            message: "Login successful",
            token: "string",
            user: {
              id: "number",
              username: "string",
              email: "string",
              user_role:
                "enum('super_admin', 'admin', 'event_manager', 'student', 'guest', 'people', 'other')",
              is_banned: "boolean",
            },
          },
          401: { error: "Invalid credentials" },
          403: { error: "Account is banned" },
        },
      },
      signup: {
        path: "/auth/signup",
        method: "POST",
        description: "Register a new user",
        requestBody: {
          username: "string",
          email: "string",
          password: "string",
          user_role: "enum('student', 'guest', 'people', 'other')",
        },
        responses: {
          201: {
            message: "User created successfully",
            user: {
              id: "number",
              username: "string",
              email: "string",
              user_role: "string",
              created_at: "string (ISO datetime)",
            },
          },
          400: { error: "Invalid input or email/username already exists" },
        },
      },
    },
    events: {
      add: {
        path: "/events/add",
        method: "POST",
        description:
          "Create a new event (Requires admin or event_manager role)",
        requestBody: {
          event_name: "string",
          event_date: "string (ISO datetime)",
          location: "string",
          description: "string",
          ticket_count: "number",
          ticket_price: "number",
          including_taxes: "boolean",
          including_promos: "boolean",
        },
        responses: {
          201: {
            message: "Event created successfully",
            event: {
              id: "number",
              event_id: "string",
              event_name: "string",
              event_date: "string (ISO datetime)",
              location: "string",
              description: "string",
              ticket_count: "number",
              ticket_price: "number",
              including_taxes: "boolean",
              including_promos: "boolean",
              created_at: "string (ISO datetime)",
            },
          },
          400: { error: "Invalid input" },
          403: { error: "Insufficient permissions" },
        },
      },
      get: {
        path: "/events/get/:event_id",
        method: "GET",
        description: "Get event details by event_id",
        parameters: {
          event_id: "string (URL parameter)",
        },
        responses: {
          200: {
            event: {
              id: "number",
              event_id: "string",
              event_name: "string",
              event_date: "string (ISO datetime)",
              location: "string",
              description: "string",
              ticket_count: "number",
              ticket_price: "number",
              including_taxes: "boolean",
              including_promos: "boolean",
              created_at: "string (ISO datetime)",
              updated_at: "string (ISO datetime)",
            },
          },
          404: { error: "Event not found" },
        },
      },
      getAll: {
        path: "/events/get/all",
        method: "GET",
        description: "Get all events",
        responses: {
          200: {
            events: [
              {
                id: "number",
                event_id: "string",
                event_name: "string",
                event_date: "string (ISO datetime)",
                location: "string",
                description: "string",
                ticket_count: "number",
                ticket_price: "number",
                including_taxes: "boolean",
                including_promos: "boolean",
                created_at: "string (ISO datetime)",
                updated_at: "string (ISO datetime)",
              },
            ],
          },
        },
      },
      update: {
        path: "/events/update",
        method: "PUT",
        description:
          "Update event details (Requires admin or event_manager role)",
        requestBody: {
          event_id: "string",
          event_name: "string (optional)",
          event_date: "string (ISO datetime, optional)",
          location: "string (optional)",
          description: "string (optional)",
          ticket_count: "number (optional)",
          ticket_price: "number (optional)",
          including_taxes: "boolean (optional)",
          including_promos: "boolean (optional)",
        },
        responses: {
          200: { message: "Event updated successfully" },
          403: { error: "Insufficient permissions" },
          404: { error: "Event not found" },
        },
      },
      cancel: {
        path: "/events/cancel",
        method: "POST",
        description: "Cancel an event (Requires admin or event_manager role)",
        requestBody: {
          event_id: "string",
        },
        responses: {
          200: { message: "Event cancelled successfully" },
          403: { error: "Insufficient permissions" },
          404: { error: "Event not found" },
        },
      },
      delete: {
        path: "/events/delete",
        method: "DELETE",
        description: "Delete an event (Requires admin role)",
        parameters: {
          event_id: "string (query parameter)",
        },
        responses: {
          200: { message: "Event deleted successfully" },
          403: { error: "Insufficient permissions" },
          404: { error: "Event not found" },
        },
      },
    },
    promos: {
      create: {
        path: "/promos/create",
        method: "POST",
        description:
          "Create a promotional code for an event (Requires admin or event_manager role)",
        requestBody: {
          event_id: "string",
          promo_code: "string",
          discount_percentage: "number (0-100)",
          start_date: "string (ISO datetime)",
          end_date: "string (ISO datetime)",
          available_user_roles:
            "array of enum('super_admin', 'admin', 'event_manager', 'student', 'guest', 'people', 'other')",
          max_users: "number",
          max_uses_per_user: "number",
        },
        responses: {
          201: {
            message: "Promo code created successfully",
            promo: {
              id: "number",
              event_id: "string",
              promo_code: "string",
              discount_percentage: "number",
              start_date: "string (ISO datetime)",
              end_date: "string (ISO datetime)",
              available_user_roles: "array of string",
              max_users: "number",
              max_uses_per_user: "number",
              created_at: "string (ISO datetime)",
            },
          },
          400: { error: "Invalid input or promo code already exists" },
          403: { error: "Insufficient permissions" },
        },
      },
      verify: {
        path: "/promos/verify",
        method: "POST",
        description:
          "Verify if a promo code is valid for the current user and event",
        requestBody: {
          event_id: "string",
          promo_code: "string",
        },
        responses: {
          200: {
            valid: "boolean",
            discount_percentage: "number",
            message: "string",
          },
          400: { error: "Invalid promo code or expired" },
          403: { error: "Promo code not available for your user role" },
        },
      },
      update: {
        path: "/promos/update",
        method: "PUT",
        description:
          "Update promo code limits and roles (Requires admin or event_manager role)",
        requestBody: {
          promo_code: "string",
          max_users: "number (optional)",
          max_uses_per_user: "number (optional)",
          available_user_roles:
            "array of enum('super_admin', 'admin', 'event_manager', 'student', 'guest', 'people', 'other') (optional)",
        },
        responses: {
          200: {
            message: "Promo updated successfully",
            promo: {
              id: "number",
              event_id: "string",
              promo_code: "string",
              discount_percentage: "number",
              start_date: "string (ISO datetime)",
              end_date: "string (ISO datetime)",
              available_user_roles: "array of string",
              max_users: "number",
              max_uses_per_user: "number",
              created_at: "string (ISO datetime)",
              updated_at: "string (ISO datetime)",
            },
          },
          400: { error: "Invalid input" },
          403: { error: "Insufficient permissions" },
          404: { error: "Promo not found" },
        },
      },
    },
    booking: {
      add: {
        path: "/booking/add",
        method: "POST",
        description: "Create a new booking",
        requestBody: {
          event_id: "string",
          ticket_count: "number",
          promo_code: "string (optional)",
        },
        responses: {
          201: {
            message: "Booking created successfully",
            booking: {
              id: "number",
              event_id: "string",
              user_id: "number",
              ticket_count: "number",
              total_amount: "number",
              discount_applied: "number (optional)",
              promo_code: "string (optional)",
              status: "string",
              created_at: "string (ISO datetime)",
            },
          },
          400: { error: "Invalid input or insufficient tickets available" },
          404: { error: "Event not found" },
          403: { error: "Promo code not available for your user role" },
        },
      },
    },
    profile: {
      get: {
        path: "/profile/get",
        method: "GET",
        description: "Get user profile details",
        parameters: {
          user_id: "number (query parameter, optional)",
        },
        responses: {
          200: {
            profile: {
              id: "number",
              username: "string",
              email: "string",
              user_role: "string",
              is_banned: "boolean",
              created_at: "string (ISO datetime)",
              updated_at: "string (ISO datetime)",
            },
          },
          404: { error: "Profile not found" },
        },
      },
      update: {
        path: "/profile/update",
        method: "PUT",
        description: "Update user profile",
        requestBody: {
          username: "string (optional)",
          email: "string (optional)",
          password: "string (optional)",
        },
        responses: {
          200: { message: "Profile updated successfully" },
          400: { error: "Invalid input or email/username already exists" },
          404: { error: "Profile not found" },
        },
      },
      ban: {
        path: "/profile/ban",
        method: "POST",
        description: "Ban a user profile (Requires admin role)",
        requestBody: {
          user_id: "number",
        },
        responses: {
          200: { message: "Profile banned successfully" },
          403: { error: "Insufficient permissions" },
          404: { error: "Profile not found" },
        },
      },
      unban: {
        path: "/profile/unban",
        method: "POST",
        description: "Unban a user profile (Requires admin role)",
        requestBody: {
          user_id: "number",
        },
        responses: {
          200: { message: "Profile unbanned successfully" },
          403: { error: "Insufficient permissions" },
          404: { error: "Profile not found" },
        },
      },
    },
  },
};

router.all("/", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.json(apiDocs);
});

router.get("/docs.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.json(apiDocs);
});

export default router;
