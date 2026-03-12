import { Global, css } from '@emotion/react';
import { theme } from './theme';

const GlobalStyles = () => (
  <Global
    styles={css`
      *, *::before, *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        background-color: ${theme.colors.bg};
        color: ${theme.colors.text};
        font-family: 'Segoe UI', 'Noto Sans KR', -apple-system, sans-serif;
        line-height: 1.6;
        -webkit-font-smoothing: antialiased;
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      button {
        cursor: pointer;
        font-family: inherit;
        border: none;
        outline: none;
      }

      input, select, textarea {
        font-family: inherit;
        outline: none;
      }

      ::-webkit-scrollbar {
        width: 6px;
      }
      ::-webkit-scrollbar-track {
        background: ${theme.colors.bg};
      }
      ::-webkit-scrollbar-thumb {
        background: ${theme.colors.border};
        border-radius: 3px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: ${theme.colors.textMuted};
      }
    `}
  />
);

export default GlobalStyles;
