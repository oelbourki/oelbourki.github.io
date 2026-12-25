import React from 'react';
import { Link, graphql } from 'gatsby';
import kebabCase from 'lodash/kebabCase';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';

const Page = styled.main`
  padding: 56px 0 96px;
`;

const TagsPage = ({ data, location }) => (
  <Layout location={location} title="Tags">
    <Page>
      <div className="wrap">
        <p>
          <Link to="/writing">All writing</Link>
        </p>
        <h1>Tags</h1>
        <ul>
          {data.allMarkdownRemark.group.map(({ fieldValue, totalCount }) => (
            <li key={fieldValue}>
              <Link to={`/writing/tags/${kebabCase(fieldValue)}/`}>{fieldValue}</Link> ({totalCount}
              )
            </li>
          ))}
        </ul>
      </div>
    </Page>
  </Layout>
);

TagsPage.propTypes = {
  data: PropTypes.object.isRequired,
  location: PropTypes.object.isRequired,
};

export default TagsPage;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(limit: 2000, filter: { frontmatter: { draft: { ne: true } } }) {
      group(field: frontmatter___tags) {
        fieldValue
        totalCount
      }
    }
  }
`;
