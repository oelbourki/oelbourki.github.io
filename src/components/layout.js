import React from 'react';
import PropTypes from 'prop-types';
import { Head, Header, Footer } from '@components';
import { GlobalStyle } from '@styles';

const Layout = ({ children, title, description, lang, bare }) => (
  <>
    <Head title={title} description={description} lang={lang} />
    <GlobalStyle />
    <a className="skip-to-content" href="#content">
      Skip to content
    </a>
    {!bare && <Header lang={lang} />}
    <div id="content">{children}</div>
    <Footer />
  </>
);

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  description: PropTypes.string,
  lang: PropTypes.string,
  /** The page places its own header, so it can sit on a coloured opening. */
  bare: PropTypes.bool,
};

export default Layout;
