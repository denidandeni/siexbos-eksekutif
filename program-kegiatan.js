// Program & Kegiatan Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeCharts();
    populateData();
    initializeChatbot();
    
    // Set active sidebar link
    const currentPath = window.location.pathname;
    if (currentPath.includes('program-kegiatan')) {
        // Update sidebar to show program-kegiatan as active
        setTimeout(() => {
            const links = document.querySelectorAll('.nav-item');
            links.forEach(link => {
                if (link.href && link.href.includes('program-kegiatan')) {
                    link.classList.add('bg-blue-600', 'text-white');
                    link.classList.remove('text-gray-400');
                }
            });
        }, 100);
    }
});

// Sample data for Program & Kegiatan
const PROGRAM_DATA = {
    targets: {
        prestasi: { achieved: 85, target: 100, unit: 'Medali' },
        pemuda: { achieved: 72, target: 100, unit: 'Ribu Pemuda' },
        sarpras: { achieved: 65, target: 100, unit: 'Fasilitas' },
        event: { achieved: 90, target: 100, unit: 'Event' }
    },
    realisasi: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        rencana: [12, 15, 18, 22, 25, 28, 32, 35, 38],
        realisasi: [10, 14, 16, 20, 24, 26, 30, 33, 36]
    },
    kegiatan: [
        { nama: 'Pelatihan Atlet Muda', unit: 'PPOP', status: 'Selesai', anggaran: '2.5M' },
        { nama: 'Renovasi GOR Kelapa Gading', unit: 'Sudin Jakut', status: 'Proses', anggaran: '15M' },
        { nama: 'Festival Pemuda Jakarta', unit: 'Dinas Pusat', status: 'Selesai', anggaran: '8M' },
        { nama: 'Pelatihan Pelatih Olahraga', unit: 'PPOP', status: 'Proses', anggaran: '3.2M' },
        { nama: 'Pembangunan Lapangan Futsal', unit: 'Sudin Jaksel', status: 'Tertunda', anggaran: '12M' }
    ],
    timeline: [
        { 
            nama: 'Turnamen Olahraga Pemuda',
            unit: 'Dinas Pusat',
            progres: 75,
            deadline: '2025-10-15',
            status: 'on-track'
        },
        { 
            nama: 'Renovasi Fasilitas Olahraga',
            unit: 'Sudin Jakarta Barat',
            progres: 45,
            deadline: '2025-11-30',
            status: 'behind'
        },
        { 
            nama: 'Pelatihan Kepemimpinan Pemuda',
            unit: 'Gelanggang Remaja',
            progres: 90,
            deadline: '2025-09-30',
            status: 'ahead'
        }
    ],
    tertunda: [
        {
            nama: 'Pembangunan Lapangan Basket',
            unit: 'Sudin Jakarta Timur',
            penyebab: 'Anggaran',
            prioritas: 'High',
            dampak: 'Target tahunan terancam'
        },
        {
            nama: 'Program Beasiswa Atlet',
            unit: 'PPOP',
            penyebab: 'SDM',
            prioritas: 'Medium',
            dampak: 'Keterlambatan seleksi'
        },
        {
            nama: 'Pelatihan Pelatih Nasional',
            unit: 'Dinas Pusat',
            penyebab: 'Vendor',
            prioritas: 'High',
            dampak: 'Kualitas pembinaan menurun'
        }
    ],
    disposisi: [
        {
            nomor: 'DISP/001/IX/2025',
            instruksi: 'Percepat pembangunan sarpras di Jakarta Timur',
            unit: 'Sudin Jakarta Timur',
            deadline: '2025-10-15',
            status: 'Proses'
        },
        {
            nomor: 'DISP/002/IX/2025',
            instruksi: 'Evaluasi program beasiswa atlet berprestasi',
            unit: 'PPOP',
            deadline: '2025-09-25',
            status: 'Belum'
        },
        {
            nomor: 'DISP/003/IX/2025',
            instruksi: 'Koordinasi dengan Kemendikbud untuk event nasional',
            unit: 'Dinas Pusat',
            deadline: '2025-09-20',
            status: 'Selesai'
        }
    ],
    surat: [
        {
            nomor: 'B/123/IX/2025',
            pengirim: 'Kementerian Pemuda dan Olahraga RI',
            tanggal: '2025-09-10',
            perihal: 'Undangan Rapat Koordinasi Nasional',
            prioritas: 'High'
        },
        {
            nomor: 'B/124/IX/2025',
            pengirim: 'DPRD DKI Jakarta',
            tanggal: '2025-09-09',
            perihal: 'Permintaan Data Program Unggulan',
            prioritas: 'Medium'
        },
        {
            nomor: 'B/125/IX/2025',
            pengirim: 'Gubernur DKI Jakarta',
            tanggal: '2025-09-08',
            perihal: 'Arahan Strategis Q4 2025',
            prioritas: 'High'
        }
    ]
};

