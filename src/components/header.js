import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from 'styled-components';
import { navLinks } from '@config';

const StyledHeader = styled.header`
  padding: 22px 0;

  .wrap {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 28px;
  }

  .name {
    margin-right: auto;
    font-weight: 700;
    text-decoration: none;
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0 24px;
  }

  nav a,
  .tools a {
    display: inline-block;
    padding: 10px 0;
    font-size: var(--size-small);
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }

  .tools {
    display: flex;
    gap: 0 20px;
  }

  @media (max-width: 760px) {
    padding: 12px 0;

    nav {
      order: 3;
      width: 100%;
      justify-content: space-between;
      gap: 0 12px;
    }
  }
`;

const Header = ({ lang }) => (
  <StyledHeader>
    <div className="wrap">
      <Link className="name" to="/">
        Otmane El Bourki
      </Link>
      <nav aria-label="Main">
        {navLinks.map(({ name, url }) => (
          <Link key={url} to={url}>
            {name}
          </Link>
        ))}
      </nav>
      <div className="tools">
        {lang === 'fr' ? (
          <Link to="/" lang="en" hrefLang="en">
            English
          </Link>
        ) : (
          <Link to="/fr" lang="fr" hrefLang="fr">
            Français
          </Link>
        )}
      </div>
    </div>
  </StyledHeader>
);

Header.propTypes = {
  lang: PropTypes.string,
};

export default Header;
