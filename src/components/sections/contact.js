import React from 'react';
import styled from 'styled-components';
import { email } from '@config';

const Section = styled.section`
  background: var(--ink);
  color: var(--ground);
  padding: 72px 0 76px;

  p {
    margin-top: 14px;
    font-size: var(--size-lead);
    line-height: 1.45;
  }

  a {
    display: inline-block;
    margin-top: 10px;
    font-size: clamp(22px, 3.2vw, 34px);
    font-weight: 700;
  }

  :focus-visible {
    outline-color: var(--ground);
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
