import React from 'react';
import styled from 'styled-components';
import {
  Hero,
  About,
  Jobs,
  Community,
  Certifications,
  Featured,
  Projects,
  Writing,
  Contact,
} from '@components';

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

const Home = () => (
  <StyledMainContainer className="fillHeight">
    <Hero />
    <Jobs />
    <Featured />
    <Projects />
    <Writing />
    <About />
    <Community />
    <Certifications />
    <Contact />
  </StyledMainContainer>
);

export default Home;
