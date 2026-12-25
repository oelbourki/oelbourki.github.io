import React from 'react';
import { graphql, Link } from 'gatsby';
import kebabCase from 'lodash/kebabCase';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';

const Article = styled.main`
  padding: 56px 0 96px;

  .wrap {
    max-width: 808px;
  }

  h1 {
    margin-bottom: 20px;
    font-size: clamp(32px, 4.6vw, 48px);
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 14px;
    color: var(--soft);
  }

  h2 {
    margin: 2em 0 0.6em;
    font-size: var(--size-lead);
  }

  table {
    width: 100%;
    margin: 1.5em 0;
    border-collapse: collapse;
  }

  th,
  td {
    padding: 10px 12px 10px 0;
    border-bottom: 1px solid var(--line);
    text-align: left;
    vertical-align: top;
  }

  th {
    border-bottom: 1px solid var(--line);
  }

  @media (max-width: 520px) {
    table {
      display: block;
      overflow-x: auto;
      font-size: var(--size-small);
      line-height: 1.4;
    }
  }

  li + li {
    margin-top: 6px;
  }

  pre {
    overflow-x: auto;
  }

  :not(pre) > code {
    overflow-wrap: anywhere;
    padding: 0.1em 0.3em;
    background: var(--panel);
  }
`;

const PostTemplate = ({ data, location }) => {
  const { frontmatter, html } = data.markdownRemark;
  const { title, description, date, tags } = frontmatter;

  return (
    <Layout location={location} title={title} description={description}>
      <Article>
        <div className="wrap">
          <p>
            <Link to="/writing">All writing</Link>
          </p>
          <h1>{title}</h1>
          <p className="meta">
            <time dateTime={date.slice(0, 10)}>
              {new Date(date).toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC',
              })}
            </time>
            {(tags || []).map(tag => (
              <Link key={tag} to={`/writing/tags/${kebabCase(tag)}/`}>
                {tag}
              </Link>
            ))}
          </p>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Article>
    </Layout>
  );
};

PostTemplate.propTypes = {
  data: PropTypes.object.isRequired,
  location: PropTypes.object.isRequired,
};

export default PostTemplate;

export const pageQuery = graphql`
  query($path: String!) {
    markdownRemark(frontmatter: { slug: { eq: $path } }) {
      html
      frontmatter {
        title
        description
        date
        slug
        tags
      }
    }
  }
`;
