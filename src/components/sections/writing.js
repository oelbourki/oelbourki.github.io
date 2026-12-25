import React from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import styled from 'styled-components';
import { useLang } from '@i18n';

const StyledWriting = styled.section`
  max-width: 1100px;

  .posts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 20px;

    @media (max-width: 768px) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .post {
    display: block;
    padding: 22px 24px;
    border: 0.5px solid var(--bg-border);
    border-radius: 10px;
    background: var(--bg-elevated);

    &:hover {
      border-color: var(--accent-border);
      color: inherit;
    }

    h3 {
      margin-bottom: 8px;
      font-size: var(--fz-lg);
      line-height: 1.35;
    }

    p {
      margin: 0;
      color: var(--text-secondary);
      font-size: var(--fz-sm);
    }
  }
`;

const Writing = () => {
  const { t } = useLang();
  const data = useStaticQuery(graphql`
    query {
      posts: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/posts/" } }
        sort: { fields: [frontmatter___date], order: DESC }
        limit: 2
      ) {
        nodes {
          frontmatter {
            title
            description
            slug
            fr {
              title
              summary
            }
          }
        }
      }
    }
  `);

  return (
    <StyledWriting id="writing">
      <h2 className="numbered-heading">{t('Writing', 'Articles')}</h2>
      <div className="posts">
        {data.posts.nodes.map(({ frontmatter: { title, description, slug, fr } }) => (
          <Link className="post" key={slug} to={slug}>
            <h3>{t(title, fr?.title)}</h3>
            <p>{t(description, fr?.summary)}</p>
          </Link>
        ))}
      </div>
      <Link className="inline-link" to="/writing">
        {t('All writing', 'Tous les articles')}
      </Link>
    </StyledWriting>
  );
};

export default Writing;
