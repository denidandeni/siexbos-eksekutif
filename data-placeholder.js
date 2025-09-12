/* Shared placeholder DATA for pages */
window.EX_BOS_DATA = {
    total_anggaran: 694800000000,
    realisasi_rp: 508000000000,
    realisasi_persen: 73.1,
    sisa_rp: 186800000000,
    sisa_persen: 26.9,
    target_persen: 75,
    tren_bulanan: [
        {bulan:'Jan', anggaran:58000000000, realisasi:42000000000},
        {bulan:'Feb', anggaran:58000000000, realisasi:44000000000},
        {bulan:'Mar', anggaran:58000000000, realisasi:46000000000},
        {bulan:'Apr', anggaran:58000000000, realisasi:50000000000},
        {bulan:'May', anggaran:58000000000, realisasi:47000000000},
        {bulan:'Jun', anggaran:58000000000, realisasi:52000000000},
        {bulan:'Jul', anggaran:58000000000, realisasi:48000000000},
        {bulan:'Aug', anggaran:58000000000, realisasi:52000000000},
        {bulan:'Sep', anggaran:58000000000, realisasi:40000000000},
        {bulan:'Oct', anggaran:58000000000, realisasi:0},
        {bulan:'Nov', anggaran:58000000000, realisasi:0},
        {bulan:'Dec', anggaran:58000000000, realisasi:0}
    ],
    unit: [
        {nama:'Dinas', persen:95, rp:120000000000, status:'✅'},
        {nama:'Sudin Jakarta Selatan', persen:90, rp:110000000000, status:'✅'},
        {nama:'Sudin Jakarta Utara', persen:85, rp:105000000000, status:'✅'},
        {nama:'Sudin Jakarta Barat', persen:78, rp:90000000000, status:'⚠️'},
        {nama:'Sudin Jakarta Timur', persen:52, rp:45000000000, status:'⚠️'},
        {nama:'Gelanggang Remaja', persen:40, rp:30000000000, status:'🔴'},
        {nama:'PPOP', persen:82, rp:40000000000, status:'✅'}
    ],
    bidang: [
        {nama:'Sekretariat', anggaran:120000000000, realisasi:105000000000},
        {nama:'Pemuda', anggaran:80000000000, realisasi:52000000000},
        {nama:'Olahraga', anggaran:40000000000, realisasi:18000000000},
        {nama:'Sarana & Prasarana', anggaran:200000000000, realisasi:150000000000}
    ],
    program_top: [
        {nama:'Pembinaan Atlet A', anggaran:12000000000, realisasi:9000000000, unit:'PPOP', bidang:'Pemuda', status:'On Track'},
        {nama:'Rehab Sarpras GR', anggaran:25000000000, realisasi:5000000000, unit:'Gelanggang Remaja', bidang:'Sarana & Prasarana', status:'Lambat'},
        {nama:'Turnamen Nasional', anggaran:15000000000, realisasi:12000000000, unit:'Dinas', bidang:'Olahraga', status:'On Track'},
        {nama:'Pelatihan Pemuda', anggaran:8000000000, realisasi:2000000000, unit:'Sudin Jakarta Selatan', bidang:'Pemuda', status:'Belum Serap'},
        {nama:'Penyediaan Alat Olahraga', anggaran:9000000000, realisasi:8000000000, unit:'Sudin Jakarta Barat', bidang:'Olahraga', status:'On Track'}
    ],
    ai_insight: {status:'warning', judul:'Serapan tidak merata', pesan:'Serapan Q3 73% namun 3 Sudin <55%. Percepat pencairan & eksekusi program prioritas.'},
    
    // Unit & Lembaga Data (sample as requested)
    unit_lembaga: {
        units: [
            {
                id: 'dinas-pusat',
                name: 'Dinas Pusat',
                type: 'Dinas',
                category: 'dinas',
                head: 'Kepala Dinas',
                contact: '021-1000000',
                email: 'dinas@dispora.jakarta.go.id',
                icon: 'account_balance',
                color: 'blue',
                budget: { allocated: 133333333333, realized: 120000000000, percentage: 90 },
                activities: { completed: 20, ongoing: 7, delayed: 3, total: 30 },
                kpi: { q1: 75, q2: 80, q3: 85, target: 85 },
                facilities: ['Stadion Utama', 'Ruang Rapat'],
                partners: ['KONI DKI'],
                featured_program: 'Festival Pemuda Jakarta'
            },
            {
                id: 'sudin-jakbar',
                name: 'Sudin Jakarta Barat',
                type: 'Suku Dinas',
                category: 'sudin',
                head: 'Kepala Sudin Jakbar',
                contact: '021-2000000',
                email: 'jakbar@dispora.jakarta.go.id',
                icon: 'location_city',
                color: 'orange',
                budget: { allocated: 94117647059, realized: 80000000000, percentage: 85 },
                activities: { completed: 18, ongoing: 5, delayed: 2, total: 25 },
                kpi: { q1: 70, q2: 78, q3: 82, target: 82 },
                facilities: ['Lapangan Basket Sudin Jakbar'],
                partners: ['Komunitas Basket Jakarta'],
                featured_program: 'Pelatihan Kepemimpinan Remaja'
            },
            {
                id: 'sudin-jaktim',
                name: 'Sudin Jakarta Timur',
                type: 'Suku Dinas',
                category: 'sudin',
                head: 'Kepala Sudin Jaktim',
                contact: '021-3000000',
                email: 'jaktim@dispora.jakarta.go.id',
                icon: 'location_city',
                color: 'red',
                budget: { allocated: 107954545455, realized: 95000000000, percentage: 88 },
                activities: { completed: 22, ongoing: 4, delayed: 2, total: 28 },
                kpi: { q1: 73, q2: 80, q3: 84, target: 84 },
                facilities: ['GOR Futsal'],
                partners: ['PSSI Jakarta'],
                featured_program: 'Turnamen Futsal Komunitas'
            },
            {
                id: 'sudin-jaksel',
                name: 'Sudin Jakarta Selatan',
                type: 'Suku Dinas',
                category: 'sudin',
                head: 'Kepala Sudin Jaksel',
                contact: '021-4000000',
                email: 'jaksel@dispora.jakarta.go.id',
                icon: 'location_city',
                color: 'green',
                budget: { allocated: 108695652174, realized: 100000000000, percentage: 92 },
                activities: { completed: 27, ongoing: 6, delayed: 2, total: 35 },
                kpi: { q1: 78, q2: 85, q3: 90, target: 90 },
                facilities: ['Kolam Renang Publik'],
                partners: ['Persija Jakarta'],
                featured_program: 'Jaksel Youth Creative Hub'
            },
            {
                id: 'ppop',
                name: 'PPOP',
                type: 'PPOP',
                category: 'ppop',
                head: 'Kepala PPOP',
                contact: '021-5000000',
                email: 'ppop@dispora.jakarta.go.id',
                icon: 'school',
                color: 'indigo',
                budget: { allocated: 157894736842, realized: 150000000000, percentage: 95 },
                activities: { completed: 34, ongoing: 4, delayed: 2, total: 40 },
                kpi: { q1: 82, q2: 88, q3: 92, target: 92 },
                facilities: ['Training Center'],
                partners: ['KONI DKI'],
                featured_program: 'Pembinaan Atlet Nasional'
            },
            {
                id: 'gelanggang-remaja',
                name: 'Gelanggang Remaja',
                type: 'Gelanggang Remaja',
                category: 'gelanggang',
                head: 'Kepala Gelanggang',
                contact: '021-6000000',
                email: 'gelanggang@dispora.jakarta.go.id',
                icon: 'groups',
                color: 'teal',
                budget: { allocated: 64102564103, realized: 50000000000, percentage: 78 },
                activities: { completed: 12, ongoing: 4, delayed: 2, total: 18 },
                kpi: { q1: 65, q2: 72, q3: 76, target: 76 },
                facilities: ['Gedung Serbaguna'],
                partners: ['Komunitas Pemuda Kreatif'],
                featured_program: 'Kompetisi Esport Remaja'
            }
        ],
        collaborativeEvents: [
            { date: '2025-01-15', event: 'Jakarta Youth Run', participants: ['PPOP', 'Sponsor'], type: 'Run' },
            { date: '2025-04-20', event: 'Turnamen Futsal Jakarta', participants: ['Sudin Jakarta Timur', 'PSSI Jakarta'], type: 'Tournament' },
            { date: '2025-08-10', event: 'Festival Pemuda', participants: ['Dinas Pusat', 'Komunitas Pemuda Kreatif'], type: 'Festival' },
            { date: '2025-11-05', event: 'Jakarta Esports Cup', participants: ['Gelanggang Remaja', 'Sponsor'], type: 'Esports' }
        ],
        disposisiData: [
            { unit: 'Dinas Pusat', total: 15, completed: 12, ongoing: 3, pending: 0 },
            { unit: 'Sudin Jakarta Barat', total: 10, completed: 8, ongoing: 2, pending: 0 },
            { unit: 'Sudin Jakarta Timur', total: 12, completed: 9, ongoing: 0, pending: 3 },
            { unit: 'Sudin Jakarta Selatan', total: 14, completed: 11, ongoing: 0, pending: 3 },
            { unit: 'PPOP', total: 20, completed: 18, ongoing: 2, pending: 0 },
            { unit: 'Gelanggang Remaja', total: 8, completed: 6, ongoing: 0, pending: 2 }
        ],
        importantLetters: [
            { from: 'KONI DKI', subject: 'Permohonan dukungan event olahraga', date: '2025-06-10', priority: 'High' },
            { from: 'Kemenpora', subject: 'Persiapan PON 2026', date: '2025-07-01', priority: 'High' },
            { from: 'Komunitas Pemuda', subject: 'Proposal kegiatan kreatif', date: '2025-08-05', priority: 'Medium' }
        ],
        facilityInventory: [
            { unit: 'Dinas Pusat', facility: 'Stadion Utama', condition: 'Baik', capacity: 20000 },
            { unit: 'Sudin Jakarta Barat', facility: 'Lapangan Basket', condition: 'Perlu Perbaikan', capacity: 500 },
            { unit: 'Sudin Jakarta Timur', facility: 'GOR Futsal', condition: 'Baik', capacity: 1200 },
            { unit: 'Sudin Jakarta Selatan', facility: 'Kolam Renang Publik', condition: 'Baik', capacity: 800 },
            { unit: 'PPOP', facility: 'Training Center', condition: 'Sangat Baik', capacity: 1500 },
            { unit: 'Gelanggang Remaja', facility: 'Gedung Serbaguna', condition: 'Cukup', capacity: 300 }
        ],
        activityProgress: [
            { unit: 'Dinas Pusat', month: 'Sept 2025', planned: 30, completed: 20, inProgress: 7, delayed: 3 },
            { unit: 'Sudin Jakarta Barat', month: 'Sept 2025', planned: 25, completed: 18, inProgress: 5, delayed: 2 },
            { unit: 'Sudin Jakarta Timur', month: 'Sept 2025', planned: 28, completed: 22, inProgress: 4, delayed: 2 },
            { unit: 'Sudin Jakarta Selatan', month: 'Sept 2025', planned: 35, completed: 27, inProgress: 6, delayed: 2 },
            { unit: 'PPOP', month: 'Sept 2025', planned: 40, completed: 34, inProgress: 4, delayed: 2 },
            { unit: 'Gelanggang Remaja', month: 'Sept 2025', planned: 18, completed: 12, inProgress: 4, delayed: 2 }
        ],
        quickStats: {
            totalUnits: 6,
            totalBudget: 133333333333+94117647059+107954545455+108695652174+157894736842+64102564103,
            totalRealized: 120000000000+80000000000+95000000000+100000000000+150000000000+50000000000,
            avgRealization: ((90+85+88+92+95+78)/6),
            totalActivities: 30+25+28+35+40+18,
            completedActivities: 20+18+22+27+34+12,
            totalFacilities: 6,
            avgKPI: ((85+82+84+90+92+76)/6)
        }
    }
};
