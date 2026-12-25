import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import styled from 'styled-components';

const Section = styled.section`
  padding: 88px 0 0;

  .list {
    margin-top: 36px;
  }

  .job {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr) minmax(0, 300px);
    gap: 6px 40px;
    padding: 26px 0;
    border-top: 1px solid var(--line);
  }

  .dates {
    margin: 3px 0 0;
    color: var(--soft);
    font-size: var(--size-small);
  }

  .job h3 + p {
    margin-top: 6px;
  }

  .result {
    margin: 0;
    font-size: var(--size-small);
    color: var(--soft);
  }

  .result strong {
    display: block;
    margin-bottom: 2px;
    color: var(--accent);
    font-size: 27px;
    font-weight: 600;
    letter-spacing: -0.035em;
    line-height: 1.15;
  }

  summary {
    width: fit-content;
    padding: 6px 0;
    color: var(--soft);
    font-size: var(--size-small);
    cursor: pointer;
  }

  summary:hover {
    color: var(--ink);
  }

  details ul {
    margin: 6px 0 0;
    padding-left: 20px;
    max-width: 72ch;
  }

  details li + li {
    margin-top: 8px;
  }

  @media (max-width: 860px) {
    padding-top: 64px;

    .job {
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
    }
  }
`;

const Experience = () => {
  const { jobs } = useStaticQuery(graphql`
    query {
      jobs: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/jobs/" }
          frontmatter: { summary: { ne: null } }
        }
        sort: { fields: [frontmatter___date], order: DESC }
      ) {
        nodes {
          frontmatter {
            title
            company
            range
            summary
            result
            context
          }
          html
        }
      }
    }
  `);

  return (
    <Section id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <div className="list">
          {jobs.nodes.map(
            ({ frontmatter: { title, company, range, summary, result, context }, html }) => (
              <article className="job" key={company}>
                <p className="dates">{range}</p>
                <div>
                  <h3>
                    {company}, {title}
                  </h3>
                  <p>{summary}</p>
                  <details>
                    <summary>What I built{company !== 'Independent' && ` at ${company}`}</summary>
                    <div dangerouslySetInnerHTML={{ __html: html }} />
                  </details>
                </div>
                {result && (
                  <p className="result">
                    <strong>{result}</strong>
                    {context}
                  </p>
                )}
              </article>
            ),
          )}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
