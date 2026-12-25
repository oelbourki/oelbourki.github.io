import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';
import { email } from '@config';

const StyledFrench = styled.main`
  padding: 56px 0 96px;

  .wrap {
    max-width: 808px;
  }

  h1 {
    margin-bottom: 20px;
    font-size: clamp(32px, 4.6vw, 48px);
  }

  h2 {
    margin: 56px 0 20px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--line);
  }

  .item {
    margin-bottom: 28px;
  }

  .item p {
    margin: 0;
  }
`;

const jobs = [
  {
    title: 'ALTEN, AI Engineer',
    dates: 'Juin 2026 – aujourd’hui',
    text:
      'Conception et mise en production d’une plateforme de recherche de références par IA (RAG, reranking, évaluation) pour les équipes commerciales et les directeurs.',
  },
  {
    title: 'Indépendant, AI Engineer',
    dates: 'Févr. 2026 – juin 2026',
    text:
      'codibox, moteur open source d’exécution Python isolée (PyPI) ; plateforme immobilière multi-agents ; plateforme GraphRAG sur Neo4j pour la due diligence financière.',
  },
  {
    title: 'Impactera, AI Engineer',
    dates: 'Févr. 2025 – févr. 2026',
    text:
      'Plateforme multi-agents (LangGraph, FastAPI) : production des rapports ramenée d’une demi-journée à 30 minutes. RAG auto-correctif avec citation des sources et routage entre cinq fournisseurs de LLM.',
  },
  {
    title: 'Tetricks, Founding AI Engineer',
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
      <div className="wrap">
        <h1>Je conçois des IA qui montrent d’où viennent leurs réponses</h1>
        <p>
          Je suis Otmane El Bourki, ingénieur IA entre Paris et Rabat, avec plus de trois ans
          d’expérience en production. Je travaille sur la recherche documentaire, les agents et
          l’inférence pour des systèmes LLM. J’ai aussi fondé 1337 AI, une communauté de plus de 300
          membres.
        </p>

        <h2>Expérience</h2>
        {jobs.map(({ title, dates, text }) => (
          <div className="item" key={title}>
            <h3>{title}</h3>
            <p className="soft">{dates}</p>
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
          Expert en architecture informatique, École 42 Paris (RNCP niveau 7). Master en
          intelligence artificielle, Université Ibn Tofaïl
        </p>
        <p>Arabe (langue maternelle), anglais (courant), français (professionnel)</p>

        <h2>Échangeons</h2>
        <p>
          J’échange toujours avec plaisir avec des équipes qui travaillent sur des systèmes LLM en
          production, en particulier en Île-de-France.
        </p>
        <a className="button" href={`mailto:${email}`}>
          Me contacter
        </a>
      </div>
    </StyledFrench>
  </Layout>
);

FrenchPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default FrenchPage;
