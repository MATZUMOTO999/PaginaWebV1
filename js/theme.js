(function () {
    const storageKey = 'ies-huanta-theme';
    const root = document.documentElement;

    const savedTheme = localStorage.getItem(storageKey);
    const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : preferredTheme;

    root.setAttribute('data-theme', initialTheme);

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        localStorage.setItem(storageKey, theme);

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#101827' : '#103c72');

        const button = document.querySelector('.theme-toggle');
        if (button) {
            const isDark = theme === 'dark';
            button.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
            button.setAttribute('title', isDark ? 'Modo claro' : 'Modo oscuro');
            button.setAttribute('aria-pressed', String(isDark));
            button.innerHTML = isDark
                ? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
                : '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 15.2A9 9 0 1 1 8.8 3a7 7 0 0 0 12.2 12.2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.addEventListener('click', function () {
            setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        });
        document.body.appendChild(button);
        setTheme(root.getAttribute('data-theme'));
    });
})();
