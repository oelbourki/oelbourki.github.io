import React from 'react';
import { Link } from 'gatsby';
import styled from 'styled-components';
import { useLang } from '@i18n';

const StyledControls = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  margin-left: 8px;

  .languages {
    display: flex;
    overflow: hidden;
    border: 0.5px solid var(--bg-border);
    border-radius: 6px;
  }

  .languages a {
    padding: 0 9px;
    color: var(--text-secondary);
    font-size: 13px;
    font-weight: 500;
    line-height: 34px;
    text-decoration: none;

    &:hover {
      color: var(--text-primary);
    }

    &[aria-current] {
      background: var(--accent-subtle);
      color: var(--accent-bright);
    }
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: 0.5px solid var(--bg-border);
    border-radius: 6px;
    background: transparent;
    color: var(--text-secondary);
    transition: border-color 0.2s, color 0.2s;

    &:hover {
      border-color: var(--text-tertiary);
      color: var(--text-primary);
    }
  }

  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 2px;
  }

  svg {
    width: 17px;
    height: 17px;
    fill: none;
  }

  /* Show the theme you would switch to. */
  .moon,
  [data-theme='light'] & .sun {
    display: none;
  }

  [data-theme='light'] & .moon {
    display: block;
  }

  @media (max-width: 980px) {
    margin-left: auto;
    margin-right: 18px;
  }
`;

const toggleTheme = () => {
  const root = document.documentElement;
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch (e) {
    // Private mode: the choice lasts until the page is closed.
  }
};

const line = {
  viewBox: '0 0 24 24',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const Controls = () => {
  const { lang, t } = useLang();

  return (
    <StyledControls>
      <div className="languages" role="group" aria-label={t('Language', 'Langue')}>
        <Link
          to="/"
          lang="en"
          aria-label="English"
          aria-current={lang === 'en' ? 'true' : undefined}>
          EN
        </Link>
        <Link
          to="/fr/"
          lang="fr"
          aria-label="Français"
          aria-current={lang === 'fr' ? 'true' : undefined}>
          FR
        </Link>
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t('Switch between light and dark', 'Changer entre clair et sombre')}>
        <svg className="sun" {...line}>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg className="moon" {...line}>
          <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7z" />
        </svg>
      </button>
    </StyledControls>
  );
};

export default Controls;
