/* Dashboard-specific JavaScript for index.html */

document.addEventListener('DOMContentLoaded', () => {
    // --- CHART CODE ---
    const realisasiKeuanganCtx = document.getElementById('realisasiKeuanganChart').getContext('2d');
    new Chart(realisasiKeuanganCtx, { type: 'doughnut', data: { datasets: [{ data: [89, 11], backgroundColor: ['#14b8a6', '#e5e7eb'], borderWidth: 0, borderRadius: 20 }] }, options: { responsive: true, cutout: '80%', plugins: { legend: { display: false }, tooltip: { enabled: false } } } });
    
    const realisasiKegiatanCtx = document.getElementById('realisasiKegiatanChart').getContext('2d');
    new Chart(realisasiKegiatanCtx, { type: 'doughnut', data: { datasets: [{ data: [21, 79], backgroundColor: ['#f97316', '#e5e7eb'], borderWidth: 0, borderRadius: 20 }] }, options: { responsive: true, cutout: '80%', plugins: { legend: { display: false }, tooltip: { enabled: false } } } });
    
    const realisasiUnitCtx = document.getElementById('realisasiUnitChart').getContext('2d');
    new Chart(realisasiUnitCtx, { type: 'bar', data: { labels: ['Pusat', 'Utara', 'Barat', 'Selatan', 'Timur', 'Dinas', 'GR', 'PPOP'], datasets: [{ label: 'Keuangan (%)', data: [80, 85, 78, 90, 82, 95, 75, 88], backgroundColor: '#14b8a6', borderRadius: 8 }, { label: 'Kegiatan (%)', data: [50, 45, 60, 55, 40, 70, 65, 58], backgroundColor: '#64748b', borderRadius: 8 }] }, options: { responsive: true, scales: { y: { beginAtZero: true, grid: { display: false } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'top', align: 'end', labels: { boxWidth: 12, padding: 20 } } } } });

    // --- AI Insight population ---
    const insightCombinedEl = document.getElementById('insight-combined');
    const insightCombinedText = document.getElementById('insight-combined-text');

    const severityForPercent = (p) => {
        if (p >= 85) return 'good';
        if (p >= 60) return 'warning';
        return 'crit';
    };

    const setCombinedSeverity = (el, severity) => {
        el.classList.remove('insight-good', 'insight-warning', 'insight-crit');
        if (severity === 'good') el.classList.add('insight-good');
        if (severity === 'warning') el.classList.add('insight-warning');
        if (severity === 'crit') el.classList.add('insight-crit');
    };

    // Populate a single combined insight by asking AI for a short summary of both metrics
    (async () => {
        try {
            const kPercent = parseInt(document.getElementById('realisasiKeuanganValue').textContent.replace('%','')) || 0;
            const pPercent = parseInt(document.getElementById('realisasiKegiatanValue').textContent.replace('%','')) || 0;

            const prompt = `Ringkas dalam 1-2 kalimat (Bahasa Indonesia) status dasbor: realisasi keuangan ${kPercent}% dan realisasi kegiatan ${pPercent}%. Beri rekomendasi singkat jika diperlukan.`;
            const ai = await callGeminiAPI(prompt);
            if (ai && !ai.includes('Terjadi kesalahan')) {
                insightCombinedText.textContent = ai.trim().split('\n').slice(0,2).join(' ');
            }

            // Determine overall severity: worst of the two
            const s1 = severityForPercent(kPercent);
            const s2 = severityForPercent(pPercent);
            const priority = (s1 === 'crit' || s2 === 'crit') ? 'crit' : (s1 === 'warning' || s2 === 'warning') ? 'warning' : 'good';
            setCombinedSeverity(insightCombinedEl, priority);
        } catch (e) {
            console.warn('AI combined insight failed', e);
            // fallback text already present
            setCombinedSeverity(insightCombinedEl, 'warning');
        }
    })();

    // --- Populate Unit and Bidang summaries ---
    (function renderSummaries() {
        const units = [
            { name: 'Dinas', keu: 95, keg: 70 },
            { name: 'Suku Dinas', keu: 75, keg: 60 },
            { name: 'Gelanggang Remaja', keu: 40, keg: 35 },
            { name: 'PPOP', keu: 82, keg: 78 },
            { name: 'Unit A', keu: 55, keg: 45 }
        ];

        // sort by keuangan ascending (lowest first)
        units.sort((a,b) => a.keu - b.keu);

        const tbody = document.getElementById('unit-realisasi-body');
        tbody.innerHTML = '';
        units.forEach(u => {
            let statusEmoji = '🔴';
            let statusClass = '';
            if (u.keu > 80) { statusEmoji = '✅'; statusClass = 'text-green-600'; }
            else if (u.keu >= 50) { statusEmoji = '⚠️'; statusClass = 'text-yellow-600'; }
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="px-4 py-2">${u.name}</td>
                <td class="px-4 py-2">${u.keu}%</td>
                <td class="px-4 py-2">${u.keg}%</td>
                <td class="px-4 py-2"><span class="font-semibold ${statusClass}">${statusEmoji}</span></td>
            `;
            tbody.appendChild(tr);
        });

        // Bidang data
        const bidang = [
            { name: 'Sekretariat', keu: 88, keg: 72, nominal: 'Rp 120.000.000' },
            { name: 'Pemuda', keu: 64, keg: 58, nominal: 'Rp 80.000.000' },
            { name: 'Olahraga', keu: 45, keg: 32, nominal: 'Rp 40.000.000' },
            { name: 'Sarana & Prasarana', keu: 78, keg: 66, nominal: 'Rp 200.000.000' }
        ];

        const bidangList = document.getElementById('bidang-list');
        // Render 2x2 grid of doughnut charts for each bidang
        bidangList.innerHTML = `
            <div class="grid grid-cols-2 gap-4">
                ${bidang.map((b, i) => `
                    <div class="flex flex-col items-center">
                        <div class="w-full max-w-[220px] h-40">
                            <canvas id="bidangChart${i}" class="w-full h-full"></canvas>
                        </div>
                        <div class="mt-2 text-center">
                            <div class="font-medium text-main">${b.name}</div>
                            <div class="text-subtle text-xs">${b.nominal}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        // Instantiate Chart.js pies for each bidang (Keuangan vs remainder) with full legend labels
        bidang.forEach((b, idx) => {
            const canvas = document.getElementById(`bidangChart${idx}`);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: ['Terpenuhi (Keuangan %)', 'Sisa (%)'],
                    datasets: [{
                        data: [b.keu, Math.max(0, 100 - b.keu)],
                        backgroundColor: ['#16A34A', '#e5e7eb'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: true, position: 'bottom', labels: { boxWidth: 12 } },
                        tooltip: {
                            enabled: true,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.raw || 0;
                                    return `${label}: ${value}%`;
                                }
                            }
                        }
                    }
                }
            });
        });
    })();

    // --- Summary Modal Logic ---
    const summarizeBtn = document.getElementById('summarize-btn');
    const summaryModalOverlay = document.getElementById('summary-modal-overlay');
    const summaryModalContent = document.getElementById('summary-modal-content');
    const closeSummaryModalBtn = document.getElementById('close-summary-modal');
    const summaryContent = document.getElementById('summary-content');
    
    const showLoadingSummary = () => {
         summaryContent.innerHTML = `<div class="flex items-center justify-center h-32"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div></div>`;
    }

    if (summarizeBtn) {
        summarizeBtn.addEventListener('click', async () => {
            summaryModalOverlay.classList.remove('hidden');
            summaryModalContent.classList.remove('scale-95');
            showLoadingSummary();

            const summaryPrompt = "Buatkan ringkasan eksekutif dalam satu paragraf singkat mengenai status dasbor saat ini. Sorot unit dengan realisasi keuangan tertinggi dan unit dengan realisasi kegiatan terendah.";
            const summary = await callGeminiAPI(summaryPrompt);
            if (summary.includes('Terjadi kesalahan') || summary.includes('Maaf, saya tidak dapat memproses')) {
                summaryContent.innerHTML = `<div class="bg-gray-100 rounded p-4 text-sm text-gray-700">
                    <strong>Contoh Ringkasan Eksekutif:</strong><br>
                    Realisasi keuangan tahun 2025 telah mencapai 89% dengan unit Dinas mencatat realisasi tertinggi sebesar 95%. Namun, realisasi kegiatan terendah tercatat pada Sudin Jakarta Timur dengan capaian 40%. Secara keseluruhan, kinerja anggaran dan kegiatan menunjukkan tren positif namun masih terdapat ruang perbaikan pada beberapa unit.
                </div>`;
            } else {
                summaryContent.innerHTML = `<p>${summary}</p>`;
            }
        });
    }

    const closeSummaryModal = () => {
        summaryModalContent.classList.add('scale-95');
        summaryModalOverlay.classList.add('hidden');
    };

    if (closeSummaryModalBtn) {
        closeSummaryModalBtn.addEventListener('click', closeSummaryModal);
    }
    if (summaryModalOverlay) {
        summaryModalOverlay.addEventListener('click', (e) => {
            if (e.target === summaryModalOverlay) {
                closeSummaryModal();
            }
        });
    }

    // --- AI Insight Modal Handlers ---
    const openInsightBtn = document.getElementById('open-insight-btn');
    const insightModalOverlay = document.getElementById('insight-modal-overlay');
    const closeInsightModalBtn = document.getElementById('close-insight-modal');

    const openInsightModal = () => {
        insightModalOverlay.classList.remove('hidden');
    };
    const closeInsightModal = () => {
        insightModalOverlay.classList.add('hidden');
    };

    if (openInsightBtn) openInsightBtn.addEventListener('click', openInsightModal);
    if (closeInsightModalBtn) closeInsightModalBtn.addEventListener('click', closeInsightModal);
    if (insightModalOverlay) {
        insightModalOverlay.addEventListener('click', (e) => { 
            if (e.target === insightModalOverlay) closeInsightModal(); 
        });
    }
});
