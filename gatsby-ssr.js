import React from 'react';

// Apply a saved theme before first paint, so a dark-mode visitor never sees a white flash.
const setTheme = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([<script key="theme" dangerouslySetInnerHTML={{ __html: setTheme }} />]);
};
