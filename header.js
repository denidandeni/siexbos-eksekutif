// Header component injector (shared across pages)
(function(){
    const root = document.getElementById('header-root');
    if (!root) return;
    const rawTitle = document.title || 'SI ExBos';
    const pageTitle = rawTitle.split('\u2014')[0].split('—')[0].split(' - ')[0].trim() || 'SI ExBos';
    root.innerHTML = `
        <header class="fixed top-0 right-0 bg-white flex items-center justify-between px-8 py-4 gap-4 border-b" role="banner">
            <div>
                <a href="#" class="flex items-center space-x-3" aria-label="SI ExBos - Home">
                    <img src="https://sidasi-dispora.jakarta.go.id/img/logo.png" alt="SIDASI DISPORA Jakarta" class="w-28 h-auto object-contain"/>
                    <div>
                        <h1 class="text-lg font-semibold text-main">${pageTitle}</h1>
                        <p class="text-sm text-subtle">DISPORA Provinsi DKI Jakarta</p>
                    </div>
                </a>
            </div>
            <div class="flex items-center space-x-4">
                <div class="text-sm text-subtle mr-4">Periode: <strong id="period-chip">—</strong> A Data per <strong id="data-ref">—</strong></div>
                <span class="material-icons text-gray-500">notifications</span>
                <img alt="User avatar" class="w-10 h-10 rounded-full" src="https://placehold.co/40x40/E2E8F0/4A5568?text=P"/>
            </div>
        </header>
    `;
})();
