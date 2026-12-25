import React from 'react';
import PropTypes from 'prop-types';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';

const StyledAboutSection = styled.section`
  max-width: 1100px;
  opacity: 1;
  visibility: visible;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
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
    grid-template-columns: 180px minmax(0, 1fr);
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
  font-size: var(--fz-md);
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
  font-size: 12px;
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
  margin-top: 2rem;
  width: 100%;
`;

const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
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
    skills: [{ name: 'LangGraph', highlight: true }, { name: 'DeepAgents' }, { name: 'MCP' }],
  },
  {
    id: 'rag',
    label: 'RAG & Document Intelligence',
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
    skills: [
      { name: 'vLLM', highlight: true },
      { name: 'AWQ/GPTQ' },
      { name: 'Fine-tuning (LoRA)' },
    ],
  },
  {
    id: 'evaluation',
    label: 'Evaluation & Observability',
    skills: [
      { name: 'RAG evaluation', highlight: true },
      { name: 'LLM-as-Judge' },
      { name: 'LangSmith' },
    ],
  },
  {
    id: 'mlops',
    label: 'Cloud & MLOps',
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
    skills: [
      { name: 'Python', highlight: true },
      { name: 'FastAPI' },
      { name: 'PyTorch' },
      { name: 'C++/CUDA' },
    ],
  },
];

const SkillTokens = ({ skills }) => (
  <>
    {skills.map((s, i) => (
      <React.Fragment key={s.name}>
        {i > 0 && ' · '}
        {s.highlight ? <strong>{s.name}</strong> : s.name}
      </React.Fragment>
    ))}
  </>
);

SkillTokens.propTypes = {
  skills: PropTypes.array.isRequired,
};

const About = () => (
  <StyledAboutSection id="about">
    <h2 className="numbered-heading">About Me</h2>

    <div className="inner">
      <StyledText>
        <p>
          I trained in systems programming at 1337 and École 42, and in AI at Ibn Tofaïl. So I care
          about what happens under the model as much as what comes out of it: how the text was
          split, how the GPU is used, and how you know the answer is right.
        </p>
        <Facts>
          <div>
            <dt>École 42, Paris</dt>
            <dd>Expert in IT Architecture, RNCP level 7</dd>
          </div>
          <div>
            <dt>Ibn Tofaïl University</dt>
            <dd>Master’s in Artificial Intelligence, BSc in Computer Science</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>Arabic (native), English (full professional), French (professional)</dd>
          </div>
        </Facts>
      </StyledText>

      <StyledPic>
        <div className="wrapper">
          <StaticImage
            className="img"
            src="../../images/me-headshot.jpg"
            width={500}
            quality={95}
            formats={['AUTO', 'WEBP']}
            alt="Professional headshot of Otmane El Bourki, AI Engineer"
          />
        </div>
      </StyledPic>
    </div>

    <SkillsBlock>
      <SkillsHeading>Skills</SkillsHeading>
      <AllGroups>
        {skillCategories.map(cat => (
          <SkillGroup key={cat.id}>
            <GroupTitle>{cat.label}</GroupTitle>
            <SkillLine>
              <SkillTokens skills={cat.skills} />
            </SkillLine>
          </SkillGroup>
        ))}
      </AllGroups>
    </SkillsBlock>
  </StyledAboutSection>
);

export default About;
