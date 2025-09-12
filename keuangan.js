/* Keuangan page specific JavaScript */

document.addEventListener('DOMContentLoaded', () => {
    // Sample data per specification
    const DATA = {
        "total_anggaran": 694800000000,
        "realisasi_rp": 508000000000,
        "realisasi_persen": 73.1,
        "sisa_rp": 186800000000,
        "sisa_persen": 26.9,
        "target_persen": 75,
        "tren_bulanan": [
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
        "unit": [
            {nama:'Dinas', persen:95, rp:120000000000, status:'✅'},
            {nama:'Sudin Jakarta Selatan', persen:90, rp:110000000000, status:'✅'},
            {nama:'Sudin Jakarta Utara', persen:85, rp:105000000000, status:'✅'},
            {nama:'Sudin Jakarta Barat', persen:78, rp:90000000000, status:'⚠️'},
            {nama:'Sudin Jakarta Timur', persen:52, rp:45000000000, status:'⚠️'},
            {nama:'Gelanggang Remaja', persen:40, rp:30000000000, status:'🔴'},
            {nama:'PPOP', persen:82, rp:40000000000, status:'✅'}
        ],
        "bidang": [
            {nama:'Sekretariat', anggaran:120000000000, realisasi:105000000000},
            {nama:'Pemuda', anggaran:80000000000, realisasi:52000000000},
            {nama:'Olahraga', anggaran:40000000000, realisasi:18000000000},
            {nama:'Sarana & Prasarana', anggaran:200000000000, realisasi:150000000000}
        ],
        "program_top": [
            {nama:'Pembinaan Atlet A', anggaran:12000000000, realisasi:9000000000, unit:'PPOP', bidang:'Pemuda', status:'On Track'},
            {nama:'Rehab Sarpras GR', anggaran:25000000000, realisasi:5000000000, unit:'Gelanggang Remaja', bidang:'Sarana & Prasarana', status:'Lambat'},
            {nama:'Turnamen Nasional', anggaran:15000000000, realisasi:12000000000, unit:'Dinas', bidang:'Olahraga', status:'On Track'},
            {nama:'Pelatihan Pemuda', anggaran:8000000000, realisasi:2000000000, unit:'Sudin Jakarta Selatan', bidang:'Pemuda', status:'Belum Serap'},
            {nama:'Penyediaan Alat Olahraga', anggaran:9000000000, realisasi:8000000000, unit:'Sudin Jakarta Barat', bidang:'Olahraga', status:'On Track'}
        ],
        "ai_insight": {status:'warning', judul:'Serapan tidak merata', pesan:'Serapan Q3 73% namun 3 Sudin <55%. Percepat pencairan & eksekusi program prioritas.'}
    };

    // Populate header cards
    document.getElementById('total-anggaran').textContent = fmtRp(DATA.total_anggaran);
    document.getElementById('realisasi-rp').textContent = fmtRp(DATA.realisasi_rp);
    document.getElementById('realisasi-persen').textContent = DATA.realisasi_persen + '%';
    document.getElementById('sisa-rp').textContent = fmtRp(DATA.sisa_rp);
    document.getElementById('sisa-persen').textContent = DATA.sisa_persen + '%';
    document.getElementById('target-persen').textContent = DATA.target_persen + '%';

    // AI Insight
    const ai = DATA.ai_insight;
    document.getElementById('ai-insight-title').textContent = ai.judul;
    document.getElementById('ai-insight-text').textContent = ai.pesan;
    const badge = document.getElementById('ai-insight-badge');
    if (ai.status === 'good') { 
        badge.textContent='Baik'; 
        badge.style.background='#ECFDF5'; 
        badge.style.color='#065F46'; 
    } else if (ai.status === 'warning') { 
        badge.textContent='Perhatian'; 
        badge.style.background='#FFFAEB'; 
        badge.style.color='#B45309'; 
    } else { 
        badge.textContent='Kritis'; 
        badge.style.background='#FEF2F2'; 
        badge.style.color='#991B1B'; 
    }

    // Trend chart
    const ctxTrend = document.getElementById('trendChart').getContext('2d');
    const months = DATA.tren_bulanan.map(d=>d.bulan);
    let trendChart = new Chart(ctxTrend, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                { label: 'Anggaran', data: DATA.tren_bulanan.map(d=>d.anggaran), borderColor:'#14b8a6', backgroundColor:'rgba(20,184,166,0.08)', fill:true },
                { label: 'Realisasi', data: DATA.tren_bulanan.map(d=>d.realisasi), borderColor:'#f97316', backgroundColor:'rgba(249,115,22,0.08)', fill:true }
            ]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'top' } },
            scales: {
                y: {
                    ticks: {
                        callback: function(value) { return fmtRp(value); }
                    }
                }
            }
        }
    });

    // Mode toggle
    const modeToggle = document.getElementById('mode-toggle');
    if (modeToggle) {
        modeToggle.addEventListener('change', (e)=>{
            const mode = e.target.value;
            trendChart.config.type = mode;
            trendChart.update();
        });
    }

    // Unit distribution bar
    const ctxUnit = document.getElementById('unitDistChart').getContext('2d');
    const unitLabels = DATA.unit.map(u=>u.nama);
    const unitData = DATA.unit.map(u=>u.persen);
    const unitRp = DATA.unit.map(u=>u.rp);
    const unitChart = new Chart(ctxUnit, { 
        type:'bar', 
        data:{ 
            labels:unitLabels, 
            datasets:[{ 
                label:'% Serapan', 
                data:unitData, 
                backgroundColor:'#14b8a6' 
            }] 
        }, 
        options:{ 
            indexAxis:'y', 
            responsive:true, 
            plugins:{legend:{display:false}}, 
            scales:{x:{max:100}} 
        } 
    });

    // populate leaderboard
    const lb = document.getElementById('unit-leaderboard');
    const sortedUnits = DATA.unit.slice().sort((a,b)=>a.persen - b.persen);
    sortedUnits.forEach(u=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="py-2">${u.nama}</td><td class="py-2 text-right">${u.persen}%</td><td class="py-2 text-right">${fmtRp(u.rp)}</td>`;
        lb.appendChild(tr);
    });

    // Bidang stacked bars
    const ctxBidang = document.getElementById('bidangDistChart').getContext('2d');
    const bidangLabels = DATA.bidang.map(b=>b.nama);
    const bidangRealisasi = DATA.bidang.map(b=>b.realisasi);
    const bidangSisa = DATA.bidang.map(b=>Math.max(0, b.anggaran - b.realisasi));
    const bidangChart = new Chart(ctxBidang, {
        type: 'bar',
        data: {
            labels: bidangLabels,
            datasets: [
                { label: 'Realisasi', data: bidangRealisasi, backgroundColor: '#14b8a6' },
                { label: 'Sisa', data: bidangSisa, backgroundColor: '#e5e7eb' }
            ]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'top' } },
            scales: {
                x: { stacked: true },
                y: { stacked: true, ticks: { callback: function(value) { return fmtRp(value); } } }
            }
        }
    });

    // Program table
    const tbodyProg = document.getElementById('program-table-body');
    DATA.program_top.forEach((p, i)=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="px-3 py-2">${p.nama}</td><td class="px-3 py-2 text-right">${fmtRp(p.anggaran)}</td><td class="px-3 py-2 text-right">${fmtRp(p.realisasi)}<div class="text-subtle">${Math.round((p.realisasi/p.anggaran)*100)}%</div></td><td class="px-3 py-2">${p.unit} / ${p.bidang}</td><td class="px-3 py-2">${p.status}</td><td class="px-3 py-2"><button class="text-sm text-blue-600 mr-2">Detail</button><button class="text-sm text-yellow-600">Disposisi</button></td>`;
        tbodyProg.appendChild(tr);
    });

    // Exports
    const exportExcelBtn = document.getElementById('export-excel');
    const exportPdfBtn = document.getElementById('export-pdf');
    
    if (exportExcelBtn) {
        exportExcelBtn.addEventListener('click', ()=>{
            const rows = [['Nama Program','Anggaran','Realisasi','Unit','Bidang','Status']];
            DATA.program_top.forEach(p => rows.push([p.nama, p.anggaran, p.realisasi, p.unit, p.bidang, p.status]));
            const csv = rows.map(r=>r.map(c=>`"${c}"`).join(',')).join('\n');
            const blob = new Blob([csv], {type: 'text/csv'});
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a'); 
            a.href = url; 
            a.download = 'program_top.csv'; 
            a.click(); 
            URL.revokeObjectURL(url);
        });
    }
    
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', ()=>{ 
            window.print(); 
        });
    }

    // Accessibility: add aria labels to charts
    document.getElementById('unitDistChart').setAttribute('aria-label','Distribusi persentase serapan per unit');
    document.getElementById('bidangDistChart').setAttribute('aria-label','Distribusi realisasi dan sisa per bidang');
});
