/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/browser-apis/
 */

// Name the clicks worth counting: resume, email, LinkedIn and GitHub.
const eventFor = href => {
  if (/\/resume[^/]*\.pdf/.test(href)) {
    return ['Resume'];
  }
  if (href.startsWith('mailto:')) {
    return ['Email'];
  }
  if (/^https:\/\/(www\.)?linkedin\.com\//.test(href)) {
    return ['LinkedIn'];
  }
  const github = href.match(/^https:\/\/github\.com\/([^?#]+)/);
  return github ? ['GitHub', { page: github[1].replace(/\/$/, '') }] : null;
};

export const onClientEntry = () => {
  const track = e => {
    // auxclick also fires for the right button, which only opens a menu
    if (e.type === 'auxclick' && e.button !== 1) {
      return;
    }
    const link = e.target.closest && e.target.closest('a[href]');
    const event = link && eventFor(link.href);
    if (event && window.umami) {
      window.umami.track(...event);
    }
  };
  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);
};
