import React from 'react';
import { Link, graphql } from 'gatsby';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout, WritingList } from '@components';

const Page = styled.main`
  padding: 56px 0 96px;
`;

const TagTemplate = ({ pageContext: { tag }, data, location }) => (
  <Layout
    location={location}
    title={`Tagged: ${tag}`}
    description={`Posts tagged ${tag}: notes on AI engineering, LLM systems, and production ML from Otmane El Bourki.`}>
    <Page>
      <div className="wrap">
        <p>
          <Link to="/writing">All writing</Link>
        </p>
        <h1>{tag}</h1>
        <WritingList posts={data.allMarkdownRemark.nodes} />
      </div>
    </Page>
  </Layout>
);

TagTemplate.propTypes = {
  pageContext: PropTypes.shape({ tag: PropTypes.string.isRequired }).isRequired,
  data: PropTypes.object.isRequired,
  location: PropTypes.object.isRequired,
};

export default TagTemplate;

export const pageQuery = graphql`
  query($tag: String!) {
    allMarkdownRemark(
      limit: 2000
      sort: { fields: [frontmatter___date], order: DESC }
      filter: { frontmatter: { tags: { in: [$tag] } } }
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
