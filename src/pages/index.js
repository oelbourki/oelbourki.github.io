import React from 'react';
import PropTypes from 'prop-types';
import { graphql, Link } from 'gatsby';
import styled from 'styled-components';
import { StaticImage } from 'gatsby-plugin-image';
import {
  Layout,
  Header,
  Batching,
  Experience,
  Work,
  WritingList,
  About,
  Community,
  Contact,
} from '@components';
import { dark } from '../styles/variables';
import { email } from '@config';

const Opening = styled.div`
  ${dark};
  padding-bottom: 56px;

  .intro {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 270px;
    gap: 32px 72px;
    align-items: end;
    padding-top: 36px;
    padding-bottom: 52px;
  }

  h1 {
    max-width: 12.5em;
  }

  .lead {
    max-width: 36em;
    margin-top: 24px;
    color: var(--soft);
    font-size: var(--size-lead);
    line-height: 1.5;
  }

  .lead strong {
    color: var(--ink);
    font-weight: 500;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .photo {
    border-radius: var(--radius);
  }

  @media (max-width: 860px) {
    .intro {
      grid-template-columns: minmax(0, 1fr);
      padding-top: 16px;
      padding-bottom: 40px;
    }

    .photo {
      order: -1;
      width: 104px;
    }
  }
`;

const WritingSection = styled.section`
  padding: 88px 0 0;

  .all {
    display: inline-block;
    margin-top: 20px;
  }

  @media (max-width: 760px) {
    padding-top: 64px;
  }
`;

const IndexPage = ({ location, data }) => (
  <Layout location={location} bare>
    <main>
      <Opening>
        <Header />
        <div className="wrap intro">
          <div>
            <h1>I make language models fast, grounded and useful</h1>
            <p className="lead">
              I’m <strong>Otmane El Bourki</strong>, an <strong>AI engineer</strong> with 3+ years
              in production, working between Paris and Rabat. I build retrieval, agents and
              inference, currently at ALTEN.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                See my work
              </a>
              <a className="button quiet" href="/resume.pdf">
                Resume
              </a>
              <a className="button quiet" href={`mailto:${email}`}>
                Email
              </a>
            </div>
          </div>
          <StaticImage
            className="photo"
            src="../images/me-headshot.jpg"
            width={540}
            quality={90}
            placeholder="none"
            loading="eager"
            formats={['AUTO', 'WEBP']}
            alt="Otmane El Bourki"
          />
        </div>
        <Batching />
      </Opening>
      <Experience />
      <Work />
      <About />
      <WritingSection id="writing">
        <div className="wrap">
          <h2>Writing</h2>
          <WritingList posts={data.posts.nodes} />
          <Link className="all" to="/writing">
            All writing
          </Link>
        </div>
      </WritingSection>
      <Community />
      <Contact />
    </main>
  </Layout>
);

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default IndexPage;

export const pageQuery = graphql`
  {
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
          date
        }
      }
    }
  }
`;
