const themeButton = document.querySelector('[data-theme-toggle]');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;

try {
  const savedTheme = localStorage.getItem('blog-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.dataset.theme = savedTheme;
  }
} catch {
  // The theme can still be changed when browser storage is unavailable.
}

function isDark() {
  return (root.dataset.theme || (systemTheme.matches ? 'dark' : 'light')) === 'dark';
}

function updateThemeButton() {
  themeButton.textContent = isDark() ? '밝은 화면' : '어두운 화면';
}

updateThemeButton();
themeButton.hidden = false;
systemTheme.addEventListener('change', updateThemeButton);
themeButton.addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark';
  root.dataset.theme = theme;
  updateThemeButton();
  try {
    localStorage.setItem('blog-theme', theme);
  } catch {
    // Keep the current page's theme when storage is unavailable.
  }
});

const searchPanel = document.querySelector('[data-post-search]');
if (searchPanel) {
  const input = searchPanel.querySelector('input');
  const status = document.querySelector('[data-search-status]');
  const rows = Array.from(document.querySelectorAll('[data-post-index] > li'), (element) => ({
    element,
    text: element.querySelector('div').textContent.toLocaleLowerCase().normalize(),
  }));

  function filterPosts() {
    const query = input.value.trim().toLocaleLowerCase().normalize();
    const words = query ? query.split(/\s+/) : [];
    let visible = 0;
    for (const { element, text } of rows) {
      const matches = words.every((word) => text.includes(word));
      element.hidden = !matches;
      visible += Number(matches);
    }
    status.textContent = query ? (visible ? `검색 결과 ${visible}개` : '검색 결과가 없습니다.') : '';
  }

  input.addEventListener('input', filterPosts);
  window.addEventListener('pageshow', filterPosts);
  filterPosts();
  searchPanel.hidden = false;
}
