// Dashboard Program & Kegiatan JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    populateData();
    initializeChatbot();
    initializeFilters();
    initializeSearch();
    
    // Set active sidebar link
    setTimeout(() => {
        const links = document.querySelectorAll('.nav-item');
        links.forEach(link => {
            if (link.href && link.href.includes('dashboard-program')) {
                link.classList.add('bg-blue-600', 'text-white');
                link.classList.remove('text-gray-400');
            }
        });
    }, 100);
});

// Comprehensive Sample Data
const DASHBOARD_DATA = {
    strategic: {
        programs: 4,
        activities: 24,
        units: 7,
        budget: '750M'
    },
    kpi: {
        keuangan: { achieved: 87, target: 85, value: '651.5M', total: '750M' },
        kegiatan: { achieved: 92, target: 90, value: 22, total: 24 },
        sdm: { achieved: 78, target: 80, value: 156, total: 200 },
        fasilitas: { achieved: 65, target: 70, value: 13, total: 20 }
    },
    realisasi: [
        { nama: 'Festival Pemuda Jakarta 2025', unit: 'Dinas Pusat', tanggal: '2025-08-15', output: '5000 peserta' },
        { nama: 'Turnamen Futsal Antar Kelurahan', unit: 'Sudin Jakarta Selatan', tanggal: '2025-08-20', output: '64 tim' },
        { nama: 'Pelatihan Pelatih Olahraga', unit: 'PPOP', tanggal: '2025-08-25', output: '120 pelatih' },
        { nama: 'Renovasi GOR Cempaka Putih', unit: 'Sudin Jakarta Pusat', tanggal: '2025-09-01', output: '1 GOR' },
        { nama: 'Program Beasiswa Atlet Berprestasi', unit: 'PPOP', tanggal: '2025-09-05', output: '25 atlet' },
        { nama: 'Workshop Kewirausahaan Pemuda', unit: 'Gelanggang Remaja', tanggal: '2025-09-10', output: '200 peserta' }
    ],
    progress: [
        {
            nama: 'Pembangunan Lapangan Basket',
            unit: 'Sudin Jakarta Timur',
            progres: 75,
            status: 'on-track',
            eta: '2025-10-30',
            penyebab: null
        },
        {
            nama: 'Pelatihan Kepemimpinan Pemuda',
            unit: 'Gelanggang Remaja',
            progres: 45,
            status: 'delayed',
            eta: '2025-11-15',
            penyebab: 'Keterlambatan vendor'
        },
        {
            nama: 'Program Atlet Muda Berbakat',
            unit: 'PPOP',
            progres: 90,
            status: 'on-track',
            eta: '2025-09-25',
            penyebab: null
        },
        {
            nama: 'Renovasi Stadion Mini',
            unit: 'Sudin Jakarta Barat',
            progres: 30,
            status: 'at-risk',
            eta: '2025-12-20',
            penyebab: 'Masalah perizinan'
        }
    ],
    delayed: [
        {
            nama: 'Pembangunan Kolam Renang',
            unit: 'Sudin Jakarta Utara',
            alasan: 'Anggaran belum cair',
            dampak: 'Penundaan program aquatic',
            priority: 'High',
            since: '2025-07-15'
        },
        {
            nama: 'Festival Olahraga Tradisional',
            unit: 'Dinas Pusat',
            alasan: 'Vendor mengundurkan diri',
            dampak: 'Target partisipasi menurun',
            priority: 'Medium',
            since: '2025-08-01'
        },
        {
            nama: 'Pelatihan Wasit Regional',
            unit: 'PPOP',
            alasan: 'Instruktur sakit',
            dampak: 'Kualitas wasit terhambat',
            priority: 'Low',
            since: '2025-08-20'
        }
    ],
    disposisi: [
        {
            nomor: 'DISP/001/IX/2025',
            instruksi: 'Percepat pencairan anggaran untuk proyek sarpras',
            unit: 'Sudin Jakarta Utara',
            status: 'In Progress',
            deadline: '2025-09-25',
            progress: 60
        },
        {
            nomor: 'DISP/002/IX/2025',
            instruksi: 'Evaluasi vendor untuk program pelatihan',
            unit: 'PPOP',
            status: 'Completed',
            deadline: '2025-09-15',
            progress: 100
        },
        {
            nomor: 'DISP/003/IX/2025',
            instruksi: 'Koordinasi dengan Kemendikbud untuk event nasional',
            unit: 'Dinas Pusat',
            status: 'Not Started',
            deadline: '2025-10-01',
            progress: 10
        },
        {
            nomor: 'DISP/004/IX/2025',
            instruksi: 'Review timeline pembangunan fasilitas',
            unit: 'Sudin Jakarta Timur',
            status: 'In Progress',
            deadline: '2025-09-30',
            progress: 75
        }
    ],
    surat: [
        {
            tanggal: '2025-09-12',
            asal: 'Kementerian Pemuda dan Olahraga RI',
            nomor: 'B/456/IX/2025',
            perihal: 'Undangan Rapat Koordinasi Nasional PON 2028',
            prioritas: 'Urgent',
            status: 'Belum Ditindaklanjuti'
        },
        {
            tanggal: '2025-09-11',
            asal: 'DPRD DKI Jakarta',
            nomor: 'DPRD/123/IX/2025',
            perihal: 'Permintaan Data Realisasi Program Unggulan',
            prioritas: 'High',
            status: 'Dalam Proses'
        },
        {
            tanggal: '2025-09-10',
            asal: 'Gubernur DKI Jakarta',
            nomor: 'GUB/789/IX/2025',
            perihal: 'Arahan Strategis Q4 2025 - Fokus Prestasi',
            prioritas: 'Urgent',
            status: 'Belum Ditindaklanjuti'
        },
        {
            tanggal: '2025-09-09',
            asal: 'Bappeda DKI Jakarta',
            nomor: 'BAPP/321/IX/2025',
            perihal: 'Revisi Anggaran Pembangunan Sarpras',
            prioritas: 'High',
            status: 'Selesai'
        }
    ],
    leaderboard: [
        { unit: 'PPOP', score: 95, completed: 18, total: 19 },
        { unit: 'Dinas Pusat', score: 88, completed: 22, total: 25 },
        { unit: 'Sudin Jakarta Selatan', score: 82, completed: 14, total: 17 },
        { unit: 'Gelanggang Remaja', score: 78, completed: 11, total: 14 },
        { unit: 'Sudin Jakarta Pusat', score: 75, completed: 9, total: 12 },
        { unit: 'Sudin Jakarta Utara', score: 70, completed: 7, total: 10 },
        { unit: 'Sudin Jakarta Timur', score: 65, completed: 8, total: 13 }
    ]
};

