import { css } from 'styled-components';

const button = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 18px;
  border: 1px solid var(--accent-border);
  border-radius: var(--border-radius);
  background: transparent;
  color: var(--accent-bright);
  font-family: var(--font-sans);
  font-size: var(--fz-xs);
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;

  &:hover,
  &:focus-visible {
    border-color: var(--accent-bright);
    background: var(--accent-subtle);
    color: var(--accent-bright);
  }
  &:after {
    display: none !important;
  }
`;

const mixins = {
  flexCenter: css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  flexBetween: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,

  link: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--green);
      outline: 0;
    }
  `,

  inlineLink: css`
    display: inline-block;
    position: relative;
    color: var(--accent-bright);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--accent-bright);
      outline: 0;
      &:after {
        width: 100%;
      }
      & > * {
        color: var(--accent-bright) !important;
        transition: var(--transition);
      }
    }
    &:after {
      content: '';
      display: block;
      width: 0;
      height: 1px;
      position: relative;
      bottom: 0.37em;
      background-color: var(--accent-bright);
      opacity: 0.5;
      @media (prefers-reduced-motion: no-preference) {
        transition: var(--transition);
      }
    }
  `,

  button,

  smallButton: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 42px;
    padding: 0 18px;
    border: 1px solid var(--accent-border);
    border-radius: var(--border-radius);
    background: transparent;
    color: var(--accent-bright);
    font-family: var(--font-sans);
    font-size: var(--fz-xs);
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    transition: border-color 0.2s, background 0.2s;

    &:hover,
    &:focus-visible {
      border-color: var(--accent-bright);
      background: var(--accent-subtle);
      color: var(--accent-bright);
    }
    &:after {
      display: none !important;
    }
  `,

  bigButton: css`
    color: #02070a;
    background-color: #fc734d;
    opacity: 1;
    border: none;
    border-radius: var(--border-radius);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 42px;
    padding: 0 20px;
    font-size: var(--fz-xs);
    font-family: var(--font-sans);
    font-weight: 600;
    line-height: 1;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;

    &:hover,
    &:focus,
    &:focus-visible {
      outline: none;
      color: #02070a;
      background-color: #fc734d;
      opacity: 1;
      filter: none;
      transform: none;
      box-shadow: none;
    }
    &:after {
      display: none !important;
    }
  `,

  /** Neutral outline (handoff `.btn-outline`) */
  outlineNeutral: css`
    background: transparent;
    color: var(--text-secondary);
    border: 0.5px solid var(--bg-border);
    border-radius: var(--border-radius);
    justify-content: center;
    padding: 0 18px;
    min-height: 42px;
    font-size: var(--fz-xs);
    font-family: var(--font-sans);
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    transition: border-color 0.2s, color 0.2s;

    &:hover,
    &:focus-visible {
      outline: none;
      border-color: var(--text-tertiary);
      color: var(--text-primary);
      transform: none;
      box-shadow: none;
    }
    &:after {
      display: none !important;
    }
  `,

  boxShadow: css`
    box-shadow: 0 10px 30px -15px var(--navy-shadow);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      box-shadow: 0 20px 30px -15px var(--navy-shadow);
    }
  `,

  fancyList: css`
    padding: 0;
    margin: 0;
    list-style: none;
    font-size: var(--fz-lg);
    li {
      position: relative;
      padding-left: 30px;
      margin-bottom: 10px;
      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
      }
    }
  `,

  resetList: css`
    list-style: none;
    padding: 0;
    margin: 0;
  `,
};

export default mixins;
