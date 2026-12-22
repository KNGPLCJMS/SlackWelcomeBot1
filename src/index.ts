import { App } from "@slack/bolt";
import { config } from "dotenv";  

config();  

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
(async () => {
app.event("member_joined_channel", async ({ event, say }) => {
if (event.channel !== process.env.CHANNEL_ID) return;
await say(`Welcome to the channel, <@${event.user}>! Check the channel rules and guidelines in the canvas above and read pinned messages for important updates.`);
});
await app.start(process.env.PORT || 3000);
app.logger.info("Server is running");
})()