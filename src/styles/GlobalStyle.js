import { createGlobalStyle } from 'styled-components';
import fonts from './fonts';
import variables from './variables';
import PrismStyles from './PrismStyles';

const GlobalStyle = createGlobalStyle`
  ${fonts};
  ${variables};

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-padding-top: 24px;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  body {
    margin: 0;
    overflow-x: clip;
    background: var(--ground);
    color: var(--ink);
    font: 400 var(--size-body) / 1.6 var(--font-sans);
    -webkit-font-smoothing: antialiased;
  }

  ::selection {
    background: var(--mark);
    color: #1c1330;
  }

  :focus-visible {
    outline: 3px solid var(--ink);
    outline-offset: 3px;
  }

  main {
    display: block;
    min-height: 60vh;
  }

  .wrap {
    width: 100%;
    max-width: 1208px;
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
  }

  h1,
  h2,
  h3 {
    margin: 0;
    line-height: 1.15;
    font-weight: 600;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  h1 {
    font-size: var(--size-display);
    line-height: 1.02;
    letter-spacing: -0.045em;
  }

  h2 {
    font-size: var(--size-title);
    letter-spacing: -0.035em;
  }

  h3 {
    font-size: var(--size-lead);
    line-height: 1.3;
  }

  p {
    margin: 0 0 1em;
    max-width: 68ch;
  }

  p:last-child {
    margin-bottom: 0;
  }

  a {
    color: inherit;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.2em;
  }

  a:hover {
    text-decoration-thickness: 3px;
  }

  mark {
    padding: 0.08em 0.22em;
    margin: 0 -0.05em;
    background: var(--mark);
    color: #1c1330;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }

  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }

  img {
    max-width: 100%;
  }

  code,
  pre {
    font-family: var(--font-code);
    font-size: 0.9em;
  }

  .button {
    display: inline-block;
    padding: 12px 20px;
    border: 1px solid var(--coral);
    border-radius: 8px;
    background: var(--coral);
    color: #1c1330;
    font-weight: 600;
    line-height: 1.3;
    text-decoration: none;
  }

  .button:hover {
    background: #ffa583;
  }

  .button.quiet {
    border-color: var(--line);
    background: transparent;
    color: var(--ink);
  }

  .button.quiet:hover {
    border-color: var(--soft);
  }

  .soft {
    color: var(--soft);
  }

  .skip-to-content {
    position: absolute;
    left: -999px;
  }

  .skip-to-content:focus {
    left: 8px;
    top: 8px;
    z-index: 9;
    padding: 12px 18px;
    background: var(--ink);
    color: var(--ground);
  }

  ${PrismStyles};
`;

export default GlobalStyle;
