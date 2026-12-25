import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import styled from 'styled-components';

const Section = styled.section`
  padding: 88px 0 0;

  .list {
    margin-top: 28px;
    border-top: 2px solid var(--ink);
  }

  .job {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: 4px 32px;
    padding: 26px 0;
    border-bottom: 1px solid var(--line);
  }

  .dates {
    margin: 4px 0 0;
    color: var(--soft);
  }

  .job h3 + p {
    margin-top: 6px;
  }

  .result {
    font-size: var(--size-lead);
    font-weight: 600;
    line-height: 1.45;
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

  @media (max-width: 760px) {
    padding-top: 64px;

    .job {
      grid-template-columns: minmax(0, 1fr);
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
          {jobs.nodes.map(({ frontmatter: { title, company, range, summary, result }, html }) => (
            <article className="job" key={company}>
              <p className="dates">{range}</p>
              <div>
                <h3>
                  {company}, {title}
                </h3>
                <p>{summary}</p>
                {result && (
                  <p className="result">
                    <mark>{result}</mark>
                  </p>
                )}
                <details>
                  <summary>What I built{company !== 'Independent' && ` at ${company}`}</summary>
                  <div dangerouslySetInnerHTML={{ __html: html }} />
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
