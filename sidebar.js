// Sidebar component injector (keeps markup consistent across pages)
(function(){
    const root = document.getElementById('sidebar-root');
    if (!root) return;
    root.innerHTML = `
    <aside class="fixed top-0 left-0 h-screen w-20 sidebar-dark flex flex-col items-center py-4 shadow-lg z-50">
            <!-- Logo -->
            <div class="mb-5">
                <svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#FF4A55"/>
                    <path d="M2 17L12 22L22 17L12 12L2 17Z" fill="#FF4A55" fill-opacity="0.6"/>
                    <path d="M22 7L12 12L12 22L22 17V7Z" fill="#FF4A55"/>
                    <path d="M2 7L12 12L12 22L2 17V7Z" fill="#FF4A55" fill-opacity="0.6"/>
                </svg>
            </div>

            <!-- Main Navigation -->
            <nav class="flex flex-col items-center space-y-4 flex-grow">
                <a class="p-3 nav-item rounded-lg" href="index.html" title="Dashboard">
                    <span class="material-icons">widgets</span>
                </a>
                <a class="p-3 nav-item rounded-lg" href="keuangan.html" title="Keuangan">
                    <span class="material-icons">account_balance_wallet</span>
                </a>
                <a class="p-3 nav-item rounded-lg" href="program-kegiatan.html" title="Program & Kegiatan">
                    <span class="material-icons">assignment</span>
                </a>
                <a class="p-3 nav-item rounded-lg" href="unit-lembaga.html" title="Unit & Lembaga">
                    <span class="material-icons">business</span>
                </a>
            </nav>

            <!-- Bottom Navigation -->
            <div class="flex flex-col items-center space-y-4">
                <a href="#" class="p-3 nav-item rounded-lg" title="Pengaturan">
                    <span class="material-icons">settings</span>
                </a>
                <a href="#" class="p-3 nav-item rounded-lg" title="Profil">
                    <span class="material-icons">account_circle</span>
                </a>
            </div>
        </aside>
    `;

    // Set active link based on pathname
    try {
        const links = root.querySelectorAll('a.nav-item');
        const currentPath = location.pathname.split('/').pop() || 'index.html';
        links.forEach(a => {
            const href = a.getAttribute('href');
            if (href === currentPath) {
                a.classList.add('active');
                a.setAttribute('aria-current', 'page');
            } else {
                a.classList.remove('active');
                a.removeAttribute('aria-current');
            }
        });
    } catch(e){
        console.error("Failed to set active sidebar link", e);
    }
})();
