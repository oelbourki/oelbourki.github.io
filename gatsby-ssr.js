import React from 'react';

// Apply a saved theme before first paint, so light-mode visitors never see a dark flash.
const setTheme = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

// Opening any page with ?notrack=1 stops counting this browser; ?notrack=0 counts it again.
const setTracking = `try{var n=new URLSearchParams(location.search).get('notrack');if(n==='1')localStorage.setItem('umami.disabled','1');if(n==='0')localStorage.removeItem('umami.disabled')}catch(e){}`;

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script key="theme" dangerouslySetInnerHTML={{ __html: setTheme }} />,
    <script key="tracking" dangerouslySetInnerHTML={{ __html: setTracking }} />,
    // Cookie-free visit counts. Previews and local builds are ignored through data-domains.
    <script
      key="umami"
      defer
      src="https://cloud.umami.is/script.js"
      data-website-id="7a791400-47d3-4307-aca6-dfb81b5e75bf"
      data-domains="oelbourki.com,www.oelbourki.com"
    />,
  ]);
};
