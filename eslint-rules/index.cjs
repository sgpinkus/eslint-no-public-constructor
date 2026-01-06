const noPublicConstructor = require("./no-public-constructor.cjs");
const plugin = { rules: { "no-public-constructor": noPublicConstructor } };
module.exports = plugin;
