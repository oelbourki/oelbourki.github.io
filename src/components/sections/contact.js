import React from 'react';
import styled from 'styled-components';
import { email } from '@config';
import { dark } from '../../styles/variables';

const Section = styled.section`
  ${dark};
  padding: 88px 0 92px;

  p {
    margin-top: 14px;
    font-size: var(--size-lead);
    line-height: 1.45;
  }

  a {
    display: inline-block;
    margin-top: 10px;
    font-size: clamp(22px, 3.2vw, 34px);
    color: var(--accent);
    font-weight: 600;
  }

  :focus-visible {
    outline-color: var(--ink);
  }
`;

const Contact = () => (
  <Section id="contact">
    <div className="wrap">
      <h2>Working on something like this?</h2>
      <p>
        I’m always glad to talk with teams building retrieval, agents or inference for real use,
        especially around Paris.
      </p>
      <a href={`mailto:${email}`}>{email}</a>
    </div>
  </Section>
);

export default Contact;
