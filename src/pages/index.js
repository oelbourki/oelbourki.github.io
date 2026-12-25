import React from 'react';
import PropTypes from 'prop-types';
import { graphql, Link } from 'gatsby';
import styled from 'styled-components';
import {
  Layout,
  Trace,
  Experience,
  Work,
  WritingList,
  About,
  Community,
  Contact,
} from '@components';
import { email } from '@config';

const Intro = styled.section`
  padding: 44px 0 48px;

  .wrap {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 24px 48px;
    align-items: end;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 20px;
  }

  @media (max-width: 900px) {
    padding: 24px 0 36px;

    .wrap {
      grid-template-columns: minmax(0, 1fr);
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
  <Layout location={location}>
    <main>
      <Intro>
        <div className="wrap">
          <h1>I build AI that can show where its answers come from</h1>
          <div>
            <p>
              I’m Otmane, an AI engineer working between Paris and Rabat. I spend my time on
              retrieval, agents and inference for LLM systems that people use at work, currently at
              ALTEN.
            </p>
            <div className="actions">
              <a className="button" href={`mailto:${email}`}>
                Email me
              </a>
              <a className="button quiet" href="/resume.pdf">
                Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </Intro>
      <Trace />
      <Experience />
      <Work />
      <WritingSection id="writing">
        <div className="wrap">
          <h2>Writing</h2>
          <WritingList posts={data.posts.nodes} />
          <Link className="all" to="/writing">
            All writing
          </Link>
        </div>
      </WritingSection>
      <About />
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
