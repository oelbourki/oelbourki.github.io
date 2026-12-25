import React from 'react';

// Apply a saved theme before first paint, so light-mode visitors never see a dark flash.
const setTheme = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([<script key="theme" dangerouslySetInnerHTML={{ __html: setTheme }} />]);
};
