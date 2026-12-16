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
    lightWhite: '#F4E8DD',
    lightDark: '#B9A89F',
    background: '#272422',
    backgroundSubtle: '#2C2826',
    backgroundMuted: '#36302D',
    green: '#ACD08E',
    orange: '#FFAF6F',
    pink: '#FF78B9',
    purple: '#CA97FF',
    darkPurple: '#B43BC6',
    yellow: '#FFD975',
    beige: '#E8C1A7',
    burgundy: '#F24F56',
  },
];

generateThemes(themes);
