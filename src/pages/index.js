import React from 'react';
import PropTypes from 'prop-types';
import { Layout, Home } from '@components';

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <Home />
  </Layout>
);

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default IndexPage;
