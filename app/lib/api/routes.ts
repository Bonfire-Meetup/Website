export const API_ROUTES = {
  ADMIN: {
    CONTACT_SUBMISSIONS: "/api/v1/admin/contact-submissions",
    SURVEY_RESPONSES: "/api/v1/admin/survey-responses",
    TALK_PROPOSALS: "/api/v1/admin/talk-proposals",
  },
  AUTH: {
    BASE: "/api/v1/auth",
    CHALLENGES: "/api/v1/auth/challenges",
    REVOKE: "/api/v1/auth/revoke",
    TOKEN: "/api/v1/auth/token",
    PASSKEY: {
      REGISTER_OPTIONS: "/api/v1/auth/passkey/register/options",
      REGISTER_VERIFY: "/api/v1/auth/passkey/register/verify",
      AUTHENTICATE_OPTIONS: "/api/v1/auth/passkey/authenticate/options",
      AUTHENTICATE_VERIFY: "/api/v1/auth/passkey/authenticate/verify",
    },
  },
  JWKS: "/.well-known/jwks.json",
  CONTACT_MESSAGES: "/api/v1/contact-messages",
  CSRF: "/api/v1/csrf",
  CHECK_IN: {
    BASE: "/api/v1/check-ins",
    LOOKUP: "/api/v1/check-ins/lookup",
    VERIFY: "/api/v1/check-ins/verify",
  },
  RECORDINGS: {
    BASE: "/api/v1/recordings",
    FACETS: "/api/v1/recordings/facets",
    ITEM: (shortId: string) => `/api/v1/recordings/${shortId}`,
  },
  TALK_PROPOSALS: "/api/v1/talk-proposals",
  ME: {
    AUTH_ATTEMPTS: "/api/v1/me/auth-attempts",
    BASE: "/api/v1/me",
    DELETION_CHALLENGES: "/api/v1/me/deletion-challenges",
    PASSKEYS: "/api/v1/me/passkeys",
    PASSKEY: (id: string) => `/api/v1/me/passkeys/${id}`,
    PREFERENCES: "/api/v1/me/preferences",
    SUBSCRIPTION: "/api/v1/me/subscription",
    SUBSCRIPTION_CHECKOUT: "/api/v1/me/subscription/checkout",
    SUBSCRIPTION_PORTAL: "/api/v1/me/subscription/portal",
    SUBSCRIPTION_SYNC: "/api/v1/me/subscription/sync",
  },
  NEWSLETTER: {
    SUBSCRIPTIONS: "/api/v1/newsletters/subscriptions",
    LIST: "/api/v1/newsletters",
    SENDS: (slug: string) => `/api/v1/newsletters/${slug}/sends`,
    AUDIENCE_COUNTS: "/api/v1/newsletters/audience/counts",
    ITEM: (slug: string) => `/api/v1/newsletters/${slug}`,
  },
  VIDEO: {
    BOOSTS: (id: string) => `/api/v1/videos/${id}/boosts`,
    BOOSTS_PATTERN: "/api/v1/videos/*/boosts",
    LIKES: (id: string) => `/api/v1/videos/${id}/likes`,
    LIKES_PATTERN: "/api/v1/videos/*/likes",
  },
  USERS: {
    PROFILE: (id: string) => `/api/v1/users/${id}`,
    BOOSTS: (userId = "me") => `/api/v1/users/${userId}/boosts`,
    WATCHLIST: (userId = "me") => `/api/v1/users/${userId}/watchlist`,
    WATCHLIST_VIDEO: (videoId: string, userId = "me") =>
      `/api/v1/users/${userId}/watchlist/${videoId}`,
    CHECK_IN: (userId = "me") => `/api/v1/users/${userId}/check-ins`,
    ME: {
      BOOSTS: "/api/v1/users/me/boosts",
      WATCHLIST: "/api/v1/users/me/watchlist",
      WATCHLIST_VIDEO: (videoId: string) => `/api/v1/users/me/watchlist/${videoId}`,
      CHECK_IN: "/api/v1/users/me/check-ins",
    },
  },
  EVENTS: {
    LIST: "/api/v1/events",
    ITEM: (eventId: string) => `/api/v1/events/${eventId}`,
    RSVPS: (eventId: string) => `/api/v1/events/${eventId}/rsvps`,
    RSVPS_PATTERN: "/api/v1/events/*/rsvps",
    QUESTIONS: (eventId: string) => `/api/v1/events/${eventId}/questions`,
    QUESTIONS_PATTERN: "/api/v1/events/*/questions",
    QUESTION: (eventId: string, questionId: string) =>
      `/api/v1/events/${eventId}/questions/${questionId}`,
    QUESTION_PATTERN: "/api/v1/events/*/questions/*",
    QUESTION_BOOSTS: (eventId: string, questionId: string) =>
      `/api/v1/events/${eventId}/questions/${questionId}/boosts`,
    QUESTION_BOOSTS_PATTERN: "/api/v1/events/*/questions/*/boosts",
    SURVEY_RESPONSES: (eventId: string) => `/api/v1/events/${eventId}/survey-responses`,
    SURVEY_RESPONSES_PATTERN: "/api/v1/events/*/survey-responses",
  },
  PHOTOS: {
    ALBUMS: "/api/v1/photos/albums",
    ALBUM: (album: string) => `/api/v1/photos/albums/${album}`,
  },
  SPEAKERS: {
    LIST: "/api/v1/speakers",
    ITEM: (slug: string) => `/api/v1/speakers/${slug}`,
  },
  STRIPE: {
    WEBHOOKS: "/api/v1/stripe/webhooks",
  },
} as const;