function initializeCharts() {
    // Target Achievement Donut Chart
    const targetCtx = document.getElementById('targetChart');
    if (targetCtx) {
        new Chart(targetCtx, {
            type: 'doughnut',
            data: {
                labels: ['Prestasi Olahraga', 'Partisipasi Pemuda', 'Sarpras Baru', 'Event Terlaksana'],
                datasets: [{
                    data: [85, 72, 65, 90],
                    backgroundColor: ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 20, usePointStyle: true }
                    }
                }
            }
        });
    }

    // Unit Distribution Chart
    const unitCtx = document.getElementById('unitChart');
    if (unitCtx) {
        new Chart(unitCtx, {
            type: 'pie',
            data: {
                labels: ['Dinas Pusat', 'PPOP', 'Gelanggang Remaja', 'Sudin Jakarta Selatan', 'Sudin Jakarta Utara'],
                datasets: [{
                    data: [25, 20, 15, 20, 20],
                    backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15, usePointStyle: true }
                    }
                }
            }
        });
    }

    // Realisasi Bar Chart
    const realisasiCtx = document.getElementById('realisasiChart');
    if (realisasiCtx) {
        new Chart(realisasiCtx, {
            type: 'bar',
            data: {
                labels: PROGRAM_DATA.realisasi.labels,
                datasets: [
                    {
                        label: 'Rencana',
                        data: PROGRAM_DATA.realisasi.rencana,
                        backgroundColor: '#E5E7EB',
                        borderRadius: 4
                    },
                    {
                        label: 'Realisasi',
                        data: PROGRAM_DATA.realisasi.realisasi,
                        backgroundColor: '#3B82F6',
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + ' kegiatan';
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    }
                }
            }
        });
    }

    // Penyebab Chart
    const penyebabCtx = document.getElementById('penyebabChart');
    if (penyebabCtx) {
        new Chart(penyebabCtx, {
            type: 'doughnut',
            data: {
                labels: ['Anggaran', 'SDM', 'Vendor', 'Izin'],
                datasets: [{
                    data: [40, 25, 20, 15],
                    backgroundColor: ['#EF4444', '#F59E0B', '#8B5CF6', '#6B7280'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15, usePointStyle: true }
                    }
                }
            }
        });
    }
}

