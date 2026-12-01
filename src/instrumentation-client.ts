import { initBotId } from "botid/client/core";

initBotId({
  protect: [
    {
      path: "/api/contact/verify",
      method: "POST",
    },
  ],
});
