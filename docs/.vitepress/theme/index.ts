import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

import '../../../src/styles.css';
import '../../demos/demo.css';
import './live-board.css';

import LiveBoard from './LiveBoard.vue';

export default {
  extends: DefaultTheme,

  enhanceApp({ app }) {
    app.component('LiveBoard', LiveBoard);
  },
} satisfies Theme;
