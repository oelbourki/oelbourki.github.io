import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useLang } from '@i18n';
import { IconEmail } from '@components/icons';
import { srConfig, email } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledContactSection = styled.section`
  max-width: 600px;
  margin: 0 auto 40px;
  text-align: center;

  @media (max-width: 768px) {
    margin: 0 auto 24px;
  }

  .overline {
    display: block;
    margin-bottom: 20px;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fz-md);
    font-weight: 400;

    &:before {
      bottom: 0;
      font-size: var(--fz-sm);
    }

    &:after {
      display: none;
    }
  }

  .title {
    font-size: clamp(32px, 4.4vw, 46px);
    margin-bottom: 18px;
    text-wrap: balance;
    color: var(--text-primary);
  }

  .body {
    text-wrap: balance;
    color: var(--text-secondary);
    line-height: 1.7;
    font-size: var(--fz-md);
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }
  }
`;

const Contact = () => {
  const { t } = useLang();
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledContactSection id="contact" ref={revealContainer}>
      <h2 className="numbered-heading overline">{t('What’s Next?', 'Et maintenant ?')}</h2>

      <h2 className="title">
        {t('Let’s build something meaningful', 'Construisons quelque chose d’utile')}
      </h2>

      <p className="body">
        {t(
          'I like hard problems in production LLM systems: retrieval you can trust, agents that hold up, inference that stays affordable. I’m always glad to talk with teams working on them, especially around Paris. If that sounds like yours, my inbox is open.',
          'J’aime les problèmes difficiles des systèmes LLM en production : une recherche fiable, des agents robustes, une inférence abordable. J’échange toujours avec plaisir avec les équipes qui y travaillent, surtout autour de Paris. Si c’est votre cas, écrivez-moi.',
        )}
      </p>

      <a className="email-link" href={`mailto:${email}`}>
        <IconEmail />
        {t('Get in touch', 'Me contacter')}
      </a>
    </StyledContactSection>
  );
};

export default Contact;
