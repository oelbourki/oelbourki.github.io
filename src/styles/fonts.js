import { css } from 'styled-components';
import latin from '@fonts/Schibsted/schibsted-grotesk-latin-wght-normal.woff2';
import latinExt from '@fonts/Schibsted/schibsted-grotesk-latin-ext-wght-normal.woff2';

const fonts = css`
  @font-face {
    font-family: 'Schibsted Grotesk';
    src: url(${latinExt}) format('woff2');
    font-weight: 400 900;
    font-display: swap;
    unicode-range: U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C0;
  }
  @font-face {
    font-family: 'Schibsted Grotesk';
    src: url(${latin}) format('woff2');
    font-weight: 400 900;
    font-display: swap;
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02DC, U+2000-206F, U+20AC, U+2122,
      U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
`;

export default fonts;
