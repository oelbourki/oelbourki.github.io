import React from 'react';
import styled from 'styled-components';
import { email, socialMedia } from '@config';
import { dark } from '../styles/variables';

const StyledFooter = styled.footer`
  ${dark};
  border-top: 1px solid var(--line);
  padding: 28px 0 40px;
  font-size: var(--size-small);

  .wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 24px;
  }

  a {
    padding: 8px 0;
  }

  a:first-child {
    margin-right: auto;
  }
`;

const Footer = () => (
  <StyledFooter>
    <div className="wrap">
      <a href={`mailto:${email}`}>{email}</a>
      {socialMedia.map(({ name, url, ariaLabel }) => (
        <a key={name} href={url} aria-label={ariaLabel} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ))}
    </div>
  </StyledFooter>
);

export default Footer;
