import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { useLang } from '@i18n';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const links = [
  { label: 'Club', href: 'https://1337ai.hackai.ma/' },
  { label: 'ThinkAI', href: 'https://thinkai.ma/' },
  { label: 'HackAI', href: 'https://hackai.ma/' },
  {
    label: 'ThinkAI 2023 film',
    fr: 'Film ThinkAI 2023',
    href: 'https://www.youtube.com/watch?v=HOC9x9SLyYA',
  },
  {
    label: 'Press ’24',
    fr: 'Presse ’24',
    href:
      'https://fr.le360.ma/economie/ben-guerir-lancement-de-la-2eme-edition-du-think-ia-maroc-le-premier-hackathon-de-son-genre-dans-le_U74KY3Q2NVFHLEEZTWG26PPYFA/',
  },
];

const photos = [
  {
    src: '/community/ml-lecture-2022.jpg',
    alt: 'Otmane El Bourki presenting Intro to Machine Learning at 1337 in 2022',
    caption: '2022 · Intro to ML lecture',
    fr: '2022 · Cours d’introduction au ML',
    position: 'center 40%',
  },
  {
    src: '/community/thinkai-2024-mentor.jpg',
    alt: 'Otmane El Bourki as ThinkAI 2024 mentor with mentor badge',
    caption: 'ThinkAI 2024 · Mentor',
    position: 'center 12%',
  },
  {
    src: '/community/hackai-2025-mentor-backdrop.jpg',
    alt: 'Otmane El Bourki as HackAI 2025 mentor in front of the event backdrop',
    caption: 'HackAI 2025 · Mentor',
    position: 'center 20%',
  },
];

const StyledCommunitySection = styled.section`
  max-width: 1100px;

  .copy {
    min-width: 0;
    max-width: 52em;
  }

  .lead {
    margin: 0 0 20px;
    color: var(--text-secondary);
    font-size: var(--fz-lg);
    line-height: 1.6;

    strong {
      color: var(--text-primary);
      font-weight: 600;
    }

    .proof {
      color: var(--accent-secondary);
      font-weight: 600;
    }
  }

  .bullets {
    ${({ theme }) => theme.mixins.fancyList};
    margin: 0 0 24px;
    color: var(--text-secondary);
    font-size: var(--fz-md);
    line-height: 1.55;

    li {
      margin-bottom: 8px;
    }

    strong {
      color: var(--text-primary);
      font-weight: 600;
    }
  }
`;

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const LinkChip = styled.a`
  ${({ theme }) => theme.mixins.outlineNeutral};
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  font-size: var(--fz-xs);

  &:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 3px;
  }
`;

const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: clamp(28px, 4vw, 40px);

  @media (max-width: 480px) {
    gap: 8px;
  }
`;

const PhotoFigure = styled.figure`
  margin: 0;
  min-width: 0;

  figcaption {
    margin-top: 8px;
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
    color: var(--text-tertiary);
    line-height: 1.35;
  }
`;

const PhotoButton = styled.button`
  ${({ theme }) => theme.mixins.boxShadow};
  display: block;
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
  aspect-ratio: ${props => props.$ratio || '1 / 1'};
  border-radius: var(--border-radius);
  overflow: hidden;
  border: 0.5px solid var(--bg-border);
  background: var(--bg-elevated);
  cursor: zoom-in;
  transition: border-color 0.2s, transform 0.2s;

  &:hover {
    border-color: var(--accent-border);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 3px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${props => props.$position || 'center'};
    display: block;
  }
`;

const LightboxOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.88);
  cursor: zoom-out;

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const LightboxPanel = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: min(960px, 100%);
  max-height: 100%;
  cursor: default;

  img {
    display: block;
    max-width: 100%;
    max-height: min(78vh, 900px);
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: var(--border-radius);
    border: 0.5px solid var(--bg-border);
    background: var(--bg-elevated);
  }

  .caption {
    margin: 0;
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    color: var(--text-secondary);
    text-align: center;
  }

  .count {
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
    color: var(--text-tertiary);
  }
`;

