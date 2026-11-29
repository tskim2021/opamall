const { getDefaultConfig } = require("expo/metro-config");
const fs = require("fs");
const path = require("path");
const config = getDefaultConfig(__dirname);
const dependencies = fs.realpathSync(path.join(__dirname, "node_modules"));
config.watchFolders = [dependencies];
config.resolver.nodeModulesPaths = [path.join(__dirname, "node_modules")];
module.exports = config;
