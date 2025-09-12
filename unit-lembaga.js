// Unit & Lembaga Page JavaScript
function initUnitLembagaPage() {
    try {
        populateData(); // Call this first to ensure data is on the page
        initializeCharts();
        initializeChatbot();
        initializeTabs();
        initializeSearch();

        // Set active sidebar link is now handled by sidebar.js


        // Populate header quick stats
        const stats = UNIT_DATA?.quickStats;
        if (stats) {
            const unitCountEl = document.getElementById('unit-count');
            if (unitCountEl) unitCountEl.textContent = `${stats.totalUnits} Unit Aktif`;
        }

        console.log('unit-lembaga initialized successfully');
    } catch (err) {
        console.error('Error during unit-lembaga initialization', err);
    }
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(initUnitLembagaPage, 10);
} else {
    document.addEventListener('DOMContentLoaded', initUnitLembagaPage);
}

// Use shared data from placeholder
// Source data normalization: prefer the global placeholder, otherwise use an in-file SAMPLE_DATA fallback
const SRC = window.EX_BOS_DATA && window.EX_BOS_DATA.unit_lembaga ? window.EX_BOS_DATA.unit_lembaga : null;

// Compact SAMPLE_DATA fallback (minimal but usable for previews)
const SAMPLE_DATA = {
    units: [
        { id: 'ppop', name: 'PPOP', category: 'ppop', type: 'PPOP', head: 'Kepala PPOP', contact: '021-5000000', email: 'ppop@dispora.jakarta.go.id', icon: 'school', color: 'indigo', budget: { allocated: 157894736842, realized: 150000000000, percentage: 95 }, activities: { completed: 34, ongoing: 4, delayed: 2, total: 40 }, kpi: { q1: 82, q2: 88, q3: 92, target: 92 }, facilities: ['Training Center'], partners: ['KONI DKI'], featured_program: 'Pembinaan Atlet Nasional' },
        { id: 'dinas-pusat', name: 'Dinas Pusat', category: 'dinas', type: 'Dinas', head: 'Kepala Dinas', contact: '021-1000000', email: 'dinas@dispora.jakarta.go.id', icon: 'account_balance', color: 'blue', budget: { allocated: 133333333333, realized: 120000000000, percentage: 90 }, activities: { completed: 20, ongoing: 7, delayed: 3, total: 30 }, kpi: { q1: 75, q2: 80, q3: 85, target: 85 }, facilities: ['Stadion Utama'], partners: ['KONI DKI'], featured_program: 'Festival Pemuda Jakarta' }
    ],
    collaborativeEvents: [],
    disposisiData: [],
    importantLetters: [],
    facilityInventory: [],
    activityProgress: [],
    quickStats: { totalUnits: 2, totalBudget: 307227070175, totalRealized: 270000000000, avgRealization: 92.5, totalActivities: 70, completedActivities: 54, totalFacilities: 2, avgKPI: 89 }
};

// Assign UNIT_DATA from SRC or SAMPLE_DATA and normalize fields
const UNIT_DATA = {
    units: SRC?.units && SRC.units.length ? SRC.units : SAMPLE_DATA.units,
    collaborativeEvents: SRC?.collaborativeEvents && SRC.collaborativeEvents.length ? SRC.collaborativeEvents : SAMPLE_DATA.collaborativeEvents,
    disposisiData: SRC?.disposisiData && SRC.disposisiData.length ? SRC.disposisiData : SAMPLE_DATA.disposisiData,
    importantLetters: SRC?.importantLetters && SRC.importantLetters.length ? SRC.importantLetters : SAMPLE_DATA.importantLetters,
    facilityInventory: SRC?.facilityInventory && SRC.facilityInventory.length ? SRC.facilityInventory : SAMPLE_DATA.facilityInventory,
    activityProgress: SRC?.activityProgress && SRC.activityProgress.length ? SRC.activityProgress : SAMPLE_DATA.activityProgress,
    quickStats: SRC?.quickStats || SAMPLE_DATA.quickStats
};

// Debug logs to help verify data wiring in the browser console
console.log('UNIT_DATA initialized. units:', UNIT_DATA.units.length);
if (UNIT_DATA.units.length) console.log('Sample unit[0]:', UNIT_DATA.units[0]);

