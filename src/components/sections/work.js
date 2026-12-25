import React from 'react';
import { graphql, Link, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import styled from 'styled-components';

const Section = styled.section`
  padding: 88px 0 0;

  .featured {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px 32px;
    margin-top: 28px;
  }

  .featured h3 {
    margin: 18px 0 6px;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    margin-top: 10px;
  }

  .more {
    margin: 44px 0 20px;
    padding: 0;
    border-top: 2px solid var(--ink);
    list-style: none;
  }

  .more li {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: 2px 32px;
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
  }

  .more a {
    font-weight: 600;
  }

  @media (max-width: 760px) {
    padding-top: 64px;

    .featured,
    .more li {
      grid-template-columns: minmax(0, 1fr);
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
        <h2>Projects you can run</h2>
        <div className="featured">
          {featured.nodes.map(({ frontmatter: { title, github, cta, alt, cover }, html }) => (
            <article key={title}>
              <GatsbyImage image={getImage(cover)} alt={alt || ''} />
              <h3>{title}</h3>
              <div dangerouslySetInnerHTML={{ __html: html }} />
              <p className="links">
                <a href={github}>Code on GitHub</a>
                {cta && <Link to={cta}>Read the design notes</Link>}
              </p>
            </article>
          ))}
        </div>
        <ul className="more">
          {projects.nodes.map(({ frontmatter: { title, github }, html }) => (
            <li key={title}>
              <span>
                <a href={github}>{title}</a>
              </span>
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </li>
          ))}
        </ul>
        <Link to="/archive">All projects</Link>
      </div>
    </Section>
  );
};

export default Work;
