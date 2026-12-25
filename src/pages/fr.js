import React from 'react';
import PropTypes from 'prop-types';
import { Layout, Home } from '@components';

const FrenchPage = ({ location }) => (
  <Layout
    location={location}
    lang="fr"
    title="Otmane El Bourki, ingénieur IA"
    description="Ingénieur IA confirmé en Île-de-France : systèmes LLM en production, RAG et GraphRAG, IA agentique, optimisation de l’inférence.">
    <Home />
  </Layout>
);

FrenchPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default FrenchPage;
