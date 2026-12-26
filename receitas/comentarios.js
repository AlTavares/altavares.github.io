(() => {
  const categoryId = 'DIC_kwDOCDOsdM4DOYJG';

  const section = document.createElement('section');
  section.id = 'comentarios';
  section.innerHTML = '<h2>Comentários</h2><div class="giscus"></div>';
  document.currentScript.before(section);

  const client = document.createElement('script');
  client.src = 'https://giscus.app/client.js';
  client.async = true;
  client.crossOrigin = 'anonymous';
  Object.assign(client.dataset, {
    repo: 'AlTavares/altavares.github.io',
    repoId: 'MDEwOlJlcG9zaXRvcnkxMzc2MDQyMTI=',
    category: 'Announcements',
    categoryId,
    mapping: 'pathname',
    strict: '1',
    reactionsEnabled: '1',
    inputPosition: 'top',
    theme: 'light',
    lang: 'pt',
    loading: 'lazy'
  });
  section.append(client);
})();
