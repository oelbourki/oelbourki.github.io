import { css } from 'styled-components';

/**
 * Audit paper: black on white, and one highlighter.
 * --mark is reserved for claims with evidence behind them. Do not use it as decoration.
 */
const light = css`
  color-scheme: light;
  --ground: #ffffff;
  --panel: #f1f2ef;
  --ink: #16181d;
  --soft: #565b64;
  --line: #d3d6d0;
  --mark: #ffe34d;
  --on-mark: #16181d;
`;

const dark = css`
  color-scheme: dark;
  --ground: #1b1d21;
  --panel: #26292e;
  --ink: #eff0ec;
  --soft: #aeb2b9;
  --line: #41454c;
  --mark: #efcf3f;
  --on-mark: #16181d;
`;

const variables = css`
  :root {
    ${light};

    --font-sans: 'Schibsted Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --font-code: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

    /* Five sizes */
    --size-small: 15px;
    --size-body: 17px;
    --size-lead: 22px;
    --size-title: clamp(26px, 3.2vw, 34px);
    --size-display: clamp(36px, 5.4vw, 64px);
  }

  @media (prefers-color-scheme: dark) {
    :root:not([data-theme='light']) {
      ${dark};
    }
  }

  :root[data-theme='dark'] {
    ${dark};
  }
`;

export default variables;
