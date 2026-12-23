import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from 'styled-components';
import { Layout } from '@components';
import { email } from '@config';

const StyledFrench = styled.main`
  max-width: 820px;

  h1 {
    margin: 0 0 10px;
    font-size: clamp(34px, 5.5vw, 46px);
  }

  h2 {
    margin: 56px 0 20px;
    font-size: clamp(22px, 4vw, 28px);
  }

  h3 {
    margin: 0 0 4px;
    font-size: var(--fz-lg);
  }

  p,
  li {
    color: var(--text-secondary);
    line-height: 1.65;
  }

  strong {
    color: var(--text-primary);
    font-weight: 600;
  }

  a:not(.cta) {
    ${({ theme }) => theme.mixins.inlineLink};
  }

  .meta {
    margin: 0 0 12px;
    font-family: var(--font-mono);
    font-size: 13px;
  }

  .role {
    margin: 0 0 18px;
    color: var(--accent-bright);
    font-size: clamp(17px, 2.2vw, 21px);
  }

  .item {
    margin-bottom: 28px;
  }

  .item p {
    margin: 0;
  }

  .cta {
    ${({ theme }) => theme.mixins.bigButton};
    display: inline-block;
    margin-top: 12px;
  }
`;

const jobs = [
  {
    title: 'AI Engineer · ALTEN (A3)',
    dates: 'Juin 2026 – aujourd’hui',
    text:
      'Conception et mise en production d’une plateforme de recherche de références par IA (RAG, reranking, évaluation) pour les équipes commerciales et les directeurs.',
  },
  {
    title: 'AI Engineer · Indépendant',
    dates: 'Févr. 2026 – juin 2026',
    text:
      'codibox, moteur open source d’exécution Python isolée (PyPI) ; plateforme immobilière multi-agents ; plateforme GraphRAG sur Neo4j pour la due diligence financière.',
  },
  {
    title: 'AI Engineer · Impactera',
    dates: 'Févr. 2025 – févr. 2026',
    text:
      'Plateforme multi-agents (LangGraph, FastAPI) : production des rapports ramenée d’une demi-journée à 30 minutes. RAG auto-correctif avec citation des sources et routage entre cinq fournisseurs de LLM.',
  },
  {
    title: 'Founding AI Engineer · Tetricks',
    dates: 'Juin 2023 – juin 2024',
    text:
      'Inférence LLM avec vLLM et quantification AWQ/GPTQ : débit multiplié par 3 et coûts réduits de 47 %. Fine-tuning de Llama 2 et génération de descriptions de chambres par Vision-LLM.',
  },
];

const FrenchPage = ({ location }) => (
  <Layout
    location={location}
    lang="fr"
    title="Otmane El Bourki, ingénieur IA"
    description="Ingénieur IA confirmé en Île-de-France : systèmes LLM en production, RAG et GraphRAG, IA agentique, optimisation de l’inférence.">
    <StyledFrench>
      <p className="meta">
        Paris / Île-de-France · Rabat, Maroc · <Link to="/">English version</Link>
      </p>
      <h1>Otmane El Bourki</h1>
      <p className="role">Ingénieur IA · plus de 3 ans d’expérience en production</p>
      <p>
        Je conçois et mets en production des systèmes LLM, RAG et agentiques. Résultat marquant :{' '}
        <strong>un débit d’inférence multiplié par 3 pour un coût réduit de 47 %</strong>. Je suis
        aussi le fondateur de 1337 AI, une communauté de plus de 300 membres.
      </p>

      <h2>Expérience</h2>
      {jobs.map(({ title, dates, text }) => (
        <div className="item" key={title}>
          <h3>{title}</h3>
          <p className="meta">{dates}</p>
          <p>{text}</p>
        </div>
      ))}

      <h2>Compétences</h2>
      <p>
        <strong>IA agentique et RAG :</strong> LangGraph, GraphRAG, Neo4j, pgvector, Qdrant
        <br />
        <strong>LLM :</strong> vLLM, AWQ/GPTQ, fine-tuning (LoRA), évaluation
        <br />
        <strong>Cloud et développement :</strong> Azure, GCP, Docker, Kubernetes, Python, FastAPI
      </p>

      <h2>Formation et langues</h2>
      <p>
        Expert en architecture informatique, École 42 Paris (RNCP niveau 7) · Master en intelligence
        artificielle, Université Ibn Tofaïl
      </p>
      <p>Arabe (langue maternelle) · Anglais (courant) · Français (professionnel)</p>

      <h2>Échangeons</h2>
      <p>
        J’échange toujours avec plaisir avec des équipes qui travaillent sur des systèmes LLM en
        production, en particulier en Île-de-France.
      </p>
      <a className="cta" href={`mailto:${email}`}>
        Me contacter
      </a>
    </StyledFrench>
  </Layout>
);

FrenchPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default FrenchPage;
