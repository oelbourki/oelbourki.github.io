import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 88px 0;

  .photos {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin: 28px 0 0;
  }

  figure {
    margin: 0;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: var(--radius);
  }

  figcaption {
    margin-top: 8px;
    color: var(--soft);
    font-size: var(--size-small);
    line-height: 1.4;
  }

  h2 + p {
    margin-top: 14px;
  }

  h3 {
    margin: 48px 0 12px;
  }

  .certificates {
    columns: 2;
    column-gap: 32px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .certificates li {
    break-inside: avoid;
    padding: 5px 0;
  }

  @media (max-width: 760px) {
    padding: 64px 0;

    .photos {
      gap: 8px;
    }

    .certificates {
      columns: 1;
    }
  }
`;

const photos = [
  {
    src: '/community/ml-lecture-2022.jpg',
    alt: 'Otmane presenting an introduction to machine learning to a full room at 1337',
    caption: 'Teaching machine learning, 2022',
    position: 'center 40%',
  },
  {
    src: '/community/thinkai-2024-mentor.jpg',
    alt: 'Otmane at ThinkAI 2024 wearing a mentor badge',
    caption: 'Mentor at ThinkAI, 2024',
    position: 'center 18%',
  },
  {
    src: '/community/hackai-2025-mentor-backdrop.jpg',
    alt: 'Otmane in front of the HackAI 2025 backdrop',
    caption: 'Mentor at HackAI, 2025',
    position: 'center 26%',
  },
];

const verify = id => `https://www.coursera.org/account/accomplishments/verify/${id}`;

const certificates = [
  ['AI Infrastructure, Google Cloud, 2026', verify('XKGGNMQVK2RK')],
  ['Concurrent Programming with GPUs, Johns Hopkins, 2026', verify('N0MT16TO76P9')],
  ['Introduction to LangGraph, LangChain, 2025'],
  ['Red Teaming LLM Applications, DeepLearning.AI, 2025'],
  ['Building and Evaluating Advanced RAG, DeepLearning.AI, 2024'],
  ['Winter School on Generative AI, École Centrale Casablanca, 2024', '/winter_school.pdf'],
];

const Community = () => (
  <Section id="community">
    <div className="wrap">
      <h2>Community</h2>
      <p>
        I founded <a href="https://1337ai.hackai.ma/">1337 AI</a>, a student community of more than
        300 members, and ran two bootcamps and six workshops. I have mentored at the{' '}
        <a href="https://thinkai.ma/">ThinkAI</a> and <a href="https://hackai.ma/">HackAI</a>{' '}
        hackathons since 2023.
      </p>
      <div className="photos">
        {photos.map(({ src, alt, caption, position }) => (
          <figure key={src}>
            <img
              src={src}
              alt={alt}
              width={400}
              height={300}
              loading="lazy"
              style={{ objectPosition: position }}
            />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <h3>Certificates</h3>
      <ul className="certificates">
        {certificates.map(([name, url]) => (
          <li key={name}>{url ? <a href={url}>{name}</a> : name}</li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Community;
