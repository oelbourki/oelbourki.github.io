import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 88px 0 0;

  .intro {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 16px 40px;
  }

  .intro p {
    font-size: var(--size-lead);
    line-height: 1.5;
  }

  dl {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    margin: 36px 0 0;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--line);
  }

  dl div {
    padding: 20px 24px 22px;
    background: var(--panel);
  }

  dt {
    margin-bottom: 4px;
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: var(--soft);
  }

  @media (max-width: 860px) {
    padding-top: 64px;

    .intro,
    dl {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const facts = [
  ['Agents', 'LangGraph, DeepAgents, MCP'],
  ['Retrieval', 'GraphRAG, Neo4j, pgvector, Qdrant, reranking'],
  ['Models', 'vLLM, AWQ and GPTQ quantization, LoRA fine-tuning'],
  ['Evaluation', 'Retrieval metrics, LLM-as-judge, LangSmith'],
  ['Platform', 'Python, FastAPI, PyTorch, C++ and CUDA'],
  ['Cloud', 'Azure, GCP, Docker, Kubernetes'],
  ['Studied at', 'École 42 Paris, Expert in IT Architecture (RNCP level 7)'],
  ['And at', 'Ibn Tofaïl University, Master’s in Artificial Intelligence'],
  ['Speaks', 'Arabic, English and French'],
];

const About = () => (
  <Section id="about">
    <div className="wrap">
      <div className="intro">
        <h2>About</h2>
        <p>
          I trained in systems programming at 1337 and École 42, and in AI at Ibn Tofaïl. So I care
          about what happens under the model as much as what comes out of it: how the text was
          split, how the GPU is used, how you know the answer is right.
        </p>
      </div>
      <dl>
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default About;
