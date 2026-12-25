import React from 'react';
import { graphql, Link, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import Trace from '../trace';

const Section = styled.section`
  padding: 88px 0 0;

  .lead {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 8px 40px;
    align-items: end;
    margin: 36px 0 22px;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 20px;
    margin: 20px 0 24px;
  }

  .card {
    display: flex;
    flex-direction: column;
    grid-column: span 2;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--panel);
    transition: border-color 0.2s;
  }

  .card:hover {
    border-color: var(--accent);
  }

  .card.wide {
    grid-column: span 3;
  }

  .body {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 22px 24px 20px;
  }

  .body h3 {
    margin-bottom: 6px;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    margin-top: auto;
    padding-top: 14px;
    font-size: var(--size-small);
    font-weight: 500;
  }

  @media (max-width: 760px) {
    padding-top: 64px;

    .lead {
      grid-template-columns: minmax(0, 1fr);
    }

    .card,
    .card.wide {
      grid-column: 1 / -1;
    }
  }
`;

const Work = () => {
  const { featured, projects } = useStaticQuery(graphql`
    query {
      featured: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/featured/" }
          frontmatter: { cover: { publicURL: { ne: null } } }
        }
        sort: { fields: [frontmatter___order], order: ASC }
      ) {
        nodes {
          frontmatter {
            title
            github
            cta
            alt
            cover {
              childImageSharp {
                gatsbyImageData(width: 580, placeholder: NONE, formats: [AUTO, WEBP])
              }
            }
          }
          html
        }
      }
      projects: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/projects/" }
          frontmatter: { showInProjects: { ne: false } }
        }
        sort: { fields: [frontmatter___order], order: ASC }
      ) {
        nodes {
          frontmatter {
            title
            github
          }
          html
        }
      }
    }
  `);

  return (
    <Section id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="lead">
          <h3>GraphRAG engine for financial documents</h3>
          <p>
            Answers questions across contracts and filings, and shows the clause behind every
            statement. Built with Neo4j, vector and full-text search.{' '}
            <Link to="/writing/graphrag-production">Read how it works</Link>
          </p>
        </div>
        <Trace />
        <div className="cards">
          {featured.nodes.map(({ frontmatter: { title, github, cta, alt, cover }, html }) => (
            <article className="card wide" key={title}>
              <GatsbyImage image={getImage(cover)} alt={alt || ''} />
              <div className="body">
                <h3>{title}</h3>
                <div dangerouslySetInnerHTML={{ __html: html }} />
                <p className="links">
                  <a href={github}>Code on GitHub</a>
                  {cta && <Link to={cta}>Design notes</Link>}
                </p>
              </div>
            </article>
          ))}
          {projects.nodes.map(({ frontmatter: { title, github }, html }) => (
            <article className="card" key={title}>
              <div className="body">
                <h3>{title}</h3>
                <div dangerouslySetInnerHTML={{ __html: html }} />
                <p className="links">
                  <a href={github}>Code on GitHub</a>
                </p>
              </div>
            </article>
          ))}
        </div>
        <Link to="/archive">All projects</Link>
      </div>
    </Section>
  );
};

export default Work;
