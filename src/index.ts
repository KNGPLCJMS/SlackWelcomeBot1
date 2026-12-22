import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {

  // Respond to messages containing COYS
  app.message("COYS", async ({ message, say }) => {
    if (message.subtype === undefined) {
      await say("Did you mean COYG?");
    }
  });

  // TESTWSJ welcome message
  app.message("TESTWSJ", async ({ message, say, client }) => {
    if (message.subtype === undefined) {
      const response = await say(
        "Welcome to the channel, @TEST! Check the channel rules and guidelines in the canvas above and read pinned messages for important updates."
      );

      if (response.ts) {
        await client.reactions.add({
          channel: message.channel,
          name: "yay",
          timestamp: response.ts,
        });
      }
    }
  });

  // Welcome new members to the specified channel
  app.event("member_joined_channel", async ({ event, client }) => {
    if (event.channel === process.env.CHANNEL_ID) {

      const response = await client.chat.postMessage({
        channel: event.channel,
        text: `Welcome to the channel, <@${event.user}>! Check the channel rules and guidelines in the canvas above and read pinned messages for important updates.`,
      });

      if (response.ts) {
        await client.reactions.add({
          channel: event.channel,
          name: "yay",
          timestamp: response.ts,
        });
      }
    }
  });

  // Start the Slack app
  await app.start(Number(process.env.PORT) || 3000);

  app.logger.info("Server is running");

})();
