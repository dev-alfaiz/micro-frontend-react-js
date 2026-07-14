// Webpack configuration for the container (host) application.
// This file sets up the dev server, output, loaders, and Module Federation
// configuration which consumes remotes exposed by the other apps.
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;
// Read dependency versions to keep shared config compatible.
const deps = require('./package.json').dependencies;

module.exports = {
    entry: './src/index',
    mode: 'development',
    devServer: {
        // Port for the container app during local development
        port: 3000,
        // Serve from the generated `dist` folder
        static: path.join(__dirname, 'dist'),
        // Support client-side routing (React Router)
        historyApiFallback: true,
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
            // Container acts as the host that consumes remote modules
            name: 'container',
            // Filename is only relevant when exposing modules from this build
            filename: 'remoteEntry.js',
            // Remote containers to load at runtime. The left-hand key is the
            // remote id used in import statements (e.g. `import X from 'homepage/App'`).
            remotes: {
                // When running locally the homepage app serves its remoteEntry
                // at http://localhost:3001/remoteEntry.js
                homepage: 'homepage@http://localhost:3001/remoteEntry.js',
                course: 'course@http://localhost:3002/remoteEntry.js',
            },
            // Share common libraries to avoid duplicate React copies. Marking
            // these as `singleton` ensures one shared instance; `eager: true`
            // forces them to be initialized synchronously which works for
            // small example setups. Adjust as needed for production.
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
