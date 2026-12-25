import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from 'styled-components';

const List = styled.ul`
  margin: 28px 0 0;
  padding: 0;
  border-top: 1px solid var(--line);
  list-style: none;

  li {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: 2px 32px;
    padding: 22px 0;
    border-bottom: 1px solid var(--line);
  }

  time {
    margin-top: 3px;
    color: var(--soft);
  }

  h3 {
    margin-bottom: 6px;
  }

  @media (max-width: 760px) {
    li {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const WritingList = ({ posts }) => (
  <List>
    {posts.map(({ frontmatter: { title, description, slug, date } }) => (
      <li key={slug}>
        <time dateTime={date.slice(0, 10)}>
          {new Date(date).toLocaleDateString('en-GB', {
            year: 'numeric',
            month: 'long',
            timeZone: 'UTC',
          })}
        </time>
        <div>
          <h3>
            <Link to={slug}>{title}</Link>
          </h3>
          <p>{description}</p>
        </div>
      </li>
    ))}
  </List>
);

WritingList.propTypes = {
  posts: PropTypes.array.isRequired,
};

export default WritingList;
