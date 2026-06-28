const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Soporte para archivos .wasm (necesario para expo-sqlite en web)
config.resolver.assetExts.push('wasm');

module.exports = config;
