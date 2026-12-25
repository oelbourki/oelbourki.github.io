import React from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';

const Section = styled.section`
  padding: 88px 0 0;

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: 32px;
    margin-top: 28px;
  }

  .photo {
    max-width: 260px;
  }

  dl {
    margin: 28px 0 0;
    border-top: 2px solid var(--ink);
  }

  dl div {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 7fr);
    gap: 2px 24px;
    padding: 13px 0;
    border-bottom: 1px solid var(--line);
  }

  dt {
    font-weight: 600;
  }

  dd {
    margin: 0;
  }

  .lead {
    font-size: var(--size-lead);
    line-height: 1.45;
  }

  @media (max-width: 760px) {
    padding-top: 64px;

    .grid,
    dl div {
      grid-template-columns: minmax(0, 1fr);
    }

    .photo {
      max-width: 180px;
    }
  }
`;

const facts = [
  ['Agents', 'LangGraph, DeepAgents, MCP'],
  ['Retrieval', 'GraphRAG, Neo4j, pgvector, Qdrant, reranking'],
  ['Models', 'vLLM, AWQ and GPTQ quantization, LoRA fine-tuning'],
  ['Evaluation', 'Retrieval metrics, LLM-as-judge, LangSmith'],
  ['Platform', 'Python, FastAPI, PyTorch, C++ and CUDA, Azure, GCP, Docker, Kubernetes'],
  [
    'Education',
    'École 42 Paris, Expert in IT Architecture (RNCP level 7). Master’s in Artificial Intelligence, Ibn Tofaïl University.',
  ],
  ['Languages', 'Arabic (native), English (full professional), French (professional)'],
];

const About = () => (
  <Section id="about">
    <div className="wrap">
      <h2>About</h2>
      <div className="grid">
        <div className="photo">
          <StaticImage
            src="../../images/me-headshot.jpg"
            width={520}
            quality={90}
            placeholder="none"
            formats={['AUTO', 'WEBP']}
            alt="Otmane El Bourki"
          />
        </div>
        <div>
          <p className="lead">
            I trained in systems programming at 1337 and École 42, and in AI at Ibn Tofaïl. So I
            care about what happens under the model as much as what comes out of it: how the text
            was split, how the GPU is used, how you know the answer is right.
          </p>
          <dl>
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </Section>
);

export default About;