const LightboxControl = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: 0.5px solid var(--bg-border);
  border-radius: 999px;
  background: rgba(10, 10, 10, 0.7);
  color: var(--text-primary);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover,
  &:focus-visible {
    border-color: var(--accent-border);
    color: var(--accent-bright);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 3px;
  }

  &.prev {
    left: -56px;
  }

  &.next {
    right: -56px;
  }

  &.close {
    top: -8px;
    right: -8px;
    transform: none;
    width: 36px;
    height: 36px;
    font-size: 18px;
  }

  @media (max-width: 900px) {
    &.prev {
      left: 0;
    }

    &.next {
      right: 0;
    }

    &.close {
      right: 0;
      top: -44px;
    }
  }
`;

const Community = () => {
  const { t } = useLang();
  const revealContainer = useRef(null);
  const closeBtnRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;
  const active = isOpen ? photos[activeIndex] : null;

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex(i => (i === null ? i : (i + photos.length - 1) % photos.length));
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex(i => (i === null ? i : (i + 1) % photos.length));
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close, showPrev, showNext]);

  const lightbox =
    isOpen &&
    active &&
    typeof document !== 'undefined' &&
    createPortal(
      <LightboxOverlay role="presentation" onClick={close}>
        <LightboxPanel
          role="dialog"
          aria-modal="true"
          aria-label={t(active.caption, active.fr || active.caption)}
          onClick={event => event.stopPropagation()}>
          <LightboxControl
            ref={closeBtnRef}
            type="button"
            className="close"
            aria-label={t('Close photo', 'Fermer la photo')}
            onClick={close}>
            ×
          </LightboxControl>
          <LightboxControl
            type="button"
            className="prev"
            aria-label={t('Previous photo', 'Photo précédente')}
            onClick={showPrev}>
            ‹
          </LightboxControl>
          <LightboxControl
            type="button"
            className="next"
            aria-label={t('Next photo', 'Photo suivante')}
            onClick={showNext}>
            ›
          </LightboxControl>
          <img src={active.src} alt={active.alt} />
          <p className="caption">{t(active.caption, active.fr || active.caption)}</p>
          <span className="count">
            {activeIndex + 1} / {photos.length}
          </span>
        </LightboxPanel>
      </LightboxOverlay>,
      document.body,
    );

  return (
    <StyledCommunitySection id="community" ref={revealContainer}>
      <h2 className="numbered-heading">{t('Community', 'Communauté')}</h2>

      <div className="copy">
        <p className="lead">
          {t(
            <>
              Founded <strong>1337 AI</strong> — <span className="proof">300+</span> member AI
              engineering community at 1337 / UM6P.
            </>,
            <>
              Fondateur de <strong>1337 AI</strong> — une communauté IA de plus de{' '}
              <span className="proof">300</span> membres à 1337 / UM6P.
            </>,
          )}
        </p>

        <ul className="bullets">
          <li>
            {t(
              'Founded & scaled 1337 AI as President; 2 bootcamps + 6 workshops (Python, ML, generative AI).',
              'Création et développement de 1337 AI en tant que président : 2 bootcamps et 6 ateliers (Python, ML, IA générative).',
            )}
          </li>
          <li>
            {t(
              'Co-mentor at ThinkAI 2023–24 and HackAI 2025, alongside mentors from Hugging Face and peers at those events.',
              'Co-mentor à ThinkAI 2023–24 et HackAI 2025, aux côtés de mentors de Hugging Face et de pairs.',
            )}
          </li>
          <li>
            {t(
              'Campus presence at UM6P — club booths, Discord onboarding, and student AI outreach.',
              'Présence sur le campus de l’UM6P : stands, accueil sur Discord et sensibilisation des étudiants à l’IA.',
            )}
          </li>
        </ul>

        <LinkRow>
          {links.map(({ label, fr, href }) => (
            <LinkChip key={href} href={href} target="_blank" rel="noopener noreferrer">
              {t(label, fr || label)}
            </LinkChip>
          ))}
        </LinkRow>
      </div>

      <PhotoGrid>
        {photos.map((photo, i) => (
          <PhotoFigure key={photo.src}>
            <PhotoButton
              type="button"
              $position={photo.position}
              $ratio="3 / 2"
              aria-label={`${t('View larger', 'Agrandir')}: ${photo.caption}`}
              onClick={() => setActiveIndex(i)}>
              <img src={photo.src} alt={photo.alt} width={420} height={420} loading="lazy" />
            </PhotoButton>
            <figcaption>{t(photo.caption, photo.fr || photo.caption)}</figcaption>
          </PhotoFigure>
        ))}
      </PhotoGrid>

      {lightbox}
    </StyledCommunitySection>
  );
};

export default Community;
