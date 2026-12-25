import React from 'react';
import PropTypes from 'prop-types';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { useLang } from '@i18n';

const StyledAboutSection = styled.section`
  max-width: 1100px;
  opacity: 1;
  visibility: visible;

  .inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 300px;
    grid-gap: 72px;
    padding-right: 14px;

    @media (max-width: 768px) {
      display: block;
      padding-right: 0;
    }
  }
`;

const StyledText = styled.div`
  color: var(--light-slate);
`;

const Facts = styled.dl`
  margin: 24px 0 0;

  div {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 2px 20px;
    padding: 10px 0;
    border-top: 0.5px solid var(--bg-border);
  }

  dt {
    color: var(--text-primary);
    font-weight: 500;
  }

  dd {
    margin: 0;
  }

  @media (max-width: 600px) {
    div {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const SkillsHeading = styled.h3`
  margin: 0 0 14px;
  font-size: var(--fz-xl);
  font-weight: 600;
  color: var(--text-primary);
`;

const AllGroups = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const SkillGroup = styled.div`
  min-width: 0;
  padding: 16px 18px;
  border: 0.5px solid var(--bg-border);
  border-radius: 10px;
  background: var(--bg-elevated);
`;

const GroupTitle = styled.h4`
  margin: 0 0 6px;
  font-size: var(--fz-xxs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
`;

const SkillLine = styled.p`
  margin: 0;
  font-size: var(--fz-sm);
  line-height: 1.55;
  color: var(--text-secondary);

  strong {
    color: var(--accent-bright);
    font-weight: 600;
  }
`;

const SkillsBlock = styled.div`
  margin-top: 44px;
  width: 100%;
`;

const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 36px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--accent);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: none;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      mix-blend-mode: normal;
      filter: grayscale(100%) contrast(1.05);
      transition: var(--transition);
    }

    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      border: 2px solid var(--accent);
      top: 14px;
      left: 14px;
      z-index: -1;
      pointer-events: none;
      transition: var(--transition);
    }
  }
`;

const skillCategories = [
  {
    id: 'agentic',
    label: 'Agentic AI',
    fr: 'IA agentique',
    skills: [{ name: 'LangGraph', highlight: true }, { name: 'DeepAgents' }, { name: 'MCP' }],
  },
  {
    id: 'rag',
    label: 'RAG & Document Intelligence',
    fr: 'RAG et documents',
    skills: [
      { name: 'GraphRAG', highlight: true },
      { name: 'Neo4j' },
      { name: 'pgvector' },
      { name: 'Qdrant' },
      { name: 'Reranking' },
    ],
  },
  {
    id: 'llm-eng',
    label: 'LLM Engineering',
    fr: 'Ingénierie LLM',
    skills: [{ name: 'vLLM', highlight: true }, { name: 'AWQ/GPTQ' }, { name: 'LoRA fine‑tuning' }],
  },
  {
    id: 'evaluation',
    label: 'Evaluation & Observability',
    fr: 'Évaluation et suivi',
    skills: [
      { name: 'RAG evaluation', fr: 'Évaluation RAG', highlight: true },
      { name: 'LLM‑as‑Judge' },
      { name: 'LangSmith' },
    ],
  },
  {
    id: 'mlops',
    label: 'Cloud & MLOps',
    fr: 'Cloud et MLOps',
    skills: [
      { name: 'Azure', highlight: true },
      { name: 'GCP' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    fr: 'Programmation',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'FastAPI' },
      { name: 'PyTorch' },
      { name: 'C++/CUDA' },
    ],
  },
];

const SkillTokens = ({ skills }) => {
  const { t } = useLang();

  return (
    <>
      {skills.map((s, i) => (
        <React.Fragment key={s.name}>
          {i > 0 && '\u00a0· '}
          {s.highlight ? <strong>{t(s.name, s.fr || s.name)}</strong> : s.name}
        </React.Fragment>
      ))}
    </>
  );
};

SkillTokens.propTypes = {
  skills: PropTypes.array.isRequired,
};

const About = () => {
  const { t } = useLang();

  return (
    <StyledAboutSection id="about">
      <h2 className="numbered-heading">{t('About Me', 'À propos')}</h2>

      <div className="inner">
        <StyledText>
          <p>
            {t(
              'I trained in systems programming at 1337 and École 42, and in AI at Ibn Tofaïl. So I care about what happens under the model as much as what comes out of it: how the text was split, how the GPU is used, and how you know the answer is right.',
              'Je me suis formé à la programmation système à 1337 et à l’École 42, et à l’IA à Ibn Tofaïl. Je m’intéresse donc autant à ce qui se passe sous le modèle qu’à ce qui en sort : comment le texte est découpé, comment le GPU est utilisé et comment vérifier que la réponse est juste.',
            )}
          </p>
          <Facts>
            <div>
              <dt>École 42, Paris</dt>
              <dd>
                {t(
                  'Expert in IT Architecture, RNCP level 7',
                  'Expert en architecture informatique, RNCP niveau 7',
                )}
              </dd>
            </div>
            <div>
              <dt>{t('Ibn Tofaïl University', 'Université Ibn Tofaïl')}</dt>
              <dd>
                {t(
                  'Master’s in Artificial Intelligence, BSc in Computer Science',
                  'Master en intelligence artificielle, licence en informatique',
                )}
              </dd>
            </div>
            <div>
              <dt>{t('Languages', 'Langues')}</dt>
              <dd>
                {t(
                  'Arabic (native), English (full professional), French (professional)',
                  'Arabe (langue maternelle), anglais (courant), français (professionnel)',
                )}
              </dd>
            </div>
          </Facts>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../../static/community/me.webp"
              width={500}
              quality={95}
              formats={['AUTO', 'WEBP']}
              alt="Otmane El Bourki, ThinkAI 2023"
            />
          </div>
        </StyledPic>
      </div>

      <SkillsBlock>
        <SkillsHeading>{t('Skills', 'Compétences')}</SkillsHeading>
        <AllGroups>
          {skillCategories.map(cat => (
            <SkillGroup key={cat.id}>
              <GroupTitle>{t(cat.label, cat.fr || cat.label)}</GroupTitle>
              <SkillLine>
                <SkillTokens skills={cat.skills} />
              </SkillLine>
            </SkillGroup>
          ))}
        </AllGroups>
      </SkillsBlock>
    </StyledAboutSection>
  );
};

export default About;
