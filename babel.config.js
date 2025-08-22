module.exports = {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
        'preval',
        'react-native-reanimated/plugin',
        '@babel/plugin-proposal-export-namespace-from',
        ['@babel/plugin-transform-flow-strip-types', { allowDeclareFields: true }],
        [
            '@tamagui/babel-plugin',
            {
                components: ['tamagui'],
                config: './tamagui.config.ts',
                importsWhitelist: ['constants.js', 'colors.js'],
                logTimings: true,
                disableExtraction: process.env.NODE_ENV === 'development',
                experimentalFlattenThemesOnNative: false,
            },
        ],
    ],
};

// module.exports = {
//     presets: [
//         'module:metro-react-native-babel-preset', // Standard React Native preset
//         '@babel/preset-flow',
//         '@babel/preset-typescript',
//     ],
//     plugins: [
//         // Flow
//         ['@babel/plugin-transform-flow-strip-types', { allowDeclareFields: true }],
//         // TypeScript
//         [
//             '@babel/plugin-transform-typescript',
//             {
//                 allowNamespaces: true,
//                 isTSX: true,
//                 allExtensions: true,
//                 onlyRemoveTypeImports: true,
//             },
//         ],
//         // Your existing plugins
//         'preval',
//         ['@babel/plugin-transform-private-property-in-object', { loose: true }],
//         ['@babel/plugin-transform-private-methods', { loose: true }],
//         ['@babel/plugin-transform-class-properties', { loose: true }],
//         '@babel/plugin-proposal-export-namespace-from',
//         [
//             '@tamagui/babel-plugin',
//             {
//                 components: ['tamagui'],
//                 config: './tamagui.config.ts',
//                 importsWhitelist: ['constants.js', 'colors.js'],
//                 logTimings: true,
//                 disableExtraction: process.env.NODE_ENV === 'development',
//                 experimentalFlattenThemesOnNative: false,
//             },
//         ],
//         'react-native-reanimated/plugin',
//     ],
// };