function populateData() {
    // Populate Kegiatan Table
    const kegiatanTable = document.getElementById('kegiatan-table');
    if (kegiatanTable) {
        kegiatanTable.innerHTML = PROGRAM_DATA.kegiatan.map(item => `
            <tr class="border-b border-gray-100">
                <td class="py-2">${item.nama}</td>
                <td class="py-2">${item.unit}</td>
                <td class="py-2">
                    <span class="px-2 py-1 rounded-full text-xs ${getStatusClass(item.status)}">${item.status}</span>
                </td>
            </tr>
        `).join('');
    }

    // Populate Timeline
    const timelineContainer = document.getElementById('timeline-container');
    if (timelineContainer) {
        timelineContainer.innerHTML = PROGRAM_DATA.timeline.map((item, index) => `
            <div class="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <div class="flex-shrink-0">
                    <div class="w-4 h-4 rounded-full ${getTimelineColor(item.status)}"></div>
                </div>
                <div class="flex-1">
                    <div class="flex justify-between items-center mb-2">
                        <h4 class="font-medium text-gray-900">${item.nama}</h4>
                        <span class="text-sm text-gray-600">${item.unit}</span>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="flex-1 bg-gray-200 rounded-full h-2">
                            <div class="h-2 rounded-full ${getProgressColor(item.status)}" style="width: ${item.progres}%"></div>
                        </div>
                        <span class="text-sm font-medium">${item.progres}%</span>
                        <span class="text-sm text-gray-500">Deadline: ${formatDate(item.deadline)}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Populate Tertunda List
    const tertundaList = document.getElementById('tertunda-list');
    if (tertundaList) {
        tertundaList.innerHTML = PROGRAM_DATA.tertunda.map(item => `
            <div class="border border-red-200 rounded-lg p-4 bg-red-50">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-medium text-gray-900">${item.nama}</h4>
                    <span class="px-2 py-1 rounded-full text-xs ${getPriorityClass(item.prioritas)}">${item.prioritas}</span>
                </div>
                <p class="text-sm text-gray-600 mb-2">${item.unit}</p>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-red-600">Penyebab: ${item.penyebab}</span>
                    <button class="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700">
                        Buat Disposisi
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Populate Disposisi Table
    const disposisiTable = document.getElementById('disposisi-table');
    if (disposisiTable) {
        disposisiTable.innerHTML = PROGRAM_DATA.disposisi.map(item => `
            <tr class="border-b border-gray-100">
                <td class="py-3">${item.nomor}</td>
                <td class="py-3 max-w-xs truncate">${item.instruksi}</td>
                <td class="py-3">${item.unit}</td>
                <td class="py-3">${formatDate(item.deadline)}</td>
                <td class="py-3">
                    <span class="px-2 py-1 rounded-full text-xs ${getDisposisiStatusClass(item.status)}">${item.status}</span>
                </td>
                <td class="py-3">
                    <button class="text-blue-600 hover:text-blue-800 text-sm mr-2">Lihat</button>
                    <button class="text-yellow-600 hover:text-yellow-800 text-sm">Edit</button>
                </td>
            </tr>
        `).join('');
    }

    // Populate Surat Table
    const suratTable = document.getElementById('surat-table');
    if (suratTable) {
        suratTable.innerHTML = PROGRAM_DATA.surat.map(item => `
            <tr class="border-b border-gray-100">
                <td class="py-3">${item.nomor}</td>
                <td class="py-3">${item.pengirim}</td>
                <td class="py-3">${formatDate(item.tanggal)}</td>
                <td class="py-3 max-w-xs truncate">${item.perihal}</td>
                <td class="py-3">
                    <span class="px-2 py-1 rounded-full text-xs ${getPriorityClass(item.prioritas)}">${item.prioritas}</span>
                </td>
                <td class="py-3">
                    <button class="text-blue-600 hover:text-blue-800 text-sm mr-2">Buka</button>
                    <button class="text-green-600 hover:text-green-800 text-sm">Disposisi</button>
                </td>
            </tr>
        `).join('');
    }

    // Populate Progres Disposisi
    const progresDisposisi = document.getElementById('progres-disposisi');
    if (progresDisposisi) {
        progresDisposisi.innerHTML = PROGRAM_DATA.disposisi.map(item => `
            <div class="border border-gray-200 rounded-lg p-3">
                <div class="flex justify-between items-center mb-2">
                    <span class="font-medium text-sm">${item.nomor}</span>
                    <span class="text-xs text-gray-500">${item.unit}</span>
                </div>
                <div class="flex items-center space-x-2">
                    <div class="flex-1 bg-gray-200 rounded-full h-2">
                        <div class="h-2 rounded-full ${getDisposisiProgressColor(item.status)}" style="width: ${getDisposisiProgress(item.status)}%"></div>
                    </div>
                    <span class="text-xs">${getDisposisiProgress(item.status)}%</span>
                </div>
            </div>
        `).join('');
    }

    // Populate Reminder List
    const reminderList = document.getElementById('reminder-list');
    if (reminderList) {
        const upcomingDeadlines = PROGRAM_DATA.disposisi.filter(item => {
            const deadline = new Date(item.deadline);
            const today = new Date();
            const diffTime = deadline - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays <= 7 && diffDays > 0;
        });

        reminderList.innerHTML = upcomingDeadlines.map(item => `
            <div class="flex items-center space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <span class="material-icons text-yellow-600 text-sm">schedule</span>
                <div class="flex-1">
                    <div class="font-medium text-sm">${item.nomor}</div>
                    <div class="text-xs text-gray-600">${item.unit}</div>
                </div>
                <div class="text-xs text-yellow-700 font-medium">
                    ${Math.ceil((new Date(item.deadline) - new Date()) / (1000 * 60 * 60 * 24))} hari
                </div>
            </div>
        `).join('');
    }
}

// Helper Functions
function getStatusClass(status) {
    switch (status) {
        case 'Selesai': return 'bg-green-100 text-green-800';
        case 'Proses': return 'bg-blue-100 text-blue-800';
        case 'Tertunda': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function getTimelineColor(status) {
    switch (status) {
        case 'on-track': return 'bg-green-500';
        case 'behind': return 'bg-red-500';
        case 'ahead': return 'bg-blue-500';
        default: return 'bg-gray-500';
    }
}

function getProgressColor(status) {
    switch (status) {
        case 'on-track': return 'bg-green-500';
        case 'behind': return 'bg-red-500';
        case 'ahead': return 'bg-blue-500';
        default: return 'bg-gray-500';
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

function getDisposisiStatusClass(status) {
    switch (status) {
        case 'Selesai': return 'bg-green-100 text-green-800';
        case 'Proses': return 'bg-blue-100 text-blue-800';
        case 'Belum': return 'bg-gray-100 text-gray-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function getDisposisiProgressColor(status) {
    switch (status) {
        case 'Selesai': return 'bg-green-500';
        case 'Proses': return 'bg-blue-500';
        case 'Belum': return 'bg-gray-300';
        default: return 'bg-gray-300';
    }
}

function getDisposisiProgress(status) {
    switch (status) {
        case 'Selesai': return 100;
        case 'Proses': return 60;
        case 'Belum': return 10;
        default: return 0;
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

// Filter Functions
document.getElementById('filter-unit')?.addEventListener('change', function() {
    // Implement filtering logic here
    console.log('Filter by unit:', this.value);
});

document.getElementById('filter-bidang')?.addEventListener('change', function() {
    // Implement filtering logic here
    console.log('Filter by bidang:', this.value);
});

// Export Functions
function exportToExcel() {
    // Simple CSV export
    const data = PROGRAM_DATA.kegiatan;
    const csv = [
        ['Nama Kegiatan', 'Unit', 'Status', 'Anggaran'].join(','),
        ...data.map(item => [item.nama, item.unit, item.status, item.anggaran].join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'program-kegiatan.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Add event listener for export button
document.querySelector('[data-export="excel"]')?.addEventListener('click', exportToExcel);
