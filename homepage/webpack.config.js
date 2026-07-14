// Webpack configuration for the `homepage` remote application.
// This build exposes `./App` via Module Federation so the container can
// dynamically import and render the homepage app at runtime.
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;
const deps = require('./package.json').dependencies;

module.exports = {
    entry: './src/index',
    mode: 'development',
    devServer: {
        // Local dev port for the homepage remote
        port: 3001,
        static: path.join(__dirname, 'dist'),
        // Allow container (different origin/port) to load this remote during dev
        headers: {
            'Access-Control-Allow-Origin': '*',
        },
    },
    output: {
        publicPath: 'auto',
    },
    resolve: {
        extensions: ['.js', '.jsx'],
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', ['@babel/preset-react', { runtime: 'automatic' }]],
                    },
                },
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
        ],
    },
    plugins: [
        new ModuleFederationPlugin({
            // Remote name used by the container when referencing this app
            name: 'homepage',
            // Entry file name that will be served to other hosts
            filename: 'remoteEntry.js',
            // Expose local modules to the host. The container can import
            // 'homepage/App' which maps to './src/App' here.
            exposes: {
                './App': './src/App',
            },
            // Share React to avoid multiple copies. `eager` is used here
            // for simplicity in local development examples.
            shared: {
                react: {
                    singleton: true,
                    eager: true,
                    requiredVersion: deps.react,
                },
                'react-dom': {
                    singleton: true,
                    eager: true,
                    requiredVersion: deps['react-dom'],
                },
            },
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
        }),
    ],
};
