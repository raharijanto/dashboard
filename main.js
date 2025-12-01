const apiUrl = "https://script.google.com/macros/s/AKfycbxu9oxZOLgpNH_AvtSiInaMeGM07M3qsl0EoQBoKdT6guYAk5vLt9NOmf03d744mrgD/exec";

// Variabel untuk menyimpan hasil
let pasalPidana = []; // Daftar pasal unik
const totalPasalVariables = {}; // Objek untuk menyimpan hitungan total per pasal
let nilaiAduanPasal = [];
    
chartIt();

async function chartIt() {
    await processApiData();
    const ctx = document.getElementById('pasalChart').getContext('2d');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: pasalPidana,
            datasets: [{
                label: 'Jumlah Aduan',
                data: nilaiAduanPasal,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

async function processApiData() {
    let apiData = null;

    // --- Langkah 1: Mengambil Data dari API ---
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`Gagal mengambil data! Status HTTP: ${response.status}`);
        }

        // Asumsi struktur respons API adalah { "data": [...] }
        const fullData = await response.json(); 
            
        // Memastikan key "data" ada di respons API
        if (fullData && fullData.data) {
            apiData = fullData.data;
            console.log("✅ Data berhasil diambil dan siap diproses.");
        } else {
            console.error("❌ Struktur data API tidak sesuai. Key 'data' tidak ditemukan.");
            return;
        }
            
    } catch (error) {
        console.error("🔥 Terjadi kesalahan saat fetch data:", error);
        return;
    }

    // --- Langkah 2: Memproses dan Menghitung Pasal ---
        
    // Objek sementara untuk menghitung frekuensi
    const pasalCount = {}; 

    apiData.forEach(item => {
        // Pastikan nilai pasal diubah ke string dan dibersihkan
        const pasal = String(item.Pasal).trim(); 

        // Hitung frekuensi
        pasalCount[pasal] = (pasalCount[pasal] || 0) + 1;
    });
        
    // --- Langkah 3: Menetapkan Hasil ke Variabel ---
        
    // 1. Dapatkan daftar pasal unik
    pasalPidana = Object.keys(pasalCount);

    // 2. Buat variabel total untuk setiap pasal
    for (const pasal in pasalCount) {
        if (pasalCount.hasOwnProperty(pasal)) {
            // Ubah nama pasal menjadi format variabel yang valid (cth: "27(1)" -> "27_1")
            const variableName = `totalPasal_${pasal.replace(/[()]/g, '_').replace(/-/g, '_')}`;
                
            // Simpan hitungan ke objek totalPasalVariables
            totalPasalVariables[variableName] = pasalCount[pasal];
        }
    }

    //console.log("\n--- HASIL AKHIR ---");
    //console.log("1. Variabel 'pasalPidana' (Pasal Unik):");
    //console.log(pasalPidana);
    //console.log("\n2. Variabel Total (Tersimpan dalam objek 'totalPasalVariables'):");
    nilaiAduanPasal = Object.values(totalPasalVariables); 
    //console.log(totalPasalVariables);
}

const sideMenu = document.querySelector("aside");
const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");
const themeToggler = document.querySelector(".theme-toggler");

menuBtn.addEventListener('click', () => {
    sideMenu.style.display = 'block';
})

closeBtn.addEventListener('click', () => {
    sideMenu.style.display = 'none';
})

themeToggler.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme-variables');

    themeToggler.querySelector('span:nth-child(1)').classList.toggle('active');
    themeToggler.querySelector('span:nth-child(2)').classList.toggle('active');
})