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
    orange: '#ffa459',
    pink: '#FF70B5',
    purple: '#bd80ff',
    darkPurple: '#B02FC2',
    yellow: '#ffd14d',
    beige: '#f2be9d',
    burgundy: '#CC2952',
  }, {
    name: 'Occasus Theme Soft',
    fileName: 'occasus-color-theme-soft.json',
    lightWhite: '#F3E7DB',
    lightDark: '#B5A39A',
    background: '#383534',
    backgroundSubtle: '#3D3938',
    backgroundMuted: '#453F3D',
    green: '#A8CD88',
    orange: '#FFAA66',
    pink: '#FF70B5',
    purple: '#C792FF',
    darkPurple: '#B02FC2',
    yellow: '#FFD66D',
    beige: '#E7BDA3',
    burgundy: '#F0444D',
  },
];

generateThemes(themes);
