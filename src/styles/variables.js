import { css } from 'styled-components';

/**
 * Colours are sampled from the magma heatmap scale.
 * The page opens and closes in the dark end and reads in the light.
 */
export const dark = css`
  --ground: #150e26;
  --panel: #20163a;
  --ink: #f8f3f5;
  --soft: #b9aec6;
  --line: #3b2d57;
  --accent: #fe9f7d;
  background: var(--ground);
  color: var(--ink);
`;

const variables = css`
  :root {
    color-scheme: light;
    --ground: #faf8fa;
    --panel: #ffffff;
    --ink: #1c1330;
    --soft: #645a73;
    --line: #dfd8e4;
    --accent: #a12b6d;
    --coral: #fb8861;
    --mark: #ffd8c6;

    --font-sans: 'Geist', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --font-code: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

    --size-small: 15px;
    --size-body: 17px;
    --size-lead: 21px;
    --size-title: clamp(30px, 3.6vw, 42px);
    --size-display: clamp(40px, 6vw, 76px);

    --radius: 12px;
  }
`;

export default variables;
