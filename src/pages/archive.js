import React from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';

const Page = styled.main`
  padding: 56px 0 96px;

  ul {
    margin: 28px 0 0;
    padding: 0;
    border-top: 1px solid var(--line);
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: 64px minmax(0, 3fr) minmax(0, 8fr);
    gap: 2px 24px;
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
  }

  strong {
    font-weight: 600;
  }

  @media (max-width: 760px) {
    li {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const ArchivePage = ({ location, data }) => (
  <Layout
    location={location}
    title="All projects"
    description="Project archive: LLM, RAG, agentic AI, MLOps, and systems work by Otmane El Bourki.">
    <Page>
      <div className="wrap">
        <h1>All projects</h1>
        <ul>
          {data.allMarkdownRemark.nodes.map(({ frontmatter: { title, date, github }, html }) => (
            <li key={title}>
              <span className="soft">{date.slice(0, 4)}</span>
              <strong>{github ? <a href={github}>{title}</a> : title}</strong>
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </li>
          ))}
        </ul>
      </div>
    </Page>
  </Layout>
);

ArchivePage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default ArchivePage;

export const pageQuery = graphql`
  {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/(projects|featured)/" } }
      sort: { fields: [frontmatter___date], order: DESC }
    ) {
      nodes {
        frontmatter {
          date
          title
          github
        }
        html
      }
    }
  }
`;
