import { initBotId } from "botid/client/core";

import { API_ROUTES } from "./app/lib/api/routes";

initBotId({
  protect: [
    { method: "GET", path: API_ROUTES.VIDEO.LIKES_PATTERN },
    { method: "POST", path: API_ROUTES.VIDEO.LIKES_PATTERN },
    { method: "DELETE", path: API_ROUTES.VIDEO.LIKES_PATTERN },
    { method: "GET", path: API_ROUTES.VIDEO.BOOSTS_PATTERN },
    { method: "POST", path: API_ROUTES.VIDEO.BOOSTS_PATTERN },
    { method: "DELETE", path: API_ROUTES.VIDEO.BOOSTS_PATTERN },
    { method: "POST", path: API_ROUTES.AUTH.CHALLENGES },
    { method: "POST", path: API_ROUTES.AUTH.TOKEN },
    { method: "GET", path: API_ROUTES.ME.BASE },
    { method: "GET", path: API_ROUTES.USERS.ME.BOOSTS },
    { method: "GET", path: API_ROUTES.ME.AUTH_ATTEMPTS },
    { method: "PATCH", path: API_ROUTES.ME.PREFERENCES },
    { method: "POST", path: API_ROUTES.ME.DELETION_CHALLENGES },
    { method: "DELETE", path: API_ROUTES.ME.BASE },
    { method: "POST", path: API_ROUTES.NEWSLETTER.SUBSCRIPTIONS },
    { method: "POST", path: API_ROUTES.CONTACT_MESSAGES },
    { method: "POST", path: API_ROUTES.TALK_PROPOSALS },
    { method: "POST", path: API_ROUTES.EVENTS.SURVEY_RESPONSES_PATTERN },
  ],
});
