import React from 'react';
import { Link } from 'gatsby';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';

const Page = styled.main`
  padding: 96px 0;

  p {
    margin: 20px 0;
  }
`;

const NotFoundPage = ({ location }) => (
  <Layout location={location} title="Page not found">
    <Page>
      <div className="wrap">
        <h1>This page isn’t here</h1>
        <p>
          The address may have changed. The projects and articles are all linked from the start.
        </p>
        <Link className="button" to="/">
          Go to the homepage
        </Link>
      </div>
    </Page>
  </Layout>
);

NotFoundPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default NotFoundPage;