function initializeCharts() {
    // Roadmap Chart
    const roadmapCtx = document.getElementById('roadmapChart');
    if (roadmapCtx) {
        new Chart(roadmapCtx, {
            type: 'line',
            data: {
                labels: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'],
                datasets: [
                    {
                        label: 'Program Strategis',
                        data: [1, 2, 3, 4, 4, 4],
                        borderColor: '#8B5CF6',
                        backgroundColor: 'rgba(139, 92, 246, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Kegiatan Prioritas',
                        data: [3, 8, 15, 22, 24, 24],
                        borderColor: '#3B82F6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4,
                        fill: true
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
                            title: function(context) {
                                return 'Periode: ' + context[0].label;
                            }
                        }
                    }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    // KPI Bar Chart
    const kpiBarCtx = document.getElementById('kpiBarChart');
    if (kpiBarCtx) {
        new Chart(kpiBarCtx, {
            type: 'bar',
            data: {
                labels: ['Keuangan', 'Kegiatan', 'SDM', 'Fasilitas'],
                datasets: [
                    {
                        label: 'Target',
                        data: [85, 90, 80, 70],
                        backgroundColor: '#E5E7EB',
                        borderRadius: 4
                    },
                    {
                        label: 'Capaian',
                        data: [87, 92, 78, 65],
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
                                return context.dataset.label + ': ' + context.raw + '%';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) { return value + '%'; }
                        }
                    }
                }
            }
        });
    }

    // KPI Donut Chart
    const kpiDonutCtx = document.getElementById('kpiDonutChart');
    if (kpiDonutCtx) {
        const totalScore = (87 + 92 + 78 + 65) / 4;
        new Chart(kpiDonutCtx, {
            type: 'doughnut',
            data: {
                labels: ['Tercapai', 'Belum Tercapai'],
                datasets: [{
                    data: [totalScore, 100 - totalScore],
                    backgroundColor: ['#10B981', '#E5E7EB'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + Math.round(context.raw) + '%';
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }

    // Distribution Chart
    const distribusiCtx = document.getElementById('distribusiChart');
    if (distribusiCtx) {
        new Chart(distribusiCtx, {
            type: 'pie',
            data: {
                labels: ['Dinas Pusat', 'PPOP', 'Gelanggang Remaja', 'Sudin Jaksel', 'Sudin Jakut', 'Sudin Jakbar', 'Sudin Jaktim'],
                datasets: [{
                    data: [6, 4, 3, 3, 2, 2, 2],
                    backgroundColor: [
                        '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
                        '#8B5CF6', '#06B6D4', '#84CC16'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 10, usePointStyle: true }
                    }
                }
            }
        });
    }

    // Timeline Chart
    const timelineCtx = document.getElementById('timelineChart');
    if (timelineCtx) {
        new Chart(timelineCtx, {
            type: 'bar',
            data: {
                labels: ['Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'On Track',
                        data: [8, 6, 4, 2],
                        backgroundColor: '#10B981'
                    },
                    {
                        label: 'Delayed',
                        data: [2, 3, 2, 1],
                        backgroundColor: '#F59E0B'
                    },
                    {
                        label: 'At Risk',
                        data: [1, 1, 0, 0],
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

    // Issues Chart
    const issuesCtx = document.getElementById('issuesChart');
    if (issuesCtx) {
        new Chart(issuesCtx, {
            type: 'doughnut',
            data: {
                labels: ['Anggaran', 'Vendor', 'Perizinan', 'SDM'],
                datasets: [{
                    data: [40, 30, 20, 10],
                    backgroundColor: ['#EF4444', '#F59E0B', '#8B5CF6', '#6B7280'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // Disposisi Chart
    const disposisiCtx = document.getElementById('disposisiChart');
    if (disposisiCtx) {
        new Chart(disposisiCtx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [
                    {
                        label: 'Completed',
                        data: [3, 5, 4, 6],
                        backgroundColor: '#10B981'
                    },
                    {
                        label: 'In Progress',
                        data: [2, 3, 5, 4],
                        backgroundColor: '#3B82F6'
                    },
                    {
                        label: 'Not Started',
                        data: [1, 1, 2, 1],
                        backgroundColor: '#E5E7EB'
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

    // Disposisi Timeline Chart
    const disposisiTimelineCtx = document.getElementById('disposisiTimelineChart');
    if (disposisiTimelineCtx) {
        new Chart(disposisiTimelineCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Disposisi Selesai',
                    data: [3, 8, 12, 18],
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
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
}

function populateData() {
    // Populate Realisasi Table
    const realisasiTable = document.getElementById('realisasi-table');
    if (realisasiTable) {
        realisasiTable.innerHTML = DASHBOARD_DATA.realisasi.map(item => `
            <tr class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 pr-4">
                    <div class="font-medium">${item.nama}</div>
                </td>
                <td class="py-3 pr-4">
                    <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">${item.unit}</span>
                </td>
                <td class="py-3 pr-4">${formatDate(item.tanggal)}</td>
                <td class="py-3">
                    <span class="text-green-600 font-medium">${item.output}</span>
                </td>
            </tr>
        `).join('');
    }

    // Populate Progress Activities
    const progressActivities = document.getElementById('progress-activities');
    if (progressActivities) {
        progressActivities.innerHTML = DASHBOARD_DATA.progress.map(item => `
            <div class="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                        <h4 class="font-medium text-gray-900 mb-1">${item.nama}</h4>
                        <p class="text-sm text-gray-600">${item.unit}</p>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="w-3 h-3 rounded-full ${getStatusColor(item.status)}"></span>
                        <span class="text-sm font-medium">${item.progres}%</span>
                    </div>
                </div>
                <div class="mb-3">
                    <div class="bg-gray-200 rounded-full h-2">
                        <div class="h-2 rounded-full ${getProgressBarColor(item.status)}" style="width: ${item.progres}%"></div>
                    </div>
                </div>
                <div class="flex justify-between items-center text-sm">
                    <span class="text-gray-500">ETA: ${formatDate(item.eta)}</span>
                    ${item.penyebab ? `<span class="text-red-600">${item.penyebab}</span>` : ''}
                </div>
            </div>
        `).join('');
    }

    // Populate Delayed Activities
    const delayedActivities = document.getElementById('delayed-activities');
    if (delayedActivities) {
        delayedActivities.innerHTML = DASHBOARD_DATA.delayed.map(item => `
            <div class="border border-red-200 rounded-lg p-4 bg-red-50">
                <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                        <h4 class="font-medium text-gray-900">${item.nama}</h4>
                        <p class="text-sm text-gray-600">${item.unit}</p>
                    </div>
                    <span class="px-2 py-1 rounded-full text-xs ${getPriorityClass(item.priority)}">${item.priority}</span>
                </div>
                <div class="space-y-2 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Alasan:</span>
                        <span class="text-red-600 font-medium">${item.alasan}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Dampak:</span>
                        <span class="text-gray-900">${item.dampak}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Sejak:</span>
                        <span class="text-gray-700">${formatDate(item.since)}</span>
                    </div>
                </div>
                <button class="mt-3 bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 w-full">
                    Buat Tindak Lanjut
                </button>
            </div>
        `).join('');
    }

    // Populate Disposisi Table
    const disposisiTable = document.getElementById('disposisi-table');
    if (disposisiTable) {
        disposisiTable.innerHTML = DASHBOARD_DATA.disposisi.map(item => `
            <tr class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 pr-4">
                    <span class="font-mono text-sm">${item.nomor}</span>
                </td>
                <td class="py-3 pr-4 max-w-xs">
                    <div class="truncate" title="${item.instruksi}">${item.instruksi}</div>
                </td>
                <td class="py-3 pr-4">
                    <span class="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">${item.unit}</span>
                </td>
                <td class="py-3 pr-4">
                    <span class="px-2 py-1 rounded-full text-xs ${getDisposisiStatusClass(item.status)}">${item.status}</span>
                </td>
                <td class="py-3">
                    <span class="text-sm ${isNearDeadline(item.deadline) ? 'text-red-600 font-medium' : 'text-gray-600'}">${formatDate(item.deadline)}</span>
                </td>
            </tr>
        `).join('');
    }

    // Populate Surat Table
    const suratTable = document.getElementById('surat-table');
    if (suratTable) {
        suratTable.innerHTML = DASHBOARD_DATA.surat.map(item => `
            <tr class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 pr-4">${formatDate(item.tanggal)}</td>
                <td class="py-3 pr-4">
                    <div class="font-medium">${item.asal}</div>
                </td>
                <td class="py-3 pr-4">
                    <span class="font-mono text-sm">${item.nomor}</span>
                </td>
                <td class="py-3 pr-4 max-w-xs">
                    <div class="truncate" title="${item.perihal}">${item.perihal}</div>
                </td>
                <td class="py-3 pr-4">
                    <span class="px-2 py-1 rounded-full text-xs ${getPriorityClass(item.prioritas)}">
                        ${item.prioritas === 'Urgent' ? '🚨 ' : ''}${item.prioritas}
                    </span>
                </td>
                <td class="py-3 pr-4">
                    <span class="px-2 py-1 rounded-full text-xs ${getStatusClass(item.status)}">${item.status}</span>
                </td>
                <td class="py-3">
                    <div class="flex space-x-1">
                        <button class="text-blue-600 hover:text-blue-800 text-xs">Buka</button>
                        <button class="text-green-600 hover:text-green-800 text-xs">Disposisi</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Populate Leaderboard
    const leaderboard = document.getElementById('leaderboard');
    if (leaderboard) {
        leaderboard.innerHTML = DASHBOARD_DATA.leaderboard.map((item, index) => `
            <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg ${index < 3 ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200' : ''}">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 rounded-full ${index < 3 ? 'bg-yellow-500' : 'bg-gray-400'} text-white flex items-center justify-center text-sm font-bold">
                        ${index + 1}
                    </div>
                    <div>
                        <div class="font-medium text-sm">${item.unit}</div>
                        <div class="text-xs text-gray-600">${item.completed}/${item.total} selesai</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="font-bold text-lg ${index < 3 ? 'text-yellow-600' : 'text-gray-600'}">${item.score}%</div>
                </div>
            </div>
        `).join('');
    }
}

// Helper Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function getStatusColor(status) {
    switch (status) {
        case 'on-track': return 'bg-green-500';
        case 'delayed': return 'bg-yellow-500';
        case 'at-risk': return 'bg-red-500';
        default: return 'bg-gray-500';
    }
}

function getProgressBarColor(status) {
    switch (status) {
        case 'on-track': return 'bg-green-500';
        case 'delayed': return 'bg-yellow-500';
        case 'at-risk': return 'bg-red-500';
        default: return 'bg-gray-500';
    }
}

function getPriorityClass(priority) {
    switch (priority) {
        case 'High': case 'Urgent': return 'bg-red-100 text-red-800';
        case 'Medium': return 'bg-yellow-100 text-yellow-800';
        case 'Low': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function getStatusClass(status) {
    if (status.includes('Selesai') || status.includes('Completed')) return 'bg-green-100 text-green-800';
    if (status.includes('Proses') || status.includes('Progress')) return 'bg-blue-100 text-blue-800';
    if (status.includes('Belum') || status.includes('Not')) return 'bg-gray-100 text-gray-800';
    return 'bg-yellow-100 text-yellow-800';
}

function getDisposisiStatusClass(status) {
    switch (status) {
        case 'Completed': return 'bg-green-100 text-green-800';
        case 'In Progress': return 'bg-blue-100 text-blue-800';
        case 'Not Started': return 'bg-gray-100 text-gray-800';
        default: return 'bg-yellow-100 text-yellow-800';
    }
}

function isNearDeadline(deadline) {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
}

// Filter Functions
function initializeFilters() {
    document.getElementById('kpi-filter')?.addEventListener('change', function() {
        filterKPICards(this.value);
    });

    document.getElementById('unit-filter')?.addEventListener('change', function() {
        filterRealisasiTable(this.value);
    });
}

function filterKPICards(bidang) {
    const cards = document.querySelectorAll('.kpi-card');
    cards.forEach(card => {
        if (bidang === 'Semua Bidang') {
            card.style.display = 'block';
        } else {
            const kpiType = card.dataset.kpi;
            const shouldShow = (
                (bidang === 'Pemuda' && kpiType === 'sdm') ||
                (bidang === 'Olahraga' && (kpiType === 'kegiatan' || kpiType === 'fasilitas')) ||
                (bidang === 'Sarpras' && kpiType === 'fasilitas') ||
                (bidang === 'Sekretariat' && kpiType === 'keuangan')
            );
            card.style.display = shouldShow ? 'block' : 'none';
        }
    });
}

function filterRealisasiTable(unit) {
    const rows = document.querySelectorAll('#realisasi-table tr');
    rows.forEach(row => {
        if (unit === 'Semua Unit') {
            row.style.display = 'table-row';
        } else {
            const unitCell = row.querySelector('td:nth-child(2)');
            if (unitCell && unitCell.textContent.includes(unit)) {
                row.style.display = 'table-row';
            } else {
                row.style.display = 'none';
            }
        }
    });
}

// Search Function
function initializeSearch() {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            performGlobalSearch(query);
        });
    }
}

function performGlobalSearch(query) {
    if (!query) {
        // Reset all visibility
        document.querySelectorAll('[data-searchable]').forEach(el => {
            el.style.display = '';
        });
        return;
    }

    // Search in tables and cards
    const searchableElements = document.querySelectorAll('table tbody tr, .card');
    searchableElements.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(query)) {
            element.style.display = '';
            // Highlight matching text if needed
        } else {
            element.style.display = 'none';
        }
    });
}

// Export Functions
function exportToPDF() {
    // Simple print function - in real implementation, use jsPDF
    window.print();
}

function exportToExcel() {
    // Simple CSV export
    const data = [
        ['Kegiatan', 'Unit', 'Status', 'Tanggal'],
        ...DASHBOARD_DATA.realisasi.map(item => [item.nama, item.unit, 'Selesai', item.tanggal])
    ];
    
    const csv = data.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dashboard-program-kegiatan.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Quick Question Function for Chat
function quickQuestion(question) {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.value = question;
        document.getElementById('send-btn').click();
    }
}

// Enhanced Chat Responses
function getEnhancedChatResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('jakarta timur')) {
        return `Status Jakarta Timur: 
        • Pembangunan Lapangan Basket: 75% (on track)
        • Renovasi Stadion Mini: 30% (at risk - masalah perizinan)
        • 1 disposisi aktif dengan deadline 30 September
        
        Rekomendasi: Segera koordinasi dengan Satpol PP untuk percepatan perizinan.`;
    }
    
    if (lowerMessage.includes('disposisi') && lowerMessage.includes('tertunda')) {
        return `Disposisi yang memerlukan perhatian:
        • DISP/003/IX/2025 - Koordinasi Kemendikbud (belum dimulai)
        • DISP/001/IX/2025 - Pencairan anggaran (60% progres)
        
        Total: 2 dari 4 disposisi butuh follow-up.`;
    }
    
    if (lowerMessage.includes('kegiatan') && lowerMessage.includes('tertunda')) {
        return `Kegiatan tertunda saat ini:
        1. Pembangunan Kolam Renang (Jakarta Utara) - anggaran belum cair
        2. Festival Olahraga Tradisional - vendor mengundurkan diri
        3. Pelatihan Wasit Regional - instruktur sakit
        
        Prioritas tinggi: Kolam Renang (dampak program aquatic).`;
    }
    
    if (lowerMessage.includes('kpi') || lowerMessage.includes('target')) {
        return `Status KPI saat ini:
        ✅ Kegiatan Selesai: 92% (target 90%)
        ✅ Serapan Anggaran: 87% (target 85%)
        ⚠️ Partisipasi SDM: 78% (target 80%)
        ⚠️ Fasilitas Baru: 65% (target 70%)
        
        Total capaian: 80.5% dari target keseluruhan.`;
    }
    
    return `Terima kasih atas pertanyaan Anda tentang "${message}". 
    
    Berdasarkan data dashboard saat ini:
    • 22 dari 24 kegiatan prioritas telah selesai (92%)
    • 4 disposisi aktif dengan 2 memerlukan follow-up
    • 3 kegiatan tertunda memerlukan tindak lanjut
    
    Silakan tanyakan detail spesifik tentang unit, program, atau status tertentu.`;
}
