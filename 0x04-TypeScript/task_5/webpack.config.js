const path = require("path");

module.exports = {
  entry: "./js/main.ts", // Entry point (where your code starts)
  output: {
    filename: "bundle.js", // Final bundle
    path: path.resolve(__dirname, "dist"), // Output folder
  },
  resolve: {
    extensions: [".ts", ".js"], // Allow webpack to resolve .ts and .js
  },
  module: {
    rules: [
      {
        test: /\.ts$/, // All .ts files
        use: "ts-loader", // Compile with ts-loader
        exclude: /node_modules/,
      },
    ],
  },
  mode: "development", // You can change to "production" later
};