// Ensure UNIT_DATA picks up the exact arrays from the shared object if available
if (window.EX_BOS_DATA && window.EX_BOS_DATA.unit_lembaga) {
    const src = window.EX_BOS_DATA.unit_lembaga;
    UNIT_DATA.units = src.units || UNIT_DATA.units;
    UNIT_DATA.collaborativeEvents = src.collaborativeEvents || UNIT_DATA.collaborativeEvents;
    UNIT_DATA.disposisiData = src.disposisiData || UNIT_DATA.disposisiData;
    UNIT_DATA.importantLetters = src.importantLetters || UNIT_DATA.importantLetters;
    UNIT_DATA.facilityInventory = src.facilityInventory || UNIT_DATA.facilityInventory;
    UNIT_DATA.activityProgress = src.activityProgress || UNIT_DATA.activityProgress;
    UNIT_DATA.quickStats = src.quickStats || UNIT_DATA.quickStats;
}

// (duplicate SAMPLE_DATA removed — UNIT_DATA already normalized above)

function initializeCharts() {
    // Budget Chart
    const budgetCtx = document.getElementById('budgetChart');
    if (budgetCtx) {
        const units = UNIT_DATA.units;
        new Chart(budgetCtx, {
            type: 'bar',
            data: {
                labels: units.map(u => u.name.replace('Sudin ', '')),
                datasets: [
                    {
                        label: 'Anggaran',
                        data: units.map(u => u.budget.allocated / 1000000000),
                        backgroundColor: '#E5E7EB',
                        borderRadius: 4
                    },
                    {
                        label: 'Realisasi',
                        data: units.map(u => u.budget.realized / 1000000000),
                        backgroundColor: '#3B82F6',
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top' },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': Rp ' + context.raw.toFixed(1) + ' Miliar';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Rp ' + value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    // Activity Chart
    const activityCtx = document.getElementById('activityChart');
    if (activityCtx) {
        const units = UNIT_DATA.units;
        new Chart(activityCtx, {
            type: 'bar',
            data: {
                labels: units.map(u => u.name.replace('Sudin ', '')),
                datasets: [
                    {
                        label: 'Selesai',
                        data: units.map(u => u.activities.completed),
                        backgroundColor: '#10B981'
                    },
                    {
                        label: 'Berjalan',
                        data: units.map(u => u.activities.ongoing),
                        backgroundColor: '#3B82F6'
                    },
                    {
                        label: 'Tertunda',
                        data: units.map(u => u.activities.delayed),
                        backgroundColor: '#EF4444'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: {
                    x: { stacked: true },
                    y: { stacked: true, beginAtZero: true }
                }
            }
        });
    }

    // KPI Trend Chart
    const kpiTrendCtx = document.getElementById('kpiTrendChart');
    if (kpiTrendCtx) {
        // create a chart instance holder
        try {
            renderKPITrend('Q3 2025');
        } catch (e) {
            console.error('Failed to render KPI trend chart', e);
            const parent = kpiTrendCtx.parentElement;
            if (parent) parent.innerHTML = '<div class="p-6 text-sm text-gray-500">Data KPI tidak tersedia untuk preview.</div>';
        }
    }

    // Collaboration Chart
    const collaborationCtx = document.getElementById('collaborationChart');
    if (collaborationCtx) {
        const events = UNIT_DATA.collaborativeEvents;
        const eventCounts = {};
        events.forEach(event => {
            const month = new Date(event.date).toLocaleDateString('id-ID', { month: 'short' });
            eventCounts[month] = (eventCounts[month] || 0) + 1;
        });

        new Chart(collaborationCtx, {
            type: 'line',
            data: {
                labels: Object.keys(eventCounts),
                datasets: [{
                    label: 'Event Kolaborasi',
                    data: Object.values(eventCounts),
                    borderColor: '#14B8A6',
                    backgroundColor: 'rgba(20, 184, 166, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }

    // Radar Chart for Comparison
    const radarCtx = document.getElementById('radarChart');
    if (radarCtx) {
        const topUnits = UNIT_DATA.units.slice(0, 4);
        new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Realisasi Anggaran', 'Kegiatan Selesai', 'KPI Q3', 'Fasilitas', 'Kemitraan'],
                datasets: topUnits.map((unit, index) => ({
                    label: unit.name.replace('Sudin ', ''),
                    data: [
                        unit.budget.percentage,
                        (unit.activities.completed / unit.activities.total) * 100,
                        unit.kpi.q3,
                        unit.facilities.length * 20,
                        unit.partners.length * 25
                    ],
                    borderColor: getChartColor(index),
                    backgroundColor: getChartColor(index, 0.2),
                    pointBackgroundColor: getChartColor(index)
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
}

// Chart instances so we can update/destroy
window.__EX_CHARTS = window.__EX_CHARTS || {};

function renderKPITrend(period) {
    const ctx = document.getElementById('kpiTrendChart');
    if (!ctx) return;
    const units = (UNIT_DATA.units && UNIT_DATA.units.length > 0) ? UNIT_DATA.units.slice(0, 5) : SAMPLE_DATA.units;

    // destroy existing
    if (window.__EX_CHARTS.kpiTrend) {
        try { window.__EX_CHARTS.kpiTrend.destroy(); } catch(e){}
        window.__EX_CHARTS.kpiTrend = null;
    }

    const labels = ['Q1 2025', 'Q2 2025', 'Q3 2025'];
    const datasets = units.map((unit, index) => ({
        label: unit.name.replace('Sudin ', ''),
        data: [unit.kpi?.q1 || 0, unit.kpi?.q2 || 0, unit.kpi?.q3 || 0],
        borderColor: getChartColor(index),
        backgroundColor: getChartColor(index, 0.1),
        tension: 0.4
    }));

    try {
        window.__EX_CHARTS.kpiTrend = new Chart(ctx, {
            type: 'line',
            data: { labels, datasets },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
                scales: { y: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%' } } }
            }
        });
    } catch (err) {
        console.error('Chart.js error', err);
        const parent = ctx.parentElement;
        if (parent) parent.innerHTML = '<div class="p-6 text-sm text-gray-500">Chart tidak dapat ditampilkan.</div>';
    }
}

function populateData() {
    // Debug: ensure we have units
    console.log('UNIT_DATA units count:', UNIT_DATA.units ? UNIT_DATA.units.length : 0);

    // Populate Unit Profiles
    if (!UNIT_DATA.units || UNIT_DATA.units.length === 0) {
        const container = document.getElementById('unit-profiles');
        if (container) container.innerHTML = '<div class="p-4 text-sm text-gray-500">Tidak ada data unit untuk ditampilkan.</div>';
    } else {
        populateUnitProfiles();
    }
    
    // Populate Budget Ranking
    populateBudgetRanking();
    
    // Populate Featured Programs
    populateFeaturedPrograms();
    
    // Populate KPI Leaderboard
    populateKPILeaderboard();
    
    // Populate Facility Usage
    populateFacilityUsage();
    
    // Populate Inventory Table
    populateInventoryTable();
    
    // Populate Disposisi Status
    populateDisposisiStatus();
    
    // Populate Important Letters
    populateImportantLetters();
    
    // Populate Partners List
    populatePartnersList();
    
    // Populate Comparison Table
    populateComparisonTable();
    
    // Populate Best Performers Summary Cards
    populateBestPerformers();
    
    // Add quick stats to console for debugging
    displayQuickStats();
}

function populateUnitProfiles() {
    const container = document.getElementById('unit-profiles');
    if (container) {
        // Build HTML with defensive guards to avoid runtime errors
        container.innerHTML = UNIT_DATA.units.map(unit => {
            const perc = unit?.budget?.percentage;
            const percText = (typeof perc === 'number') ? perc.toFixed(1) + '%' : 'N/A';
            const widthStyle = (typeof perc === 'number') ? `width: ${perc}%` : 'width: 0%';
            const completed = unit?.activities?.completed ?? 0;
            const totalActs = unit?.activities?.total ?? 0;
            return `
            <div class="card unit-card hover:shadow-lg transition-all duration-300 cursor-pointer" data-unit="${unit.category || 'all'}" onclick="viewUnitDetail('${unit.id || ''}')">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 rounded-lg" style="background-color: rgba(59,130,246,0.08)">
                        <span class="material-icons text-blue-600">${unit.icon || 'account_balance'}</span>
                    </div>
                    <div class="text-right">
                        <div class="text-sm text-gray-500">${unit.type || ''}</div>
                        <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                </div>
                <h3 class="font-bold text-gray-900 mb-2">${unit.name || 'Nama Unit'}</h3>
                <div class="space-y-2 text-sm">
                    <div class="flex items-center text-gray-600">
                        <span class="material-icons text-xs mr-1">person</span>
                        <span class="truncate">${unit.head || '-'}</span>
                    </div>
                    <div class="flex items-center text-gray-600">
                        <span class="material-icons text-xs mr-1">phone</span>
                        <span>${unit.contact || '-'}</span>
                    </div>
                    <div class="flex items-center text-gray-600">
                        <span class="material-icons text-xs mr-1">email</span>
                        <span class="truncate">${unit.email || '-'}</span>
                    </div>
                </div>
                <div class="mt-4 pt-3 border-t border-gray-100">
                    <div class="flex justify-between text-xs">
                        <span class="text-gray-500">Realisasi Anggaran</span>
                        <span class="font-semibold text-blue-600">${percText}</span>
                    </div>
                    <div class="mt-1 bg-gray-200 rounded-full h-1">
                        <div class="h-1 rounded-full bg-blue-500" style="${widthStyle}"></div>
                    </div>
                    <div class="mt-2 text-xs text-gray-600">${completed}/${totalActs} kegiatan selesai</div>
                </div>
            </div>
        `}).join('');
    }
}

function populateBudgetRanking() {
    const container = document.getElementById('budget-ranking');
    if (container) {
        const sortedUnits = [...UNIT_DATA.units].sort((a, b) => b.budget.percentage - a.budget.percentage);
        container.innerHTML = sortedUnits.map((unit, index) => `
            <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg ${index < 3 ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200' : ''}">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 rounded-full ${index < 3 ? 'bg-yellow-500' : 'bg-gray-400'} text-white flex items-center justify-center text-sm font-bold">
                        ${index + 1}
                    </div>
                    <div>
                        <div class="font-medium text-sm">${unit.name}</div>
                        <div class="text-xs text-gray-600">${fmtRp(unit.budget.realized)}</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="font-bold ${index < 3 ? 'text-yellow-600' : 'text-gray-600'}">${unit.budget.percentage.toFixed(1)}%</div>
                </div>
            </div>
        `).join('');
    }
}

function populateFeaturedPrograms() {
    const container = document.getElementById('featured-programs');
    if (container) {
        container.innerHTML = UNIT_DATA.units.slice(0, 4).map(unit => `
            <div class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-center space-x-3 mb-3">
                    <div class="bg-${unit.color}-100 p-2 rounded-lg">
                        <span class="material-icons text-${unit.color}-600 text-sm">${unit.icon}</span>
                    </div>
                    <div>
                        <h4 class="font-medium text-gray-900">${unit.name}</h4>
                        <p class="text-xs text-gray-500">${unit.type}</p>
                    </div>
                </div>
                <p class="text-sm text-gray-700 mb-3">${unit.featured_program}</p>
                <div class="flex justify-between items-center text-xs">
                    <span class="text-gray-500">Status: </span>
                    <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full">Aktif</span>
                </div>
            </div>
        `).join('');
    }
}

function populateKPILeaderboard() {
    const container = document.getElementById('kpi-leaderboard');
    if (container) {
        const sortedUnits = [...UNIT_DATA.units].sort((a, b) => b.kpi.q3 - a.kpi.q3);
        if (!sortedUnits || sortedUnits.length === 0) {
            container.innerHTML = '<div class="text-sm text-gray-500 p-3">Tidak ada data KPI untuk ditampilkan.</div>';
            return;
        }

        container.innerHTML = sortedUnits.map((unit, index) => `
            <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg ${index < 3 ? 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200' : ''}">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 rounded-full ${index < 3 ? 'bg-blue-500' : 'bg-gray-400'} text-white flex items-center justify-center text-sm font-bold">
                        ${index + 1}
                    </div>
                    <div>
                        <div class="font-medium text-sm">${unit.name}</div>
                        <div class="text-xs text-gray-600">Target: ${unit.kpi.target}%</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="font-bold ${index < 3 ? 'text-blue-600' : 'text-gray-600'}">${unit.kpi.q3}%</div>
                </div>
            </div>
        `).join('');
    }
}

// bind KPI period selector to redraw chart and leaderboard
const kpiPeriodSelect = document.getElementById('kpi-period');
if (kpiPeriodSelect) {
    kpiPeriodSelect.addEventListener('change', function() {
        const val = this.value;
        renderKPITrend(val);
        populateKPILeaderboard();
    });
}

function populateFacilityUsage() {
    const container = document.getElementById('facility-usage');
    if (container) {
        // Create more realistic usage data based on facility conditions
        const usageData = UNIT_DATA.units.map(unit => {
            const inventory = UNIT_DATA.facilityInventory || [];
            const unitFacilities = inventory.filter(item => item.unit === unit.name);
            
            // Calculate usage based on facility conditions
            let totalCapacity = 0;
            let goodConditionCapacity = 0;
            unitFacilities.forEach(facility => {
                totalCapacity += facility.capacity;
                if (facility.condition === 'Sangat Baik' || facility.condition === 'Baik') {
                    goodConditionCapacity += facility.capacity;
                }
            });
            
            // Usage percentage based on capacity and condition
            const baseUsage = totalCapacity > 0 ? (goodConditionCapacity / totalCapacity) * 100 : 75;
            const usage = Math.min(95, Math.max(60, baseUsage + (Math.random() * 20 - 10))); // Add some variance
            
            return {
                unit: unit.name,
                facilities: unitFacilities.length || unit.facilities.length,
                usage: Math.round(usage),
                mainFacilities: unitFacilities.length > 0 ? 
                    unitFacilities.slice(0, 2).map(f => f.facility) : 
                    unit.facilities.slice(0, 2)
            };
        });

        container.innerHTML = usageData.map(item => `
            <div class="border border-gray-200 rounded-lg p-3">
                <div class="flex justify-between items-center mb-2">
                    <span class="font-medium text-sm">${item.unit}</span>
                    <span class="text-xs text-gray-500">${item.facilities} fasilitas</span>
                </div>
                <div class="flex items-center space-x-2">
                    <div class="flex-1 bg-gray-200 rounded-full h-2">
                        <div class="h-2 rounded-full ${item.usage > 80 ? 'bg-green-500' : item.usage > 60 ? 'bg-yellow-500' : 'bg-red-500'}" style="width: ${item.usage}%"></div>
                    </div>
                    <span class="text-xs font-medium">${item.usage}%</span>
                </div>
                <div class="mt-1 text-xs text-gray-600">
                    Fasilitas utama: ${item.mainFacilities.join(', ')}
                </div>
            </div>
        `).join('');
    }
}

function populateInventoryTable() {
    const container = document.getElementById('inventory-table');
    if (container) {
    const inventoryData = UNIT_DATA.facilityInventory || [];

        container.innerHTML = inventoryData.slice(0, 10).map(item => `
            <tr class="border-b border-gray-100">
                <td class="py-2 text-sm">${item.unit}</td>
                <td class="py-2 text-sm">${item.facility}</td>
                <td class="py-2">
                    <span class="px-2 py-1 rounded-full text-xs ${getConditionClass(item.condition)}">${item.condition}</span>
                </td>
                <td class="py-2 text-sm">${item.capacity} orang</td>
            </tr>
        `).join('');
    }
}

function populateDisposisiStatus() {
    const container = document.getElementById('disposisi-status');
    if (container) {
    const disposisiData = UNIT_DATA.disposisiData || [];

        container.innerHTML = disposisiData.map(item => `
            <div class="border border-gray-200 rounded-lg p-3">
                <div class="flex justify-between items-center mb-2">
                    <span class="font-medium text-sm">${item.unit}</span>
                    <span class="text-xs text-gray-500">${item.total} disposisi</span>
                </div>
                <div class="space-y-1 text-xs">
                    <div class="flex justify-between">
                        <span class="text-green-600">Selesai: ${item.completed}</span>
                        <span class="text-blue-600">Proses: ${item.ongoing}</span>
                        <span class="text-red-600">Pending: ${item.pending}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function populateImportantLetters() {
    const container = document.getElementById('important-letters');
    if (container) {
    const letters = UNIT_DATA.importantLetters || [];

        container.innerHTML = letters.slice(0, 6).map(letter => `
            <div class="border border-gray-200 rounded-lg p-3">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <div class="font-medium text-sm">${letter.from}</div>
                        <div class="text-xs text-gray-600">${letter.subject}</div>
                    </div>
                    <span class="px-2 py-1 rounded-full text-xs ${getPriorityClass(letter.priority)}">${letter.priority}</span>
                </div>
                <div class="text-xs text-gray-500">${formatDate(letter.date)}</div>
            </div>
        `).join('');
    }
}

function populatePartnersList() {
    const container = document.getElementById('partners-list');
    if (container) {
        const allPartners = [...new Set(UNIT_DATA.units.flatMap(unit => unit.partners))];
        container.innerHTML = allPartners.slice(0, 6).map(partner => `
            <div class="flex items-center space-x-3 p-2 border border-gray-200 rounded-lg">
                <div class="bg-teal-100 p-2 rounded-lg">
                    <span class="material-icons text-teal-600 text-sm">business</span>
                </div>
                <span class="text-sm font-medium">${partner}</span>
            </div>
        `).join('');
    }
}

function populateComparisonTable() {
    const container = document.getElementById('comparison-table');
    if (container) {
        const sortedUnits = [...UNIT_DATA.units].sort((a, b) => b.budget.percentage - a.budget.percentage);
        container.innerHTML = sortedUnits.map((unit, index) => `
            <tr class="border-b border-gray-100">
                <td class="py-2 font-medium text-sm">${unit.name}</td>
                <td class="py-2 text-sm">${unit.budget.percentage.toFixed(1)}%</td>
                <td class="py-2 text-sm">${unit.activities.completed}/${unit.activities.total}</td>
                <td class="py-2 text-sm">${unit.kpi.q3}%</td>
                <td class="py-2">
                    <span class="w-6 h-6 rounded-full ${index < 3 ? 'bg-yellow-500' : 'bg-gray-400'} text-white flex items-center justify-center text-xs font-bold">
                        ${index + 1}
                    </span>
                </td>
            </tr>
        `).join('');
    }
}

function populateBestPerformers() {
    // Find best budget performer
    const bestBudgetUnit = UNIT_DATA.units.reduce((best, unit) => 
        unit.budget.percentage > best.budget.percentage ? unit : best
    );
    
    // Find best activity performer (most completed activities)
    const bestActivityUnit = UNIT_DATA.units.reduce((best, unit) => 
        unit.activities.completed > best.activities.completed ? unit : best
    );
    
    // Find best KPI performer
    const bestKPIUnit = UNIT_DATA.units.reduce((best, unit) => 
        unit.kpi.q3 > best.kpi.q3 ? unit : best
    );
    
    // Update best budget card
    const bestBudgetElement = document.getElementById('best-budget');
    const bestBudgetDesc = document.getElementById('best-budget-desc');
    if (bestBudgetElement) bestBudgetElement.textContent = bestBudgetUnit.name;
    if (bestBudgetDesc) bestBudgetDesc.textContent = `${bestBudgetUnit.budget.percentage.toFixed(1)}% realisasi`;

    // Update best activity card
    const bestActivityElement = document.getElementById('best-activity');
    const bestActivityDescEl = document.getElementById('best-activity-desc');
    if (bestActivityElement) bestActivityElement.textContent = bestActivityUnit.name;
    if (bestActivityDescEl) bestActivityDescEl.textContent = `${bestActivityUnit.activities.completed} kegiatan selesai`;

    // Update best KPI card
    const bestKPIElement = document.getElementById('best-kpi');
    const bestKpiDescEl = document.getElementById('best-kpi-desc');
    if (bestKPIElement) bestKPIElement.textContent = bestKPIUnit.name;
    if (bestKpiDescEl) bestKpiDescEl.textContent = `${bestKPIUnit.kpi.q3}% capaian KPI`;
}

function displayQuickStats() {
    const stats = UNIT_DATA?.quickStats;
    if (stats) {
        console.log('📊 Unit & Lembaga Quick Stats:', {
            'Total Unit': stats.totalUnits,
            'Total Anggaran': fmtRp(stats.totalBudget),
            'Total Realisasi': fmtRp(stats.totalRealized), 
            'Rata-rata Realisasi': stats.avgRealization.toFixed(1) + '%',
            'Total Kegiatan': stats.totalActivities,
            'Kegiatan Selesai': stats.completedActivities,
            'Total Fasilitas': stats.totalFacilities,
            'Rata-rata KPI': stats.avgKPI.toFixed(1) + '%'
        });
    }
}

// Helper Functions
function getChartColor(index, opacity = 1) {
    const colors = [
        `rgba(59, 130, 246, ${opacity})`,   // blue
        `rgba(16, 185, 129, ${opacity})`,   // green
        `rgba(245, 158, 11, ${opacity})`,   // yellow
        `rgba(239, 68, 68, ${opacity})`,    // red
        `rgba(139, 92, 246, ${opacity})`,   // purple
        `rgba(20, 184, 166, ${opacity})`,   // teal
        `rgba(249, 115, 22, ${opacity})`    // orange
    ];
    return colors[index % colors.length];
}

function getConditionClass(condition) {
    switch (condition) {
        case 'Sangat Baik': return 'bg-green-100 text-green-800';
        case 'Baik': return 'bg-blue-100 text-blue-800';
        case 'Perlu Perbaikan': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function getPriorityClass(priority) {
    switch (priority) {
        case 'High': return 'bg-red-100 text-red-800';
        case 'Medium': return 'bg-yellow-100 text-yellow-800';
        case 'Low': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function fmtRp(num) {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR',
        maximumFractionDigits: 0 
    }).format(num);
}

// Tab Functions
function initializeTabs() {
    const tabs = document.querySelectorAll('.unit-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => {
                t.classList.remove('active', 'border-blue-600', 'text-blue-600');
                t.classList.add('border-transparent', 'text-gray-500');
            });
            
            // Add active class to clicked tab
            this.classList.add('active', 'border-blue-600', 'text-blue-600');
            this.classList.remove('border-transparent', 'text-gray-500');
            
            // Filter units
            filterUnits(this.dataset.unit);
        });
    });
}

function filterUnits(category) {
    const unitCards = document.querySelectorAll('.unit-card');
    unitCards.forEach(card => {
        if (category === 'all' || card.dataset.unit === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Search Function
function initializeSearch() {
    const searchInput = document.getElementById('unit-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            searchUnits(query);
        });
    }
}

function searchUnits(query) {
    const unitCards = document.querySelectorAll('.unit-card');
    unitCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Unit Detail Function
function viewUnitDetail(unitId) {
    const unit = UNIT_DATA.units.find(u => u.id === unitId);
    if (unit) {
        alert(`Detail ${unit.name}\n\nPenanggung Jawab: ${unit.head}\nRealisasi Anggaran: ${unit.budget.percentage.toFixed(1)}%\nKegiatan Selesai: ${unit.activities.completed}/${unit.activities.total}\nKPI Q3: ${unit.kpi.q3}%\n\nProgram Unggulan: ${unit.featured_program}`);
    }
}

// Export Functions
function exportUnitToPDF() {
    window.print();
}

function exportUnitToExcel() {
    const data = [
        ['Unit', 'Realisasi Anggaran (%)', 'Kegiatan Selesai', 'KPI Q3 (%)', 'Penanggung Jawab'],
        ...UNIT_DATA.units.map(unit => [
            unit.name,
            unit.budget.percentage.toFixed(1),
            `${unit.activities.completed}/${unit.activities.total}`,
            unit.kpi.q3,
            unit.head
        ])
    ];
    
    const csv = data.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'unit-lembaga-data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Enhanced Chat Responses for Unit Page
function getUnitChatResponse(message) {
    const lowerMessage = message.toLowerCase();
    const stats = UNIT_DATA?.quickStats;
    
    if (lowerMessage.includes('realisasi') && (lowerMessage.includes('tertinggi') || lowerMessage.includes('terbaik'))) {
        const bestUnit = UNIT_DATA.units.reduce((best, unit) => 
            unit.budget.percentage > best.budget.percentage ? unit : best
        );
        return `Unit dengan realisasi keuangan tertinggi:
        
        🏆 ${bestUnit.name}
        📊 Realisasi: ${bestUnit.budget.percentage.toFixed(1)}%
        💰 Jumlah: ${fmtRp(bestUnit.budget.realized)} dari ${fmtRp(bestUnit.budget.allocated)}
        👤 Penanggung Jawab: ${bestUnit.head}
        
        Ranking 3 teratas:
        1. PPOP (95.0%)
        2. Dinas Pusat (92.5%)
        3. Sudin Jakarta Selatan (92.0%)`;
    }
    
    if (lowerMessage.includes('kpi') && (lowerMessage.includes('tertinggi') || lowerMessage.includes('terbaik'))) {
        const bestKPI = UNIT_DATA.units.reduce((best, unit) => 
            unit.kpi.q3 > best.kpi.q3 ? unit : best
        );
        return `Unit dengan KPI tertinggi Q3 2025:
        
        🎯 ${bestKPI.name}
        📈 KPI Q3: ${bestKPI.kpi.q3}%
        🎯 Target: ${bestKPI.kpi.target}%
        📊 Tren: Q1(${bestKPI.kpi.q1}%) → Q2(${bestKPI.kpi.q2}%) → Q3(${bestKPI.kpi.q3}%)
        
        Status: ${bestKPI.kpi.q3 >= bestKPI.kpi.target ? '✅ Melampaui target' : '⚠️ Belum mencapai target'}`;
    }
    
    if (lowerMessage.includes('ranking') && lowerMessage.includes('anggaran')) {
        return `Ranking Realisasi Anggaran Unit:
        
        🥇 PPOP: 95.0% (${fmtRp(42750000000)} dari ${fmtRp(45000000000)})
        🥈 Dinas Pusat: 92.5% (${fmtRp(185000000000)} dari ${fmtRp(200000000000)})
        🥉 Sudin Jakarta Selatan: 92.0% (${fmtRp(69000000000)} dari ${fmtRp(75000000000)})
        4️⃣ Gelanggang Remaja: 90.0% (${fmtRp(31500000000)} dari ${fmtRp(35000000000)})
        5️⃣ Sudin Jakarta Utara: 85.7% (${fmtRp(60000000000)} dari ${fmtRp(70000000000)})
        
        Rata-rata realisasi: ${stats ? stats.avgRealization.toFixed(1) : '89.3'}%`;
    }
    
    if (lowerMessage.includes('statistik') || lowerMessage.includes('ringkasan') || lowerMessage.includes('overview')) {
        return `📊 Ringkasan Unit & Lembaga DISPORA DKI Jakarta:
        
        🏢 Total Unit: ${stats ? stats.totalUnits : 7} unit aktif
        💰 Total Anggaran: ${stats ? fmtRp(stats.totalBudget) : fmtRp(458000000000)}
        📈 Total Realisasi: ${stats ? fmtRp(stats.totalRealized) : fmtRp(409250000000)} (${stats ? stats.avgRealization.toFixed(1) : '89.3'}%)
        🎯 Total Kegiatan: ${stats ? stats.completedActivities : 123} selesai dari ${stats ? stats.totalActivities : 165}
        🏗️ Total Fasilitas: ${stats ? stats.totalFacilities : 14} fasilitas
        📊 Rata-rata KPI: ${stats ? stats.avgKPI.toFixed(1) : '87.7'}%
        
        💡 Unit terbaik: PPOP (95% realisasi anggaran)`;
    }
    
    return `Terima kasih atas pertanyaan tentang "${message}".
    
    Data Unit & Lembaga saat ini:
    • ${stats ? stats.totalUnits : 7} unit aktif dengan rata-rata realisasi anggaran ${stats ? stats.avgRealization.toFixed(1) : '89.3'}%
    • PPOP memimpin realisasi anggaran (95%)
    • Total ${stats ? stats.completedActivities : 123} kegiatan selesai dari ${stats ? stats.totalActivities : 165} target
    • Sudin Jakarta Selatan unggul di KPI (94%)
    
    Silakan tanya spesifik tentang unit tertentu, ranking, atau perbandingan kinerja.`;
}

// Quick Question Function
function quickQuestion(question) {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.value = question;
        document.getElementById('send-btn').click();
    }
}

// Force refresh UI from UNIT_DATA and re-render charts
function forcePopulateAndRerender() {
    // destroy charts
    try {
        Object.keys(window.__EX_CHARTS || {}).forEach(k => {
            if (window.__EX_CHARTS[k] && typeof window.__EX_CHARTS[k].destroy === 'function') {
                window.__EX_CHARTS[k].destroy();
            }
            window.__EX_CHARTS[k] = null;
        });
    } catch (e) { console.warn('Error destroying charts', e); }

    // repopulate UI
    populateData();

    // reinitialize charts
    initializeCharts();

    console.log('Force-populate complete.');
}
