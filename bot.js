const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const fs = require('fs');

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });
const app = express();
const port = process.env.PORT || 3000;

let users = require('./users.json');

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Welcome to the Panel Bot! Use /createpanel to get started.");
});

bot.onText(/\/createpanel/, (msg) => {
  const userId = msg.from.id;
  const panelUrl = `https://panel-${userId}.railway.app`;

  users.push({ userId, panelUrl });
  fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));

  bot.sendMessage(msg.chat.id, `Your panel has been created: ${panelUrl}`);
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/panel_template/index.html");
});

app.listen(port, () => {
  console.log(`Web server running on port ${port}`);
});
