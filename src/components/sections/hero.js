import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { useLang } from '@i18n';
import { socialMedia } from '@config';
import { IconEmail, IconResume } from '@components/icons';
import { loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  position: relative;
  isolation: isolate;
  min-height: auto;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: calc(var(--nav-height) + 40px) 0 40px;
  overflow: visible;
  background: radial-gradient(
    ellipse 70% 55% at 78% 0%,
    rgba(2, 151, 222, 0.09) 0%,
    transparent 58%
  );

  @media (max-width: 900px) {
    padding-top: calc(var(--nav-height) + 28px);
    padding-bottom: 32px;
  }

  @media (max-width: 480px) {
    padding-top: calc(var(--nav-height) + 20px);
    padding-bottom: 24px;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr minmax(260px, 330px);
  gap: clamp(28px, 4vw, 48px);
  width: 100%;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const HeroCopy = styled.div`
  min-width: 0;
`;

const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 22px;

  .photo {
    flex: none;
    width: 128px;
    height: 128px;
    border: 2px solid var(--accent);
    border-radius: 50%;
  }

  .photo img {
    border-radius: 50%;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;

    .photo {
      width: 104px;
      height: 104px;
    }
  }
`;

const HeroMeta = styled.p`
  margin: 0 0 10px;
  font-size: var(--fz-xxs);
  line-height: 1.4;
  color: var(--text-secondary);
  font-family: var(--font-mono);

  a {
    ${({ theme }) => theme.mixins.inlineLink};
  }
`;

const HeroName = styled.h1`
  margin: 0 0 10px;
  font-size: clamp(34px, 5.5vw, 46px);
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  line-height: 1.1;
  text-wrap: balance;
`;

const HeroRole = styled.p`
  margin: 0;
  font-size: clamp(18px, 2.2vw, 20px);
  font-weight: 500;
  line-height: 1.35;
  color: var(--accent-bright);
`;

const HeroDesc = styled.p`
  margin: 0;
  max-width: 38em;
  font-size: var(--fz-md);
  line-height: 1.65;
  color: var(--text-secondary);

  strong {
    color: var(--text-primary);
    font-weight: 600;
  }
`;

const KeyTools = styled.p`
  && {
    margin-top: 18px;
  }

  text-wrap: balance;

  color: var(--accent-bright);
  font-size: var(--fz-xs);
  font-weight: 500;
  line-height: 1.6;
`;

const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;

  /* Phones: main action on its own row, the two others share the next. */
  @media (max-width: 480px) {
    a {
      flex: 1 1 40%;
    }

    a:first-child {
      flex-basis: 100%;
    }
  }
`;

const BtnPrimary = styled.a`
  ${({ theme }) => theme.mixins.bigButton};
  display: inline-flex;
  align-items: center;
  color: #02070a !important;
  background-color: #fc734d;
  opacity: 1;
  font-weight: 600;

  &:hover,
  &:focus,
  &:focus-visible {
    color: #02070a !important;
    background-color: #fc734d;
    opacity: 1;
    filter: none;
    outline: 2px solid var(--accent-bright);
    outline-offset: 3px;
  }
`;

const BtnOutline = styled.a`
  ${({ theme }) => theme.mixins.outlineNeutral};
  display: inline-flex;
  align-items: center;
  gap: 8px;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 3px;
  }
`;

const FactCard = styled.aside`
  background: var(--bg-elevated);
  border: 0.5px solid var(--bg-border);
  border-radius: 10px;
  padding: 18px 20px;
  min-width: 0;

  @media (max-width: 900px) {
    max-width: 440px;
  }
`;

const FactRow = styled.div`
  & + & {
    margin-top: 14px;
    padding-top: 14px;
    border-top: 0.5px solid var(--bg-border);
  }
`;

const FactLabel = styled.div`
  font-size: var(--fz-xxs);
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 4px;
  font-family: var(--font-mono);
`;

const FactValue = styled.div`
  font-size: var(--fz-xs);
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.45;
`;

const Results = styled.dl`
  margin: 6px 0 0;

  div {
    display: grid;
    grid-template-columns: 92px 1fr;
    align-items: baseline;
    gap: 10px;
  }

  div + div {
    margin-top: 6px;
  }

  dt {
    color: var(--accent-bright);
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.3;
  }

  dd {
    margin: 0;
    color: var(--text-secondary);
    font-size: var(--fz-xs);
    line-height: 1.4;
  }
`;

const Hero = () => {
  const { t } = useLang();
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const resumeFrLink = socialMedia.find(s => s.name === 'ResumeFr');

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const inner = (
    <HeroGrid>
      <HeroCopy>
        <Identity>
          <StaticImage
            className="photo"
            src="../../images/me-headshot.jpg"
            width={256}
            height={256}
            quality={90}
            placeholder="none"
            loading="eager"
            formats={['AUTO', 'WEBP']}
            alt="Otmane El Bourki"
          />
          <div>
            <HeroMeta>
              {t('Paris / Île-de-France · Rabat, Morocco', 'Paris / Île-de-France · Rabat, Maroc')}
            </HeroMeta>
            <HeroName>Otmane El Bourki</HeroName>
            <HeroRole>
              {t('AI Engineer · 3+ years in production', 'Ingénieur IA · 3+ ans en production')}
            </HeroRole>
          </div>
        </Identity>
        <HeroDesc>
          {t(
            <>
              I build <strong>retrieval, agents and inference</strong> for language models, and take
              them from first prototype to daily use. Now building AI tools at ALTEN, after shipping
              in finance and hospitality.
            </>,
            <>
              Je conçois la <strong>recherche documentaire, les agents et l’inférence</strong> pour
              les modèles de langage, du premier prototype à l’usage quotidien. Je développe
              aujourd’hui des outils IA chez ALTEN, après la finance et l’hôtellerie.
            </>,
          )}
        </HeroDesc>
        <KeyTools>
          {'Python · RAG & GraphRAG · LangGraph · vLLM · Azure · GCP · Docker'.replace(
            / · /g,
            '\u00a0· ',
          )}
        </KeyTools>
        <CtaRow>
          <BtnPrimary href="#projects">{t('View projects', 'Voir les projets')}</BtnPrimary>
          <BtnOutline href="mailto:otmane.elbourki@gmail.com">
            <IconEmail />
            {t('Email', 'E-mail')}
          </BtnOutline>
          <BtnOutline href="/resume.pdf" target="_blank" rel="noreferrer">
            <span aria-hidden="true">
              <IconResume />
            </span>
            {t('Resume', 'CV')}
          </BtnOutline>
          {resumeFrLink && (
            <BtnOutline
              href={resumeFrLink.url}
              target="_blank"
              rel="noreferrer"
              aria-label={resumeFrLink.ariaLabel || 'CV in French (PDF)'}>
              <span aria-hidden="true">
                <IconResume />
              </span>
              CV FR
            </BtnOutline>
          )}
        </CtaRow>
      </HeroCopy>

      <FactCard aria-label="Profile facts">
        <FactRow>
          <FactLabel>{t('Now', 'Actuellement')}</FactLabel>
          <FactValue>{t('AI Engineer at ALTEN', 'Ingénieur IA chez ALTEN')}</FactValue>
        </FactRow>
        <FactRow>
          <FactLabel>{t('Results', 'Résultats')}</FactLabel>
          <Results>
            <div>
              <dt>3×</dt>
              <dd>{t('LLM throughput', 'débit des LLM')}</dd>
            </div>
            <div>
              <dt>{t('−47%', '−47 %')}</dt>
              <dd>{t('serving cost', 'coût d’inférence')}</dd>
            </div>
            <div>
              <dt>30 min</dt>
              <dd>{t('per report, was half a day', 'par rapport, au lieu d’une demi-journée')}</dd>
            </div>
          </Results>
        </FactRow>
        <FactRow>
          <FactLabel>{t('Community', 'Communauté')}</FactLabel>
          <FactValue>
            {t('Founder of 1337 AI, 300+ members', 'Fondateur de 1337 AI, 300+ membres')}
          </FactValue>
        </FactRow>
      </FactCard>
    </HeroGrid>
  );

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        inner
      ) : (
        <TransitionGroup component={null}>
          {isMounted && (
            <CSSTransition classNames="fadeup" timeout={loaderDelay}>
              <div style={{ width: '100%' }}>{inner}</div>
            </CSSTransition>
          )}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
