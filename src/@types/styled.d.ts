/*
Configuração necessária para o typeScript pode trabalho com styled components
*/

import 'styled-components';
import type { defaultTheme } from '../styles/themes/default';

type ThemeType = typeof defaultTheme

declare module 'styled-components' {
    export interface DefaultTheme extends ThemeType {}
}