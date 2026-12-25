import React from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout, WritingList } from '@components';

const Page = styled.main`
  padding: 56px 0 96px;
`;

const WritingPage = ({ location, data }) => (
  <Layout
    location={location}
    title="Writing"
    description="Technical notes on GraphRAG, multi-agent systems, RAG, and production LLM engineering by Otmane El Bourki.">
    <Page>
      <div className="wrap">
        <h1>Writing</h1>
        <WritingList posts={data.allMarkdownRemark.nodes} />
      </div>
    </Page>
  </Layout>
);

WritingPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default WritingPage;

export const pageQuery = graphql`
  {
    allMarkdownRemark(
      filter: {
        fileAbsolutePath: { regex: "/content/posts/" }
        frontmatter: { draft: { ne: true } }
      }
      sort: { fields: [frontmatter___date], order: DESC }
    ) {
      nodes {
        frontmatter {
          title
          description
          slug
          date
        }
      }
    }
  }
`;
