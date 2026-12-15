import type {ThemeColors} from './theme-colors';
import {generateThemes} from './theme-generator';

export const themes: ThemeColors[] = [
  {
    name: 'Occasus Theme',
    fileName: 'occasus-color-theme.json',
    lightWhite: '#F3E7DB',
    lightDark: '#B5A39A',
    background: '#1C1816',
    backgroundSubtle: '#211D1B',
    backgroundMuted: '#2B2522',
    green: '#A8CD88',
    orange: '#FFAA66',
    pink: '#FF70B5',
    purple: '#C792FF',
    darkPurple: '#B02FC2',
    yellow: '#FFD66D',
    beige: '#E7BDA3',
    burgundy: '#F0444D',
  }, {
    name: 'Occasus Theme Soft',
    fileName: 'occasus-color-theme-soft.json',
    lightWhite: '#e8e8e3', // olive-200
    lightDark: '#aba09c', // taupe-400
    background: '#0c0a09', // taupe-950
    backgroundSubtle: '#1d1816', // taupe-900
    backgroundMuted: '#2b2422', // taupe-800
    green: '#d9f99d', // lime-200
    orange: '#fdba74', // orange-300
    pink: '#f472b6', // pink-400
    purple: '#c084fc', // purple-400
    darkPurple: '#4a044e', // fuchsia-950
    yellow: '#fde68a', // amber-200
    beige: '#fed7aa', // orange-200
    burgundy: '#f43f5e', // rose-500
  },
];

generateThemes(themes);
