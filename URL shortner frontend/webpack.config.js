const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // 1. Set the mode for better debugging features
  mode: 'development', 

  // 2. Define the entry point for Webpack to start bundling
  entry: path.resolve(__dirname, 'src', 'index.jsx'), 
  
  // 3. Define where the compiled output files should go
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js', 
    clean: true, 
  },
  
  // 4. Define how Webpack handles different file types
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader', 
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'], 
      },
    ],
  },
  
  // 5. Allows importing modules without specifying file extensions
  resolve: {
    extensions: ['.js', '.jsx'],
  },

  // 6. Configuration for the development server
  devServer: {
    historyApiFallback: true, 
    static: path.resolve(__dirname, 'dist'),
    open: true, 
    hot: true, 
    port: 3000, 
    
    // 💥 THE FIX: Proxy must now be an array of rule objects
    proxy: [
        {
            context: ['/api'], // Target any request starting with /api
            target: 'http://localhost:5000', // Redirect the request to your backend server
            secure: false, // Set to true if your backend uses HTTPS
            changeOrigin: true, // Needed for correct routing
        }
    ],
  },
  
  // 7. Plugins used to extend Webpack's functionality
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public', 'index.html'), 
      filename: 'index.html',
    }),
  ],
};