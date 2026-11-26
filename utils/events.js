const EventEmitter = require("events");

const appEvents = new EventEmitter();

appEvents.on("user:registered", (user) => {
    console.log(`[EVENT] New user registered: ${user.email}`);
});

appEvents.on("chat:message", (message) => {
    console.log(`[EVENT] Chat message in ${message.room}: ${message.text}`);
});

module.exports = appEvents;
