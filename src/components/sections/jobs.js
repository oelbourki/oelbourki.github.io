import React, { useEffect, useRef } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import styled from 'styled-components';
import { useLang } from '@i18n';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledJobsSection = styled.section`
  max-width: 1100px;

  .subheading {
    margin: 40px 0 18px;
    font-size: var(--fz-xxl);
  }

  ol {
    ${({ theme }) => theme.mixins.resetList};
    position: relative;
    border-left: 2px solid var(--bg-border);
  }
`;

const Job = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 250px;
  gap: 6px 32px;
  margin-left: 28px;
  padding: 22px 24px 16px;
  border: 0.5px solid var(--bg-border);
  border-radius: 10px;
  background: var(--bg-elevated);

  & + & {
    margin-top: 16px;
  }

  /* Marker on the timeline; the current job is filled in. */
  &:before {
    content: '';
    position: absolute;
    top: 28px;
    left: -36px;
    width: 12px;
    height: 12px;
    border: 2px solid var(--accent);
    border-radius: 50%;
    background: var(--bg-primary);
  }

  &.current:before {
    background: var(--accent);
  }

  h3 {
    margin: 0;
    font-size: var(--fz-lg);
    line-height: 1.35;

    span {
      color: var(--accent-bright);
      font-weight: 500;
    }
  }

  .range {
    margin: 2px 0 10px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
  }

  .summary {
    margin: 0;
    color: var(--light-slate);
  }

  .result {
    align-self: start;
    margin: 0;
    padding-left: 20px;
    border-left: 0.5px solid var(--bg-border);
    color: var(--text-secondary);
    font-size: var(--fz-xs);
    line-height: 1.4;

    strong {
      display: block;
      margin-bottom: 2px;
      color: var(--accent-bright);
      font-size: var(--fz-xl);
      font-weight: 600;
      letter-spacing: -0.02em;
      line-height: 1.25;
    }
  }

  details {
    grid-column: 1 / -1;
  }

  summary {
    width: fit-content;
    padding: 4px 0;
    color: var(--accent-bright);
    font-size: var(--fz-xs);
    cursor: pointer;
  }

  summary:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul a {
    color: var(--accent-bright);
    display: inline;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul {
    ${({ theme }) => theme.mixins.fancyList};
    margin-top: 10px;
    color: var(--light-slate);
    font-size: var(--fz-sm);
  }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    margin-left: 18px;
    padding: 18px;

    &:before {
      left: -26px;
    }

    .result {
      padding: 4px 0 4px 14px;
      border-left: 2px solid var(--accent);
    }
  }
`;

const Jobs = () => {
  const { t } = useLang();
  const data = useStaticQuery(graphql`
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
            group
            range
            summary
            result
            context
            fr {
              title
              range
              summary
              result
              context
              details
            }
          }
          html
        }
      }
    }
  `);

  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig(200, 0.05));
  }, []);

  const all = data.jobs.nodes;

  const timeline = entries => (
    <ol>
      {entries.map(({ frontmatter, html }) => {
        const { company } = frontmatter;
        const { title, range, summary, result, context } = t(frontmatter, frontmatter.fr);
        return (
          <Job key={company} className={company === 'ALTEN' ? 'current' : undefined}>
            <div>
              <h3>
                {title}{' '}
                <span>@ {company === 'Independent' ? t(company, 'Indépendant') : company}</span>
              </h3>
              <p className="range">{range}</p>
              <p className="summary">{summary}</p>
            </div>
            {result && (
              <p className="result">
                <strong>{result}</strong>
                {context}
              </p>
            )}
            <details>
              <summary>{t('Details', 'Détails')}</summary>
              {t(
                <div dangerouslySetInnerHTML={{ __html: html }} />,
                <ul>
                  {frontmatter.fr.details.map(item => (
                    <li key={item} dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>,
              )}
            </details>
          </Job>
        );
      })}
    </ol>
  );

  return (
    <StyledJobsSection id="jobs" ref={revealContainer}>
      <h2 className="numbered-heading">{t('Where I’ve Worked', 'Expérience')}</h2>

      {timeline(all.filter(({ frontmatter }) => !frontmatter.group))}

      <h3 className="subheading">{t('Education and leadership', 'Formation et engagement')}</h3>
      {timeline(all.filter(({ frontmatter }) => frontmatter.group))}
    </StyledJobsSection>
  );
};

export default Jobs;
