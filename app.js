// DATABASE EXPLORER APPLICATION LOGIC

// ==========================================
// 1. DATA DIRECTORY & CONFIGURATION
// ==========================================

const DATABASE_DIRECTORY = [
    {
        id: "localstorage",
        title: "LocalStorage / SessionStorage",
        subtitle: "Key-Value Store Browser Bawaan",
        type: "client",
        model: "nosql",
        tags: ["Browser API", "Key-Value", "Synchronous"],
        iconClass: "ls fa-box",
        desc: "Mekanisme penyimpanan bawaan browser yang menyimpan data berpasangan key-value secara sinkron. Data LocalStorage tetap bertahan selamanya, sedangkan SessionStorage hilang saat tab ditutup. Hanya mendukung string.",
        pros: [
            "Sangat mudah digunakan langsung tanpa instalasi library.",
            "Sangat cepat untuk membaca/menulis data ukuran kecil.",
            "Dukungan universal di seluruh browser modern."
        ],
        cons: [
            "Kapasitas kecil (maksimal sekitar 5MB per domain).",
            "Menghambat thread utama (Synchronous) jika data yang diolah besar.",
            "Tidak aman untuk data sensitif karena rentan serangan XSS."
        ],
        jsLibraries: ["localStorage API", "sessionStorage API"]
    },
    {
        id: "indexeddb",
        title: "IndexedDB",
        subtitle: "Database Objek Skala Besar Browser",
        type: "client",
        model: "nosql",
        tags: ["Browser API", "Object Store", "Asynchronous"],
        iconClass: "idb fa-folder-open",
        desc: "Database transaksional NoSQL berbasis objek di dalam browser. Dirancang untuk menampung data terstruktur dalam jumlah besar (termasuk file/binary blob), berjalan asinkron sehingga tidak mengganggu antarmuka pengguna.",
        pros: [
            "Kapasitas penyimpanan besar (bisa mencapai puluhan % dari sisa memori disk).",
            "Mendukung indeks pencarian ganda, transaksi, dan kueri kompleks.",
            "Berjalan asinkron (tidak memblokir rendering halaman)."
        ],
        cons: [
            "API bawaan (WASM/Native) sangat rumit dan berbasis callback kuno.",
            "Membutuhkan penanganan khusus untuk migrasi versi schema.",
            "Tidak secepat LocalStorage untuk data yang super kecil."
        ],
        jsLibraries: ["Dexie.js (Sangat Direkomendasikan)", "localForage", "idb"]
    },
    {
        id: "sqlite",
        title: "SQLite",
        subtitle: "Relational SQL File-Based Ringkas",
        type: "server",
        model: "sql",
        tags: ["SQL", "File-Based", "Serverless"],
        iconClass: "sqlite fa-feather-alt",
        desc: "Database relasional ACID penuh yang tidak memerlukan server mandiri karena seluruh database disimpan dalam satu file biasa di komputer. Banyak digunakan pada aplikasi mobile, desktop (Electron), dan pengujian.",
        pros: [
            "Tidak membutuhkan setup server database terpisah, port, atau user management.",
            "Sangat cepat karena kueri berjalan langsung pada file lokal.",
            "Mendukung SQL standar penuh (SELECT, JOIN, Transaction, Trigger)."
        ],
        cons: [
            "Tidak dirancang untuk aplikasi web dengan traffic konkurensi tulis tinggi.",
            "Fitur keamanan user built-in sangat terbatas.",
            "Seluruh database dapat diunduh jika file diletakkan di direktori publik server."
        ],
        jsLibraries: ["better-sqlite3 (NodeJS)", "sqlite3", "Sequelize ORM", "Prisma ORM"]
    },
    {
        id: "mongodb",
        title: "MongoDB",
        subtitle: "NoSQL Document DB Terpopuler",
        type: "server",
        model: "nosql",
        tags: ["NoSQL", "Document-Store", "Scalable"],
        iconClass: "mongo fa-leaf",
        desc: "Database berorientasi dokumen NoSQL yang menyimpan data dalam format mirip JSON (BSON). Sangat serasi dengan JavaScript karena data yang disimpan dan dimanipulasi berupa objek JSON biasa tanpa skema tetap.",
        pros: [
            "Skema sangat dinamis, memudahkan iterasi cepat tanpa perlu migrasi schema rumit.",
            "Integrasi natural dengan NodeJS/MERN stack.",
            "Sangat skalabel secara horizontal (sharding & clustering)."
        ],
        cons: [
            "Penggunaan memori RAM cenderung lebih tinggi dibanding SQL DB.",
            "Tidak disarankan untuk data transaksional yang memiliki hubungan relasi super rumit.",
            "Tidak mendukung JOIN secara optimal (menggunakan $lookup yang lambat)."
        ],
        jsLibraries: ["mongoose (ODM Populer)", "mongodb (Driver Native)"]
    },
    {
        id: "postgres",
        title: "PostgreSQL",
        subtitle: "Relational SQL Enterprise & JSON Native",
        type: "server",
        model: "sql",
        tags: ["SQL", "Enterprise", "JSON-Native"],
        iconClass: "postgres fa-database",
        desc: "Database relasional (RDBMS) open-source paling canggih yang menerapkan standar SQL ketat. postgres juga mendukung kolom bertipe JSONB (binary JSON) sehingga dapat difungsikan sebagai database relasional sekaligus NoSQL.",
        pros: [
            "Sangat tangguh, stabil, dan patuh terhadap standar ACID.",
            "Mendukung kueri spasial (PostGIS) dan tipe data JSON terenkripsi secara native.",
            "Ekosistem yang sangat matang untuk aplikasi skala enterprise."
        ],
        cons: [
            "Setup, tuning performa, dan manajemen koneksi (pooling) relatif lebih kompleks.",
            "Konsumsi resource tinggi untuk proses startup koneksi.",
            "Ketatnya skema terkadang memperlambat proses prototyping awal."
        ],
        jsLibraries: ["pg (Driver Utama)", "Prisma", "Sequelize", "Knex.js (Query Builder)"]
    },
    {
        id: "redis",
        title: "Redis",
        subtitle: "In-Memory Data Structure Store & Caching",
        type: "server",
        model: "nosql",
        tags: ["In-Memory", "Key-Value", "Pub/Sub"],
        iconClass: "redis fa-bolt",
        desc: "Penyimpanan struktur data di dalam memori utama (RAM) komputer. Redis bekerja luar biasa cepat (latensi di bawah 1 milidetik) dan sering digunakan sebagai sistem caching, manajemen session login, antrean, atau pub/sub.",
        pros: [
            "Kecepatan luar biasa karena operasi dilakukan sepenuhnya di RAM.",
            "Mendukung masa kedaluwarsa data (TTL/Time-To-Live).",
            "Menyediakan struktur data kaya seperti Hashes, Lists, Sets, Sorted Sets."
        ],
        cons: [
            "Kapasitas penyimpanan terbatas oleh besaran RAM server.",
            "Jika server mati mendadak tanpa snapshot persistence, data baru berisiko hilang.",
            "Bukan untuk penyimpanan data relasional terstruktur utama."
        ],
        jsLibraries: ["redis (Driver Resmi v4)", "ioredis"]
    },
    {
        id: "firestore",
        title: "Firebase Firestore",
        subtitle: "Cloud Document DB Real-time (BaaS)",
        type: "server",
        model: "nosql",
        tags: ["Serverless", "Document-Store", "Real-time"],
        iconClass: "firestore fa-cloud",
        desc: "Database dokumen NoSQL serverless berbasis cloud dari Google. Sangat diandalkan oleh developer JavaScript karena menyediakan SDK client-side yang memungkinkan sinkronisasi data real-time dan dukungan offline out-of-the-box.",
        pros: [
            "Sinkronisasi data real-time antar client tanpa setup WebSocket manual.",
            "Fitur caching offline otomatis untuk aplikasi mobile/web.",
            "Dukungan serverless penuh (tidak perlu pusing memikirkan infrastruktur server)."
        ],
        cons: [
            "Kueri pencarian teks penuh (full-text search) tidak didukung secara native.",
            "Skema biaya berbasis jumlah operasi baca/tulis dokumen (bisa membengkak jika kueri buruk).",
            "Lock-in vendor ekosistem Google Cloud."
        ],
        jsLibraries: ["firebase/firestore (Web SDK)", "firebase-admin (NodeJS)"]
    }
];

const QUIZ_QUESTIONS = [
    {
        q: "Database browser bawaan manakah yang berjalan secara ASINKRON dan sangat ideal untuk menyimpan data offline terstruktur dalam ukuran besar?",
        options: ["LocalStorage", "IndexedDB", "Cookies", "WebSQL"],
        answer: 1,
        explanation: "IndexedDB berjalan secara asinkron (tidak memblokir UI browser) dan mendukung penyimpanan data objek besar hingga batas penyimpanan disk lokal."
    },
    {
        q: "Manakah sintaks kueri Mongoose (MongoDB) yang benar untuk mencari produk dengan harga di bawah Rp 500.000?",
        options: [
            "Product.find({ price: < 500000 })",
            "Product.find({ price: { $lt: 500000 } })",
            "Product.select({ price: { $less: 500000 } })",
            "Product.find({ price: { $lte: 499999 } })"
        ],
        answer: 1,
        explanation: "Dalam MongoDB, operator $lt digunakan untuk operasi 'Less Than' (kurang dari). Sintaksnya dimasukkan ke dalam objek kueri bersarang."
    },
    {
        q: "Apa kegunaan utama fitur TTL (Time-To-Live) pada database Redis?",
        options: [
            "Membatasi jumlah query per detik",
            "Mengubah format data otomatis",
            "Menghapus data/kunci secara otomatis setelah durasi waktu tertentu",
            "Melakukan enkripsi keamanan pada RAM"
        ],
        answer: 2,
        explanation: "TTL (Time-To-Live) menetapkan batas umur sebuah data di Redis, sehingga data akan dihapus otomatis setelah waktu habis. Sangat penting untuk sistem caching."
    },
    {
        q: "Metode apa yang WAJIB dijalankan sebelum menyimpan tipe data Objek JavaScript ke dalam LocalStorage?",
        options: [
            "JSON.parse(obj)",
            "JSON.stringify(obj)",
            "obj.toString()",
            "encodeURIComponent(obj)"
        ],
        answer: 1,
        explanation: "LocalStorage hanya menerima string. Untuk menyimpan objek JS, kita harus mengubahnya menjadi format string JSON terlebih dahulu menggunakan JSON.stringify()."
    },
    {
        q: "Manakah pernyataan berikut yang BENAR tentang database SQLite?",
        options: [
            "SQLite memerlukan instalasi server database tersendiri.",
            "SQLite menyimpan seluruh data, skema, dan tabelnya di dalam satu file lokal biasa.",
            "SQLite tidak mendukung query JOIN relasional.",
            "SQLite hanya dapat dijalankan di sisi browser lewat cookie."
        ],
        answer: 1,
        explanation: "SQLite adalah database serverless dan file-based, yang berarti seluruh data aplikasi tersimpan di dalam satu file tunggal di disk lokal."
    },
    {
        q: "Mengapa menyimpan token autentikasi (JWT) yang sangat sensitif di LocalStorage dinilai kurang aman?",
        options: [
            "Karena datanya cepat hilang sendiri.",
            "Karena kapasitas penyimpanannya terlalu kecil.",
            "Karena rentan diakses oleh hacker melalui celah keamanan serangan XSS (Cross-Site Scripting).",
            "Karena LocalStorage hanya bisa diakses oleh NodeJS."
        ],
        answer: 2,
        explanation: "Data di LocalStorage dapat diakses dengan mudah oleh skrip JavaScript apa pun yang berjalan di domain yang sama. Jika ada celah XSS, hacker bisa mencuri token tersebut dengan mudah."
    },
    {
        q: "Database relasional PostgreSQL sangat populer untuk aplikasi NodeJS enterprise karena selain relasional, ia mendukung penyimpanan data...",
        options: [
            "Key-value instan seperti RAM Redis",
            "Native format dokumen JSON / JSONB yang berperforma tinggi",
            "Koleksi XML kuno",
            "Binary audio blob langsung"
        ],
        answer: 1,
        explanation: "PostgreSQL mendukung tipe data JSONB yang menyimpan dokumen JSON dalam format biner terkompresi, memungkinkan kueri indeks cepat pada properti JSON."
    },
    {
        q: "Library Node.js manakah yang sangat terkenal dengan performa baca/tulis SQLite tercepat tanpa memblokir thread?",
        options: ["sqlite3", "better-sqlite3", "sqlite-mysql", "pg-sqlite"],
        answer: 1,
        explanation: "`better-sqlite3` adalah library NodeJS SQLite terpopuler yang mengungguli library `sqlite3` bawaan dalam hal kecepatan dan sinkronisasi kueri yang lebih sederhana."
    },
    {
        q: "Di dalam ekosistem database relasional, perintah JOIN apakah yang mengembalikan baris data jika memiliki pasangan relasi di kedua tabel?",
        options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"],
        answer: 2,
        explanation: "INNER JOIN hanya akan mengembalikan baris data yang memiliki nilai yang cocok/berpasangan di kedua tabel yang digabungkan."
    },
    {
        q: "Database manakah di bawah ini yang paling cocok digunakan untuk menyimpan data chatting real-time dengan sinkronisasi instan di sisi web browser langsung?",
        options: ["PostgreSQL", "Redis", "SQLite", "Firebase Cloud Firestore"],
        answer: 3,
        explanation: "Firebase Firestore menyediakan client SDK dengan listener onSnapshot() yang menyinkronkan data langsung antara cloud database dan tampilan web tanpa perlu membangun server WebSocket sendiri."
    }
];

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
const AppState = {
    currentTab: "dashboard",
    currentSim: "localstorage",
    theme: "dark",
    
    // Simulators Data Cache
    simLocalStorage: {},
    simIndexedDB: [
        { id: 1, name: "Budi Santoso", email: "budi@mail.com", role: "Developer" },
        { id: 2, name: "Siti Rahma", email: "siti@mail.com", role: "UI/UX Designer" }
    ],
    simSQLite: [
        { id: 1, name: "Alice", major: "Informatika", grade: 3.91 },
        { id: 2, name: "Bob", major: "Sistem Informasi", grade: 3.25 },
        { id: 3, name: "Charlie", major: "Informatika", grade: 3.68 }
    ],
    simMongoDB: [
        { _id: "64c5a1f0a1b2c3d4e5f60001", name: "Laptop ROG", price: 17500000, stock: 5, tags: ["komputer", "gaming"] },
        { _id: "64c5a1f0a1b2c3d4e5f60002", name: "Mouse Wireless Logitech", price: 350000, stock: 25, tags: ["aksesoris", "kantor"] },
        { _id: "64c5a1f0a1b2c3d4e5f60003", name: "Monitor IPS 24 inch", price: 1800000, stock: 8, tags: ["komputer", "display"] }
    ],
    simRedis: {}, // Key: { value, ttl, maxTtl, intervalId }
    simJoinType: "inner",

    // Quiz State
    quiz: {
        questions: [],
        currentIdx: 0,
        score: 0,
        userAnswers: [], // Array of { questionIdx, chosenIdx, isCorrect }
        timerInterval: null,
        secondsLeft: 0
    }
};

// ==========================================
// 3. PAGE INITIALIZATION & NAVIGATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // Nav menu switching
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tabId = item.getAttribute("data-tab");
            switchTab(tabId);
        });
    });

    // Theme Toggle Handler
    const themeBtn = document.getElementById("theme-toggle-btn");
    // Check user preference
    const savedTheme = localStorage.getItem("jsdb-explorer-theme") || "dark";
    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        AppState.theme = "light";
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
    themeBtn.addEventListener("click", toggleTheme);

    // Initial Database Cards Render
    renderDatabaseCards();

    // Database search and filter input event listeners
    document.getElementById("db-search").addEventListener("input", filterDatabases);
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            filterDatabases();
        });
    });

    // Simulator Switcher Event Listeners
    const simBtns = document.querySelectorAll(".sim-btn");
    simBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            simBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const simName = btn.getAttribute("data-sim");
            switchSimulator(simName);
        });
    });

    // Initialize Simulator Actions
    initLocalStorageSimulator();
    initIndexedDBSimulator();
    initSQLiteSimulator();
    initMongoSimulator();
    initRedisSimulator();
    initJoinVisualizer();
    initQuizSystem();

    // Set Initial Page Title
    updateHeaderInfo("Dashboard Utama", "Selamat datang di JSDB Explorer. Pilih menu di samping untuk mulai belajar.");
}

function switchTab(tabId) {
    AppState.currentTab = tabId;
    
    // Update Navigation Active State
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        if (item.getAttribute("data-tab") === tabId) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Update Content Views
    const tabContents = document.querySelectorAll(".tab-content");
    tabContents.forEach(content => {
        if (content.id === `${tabId}-tab`) {
            content.classList.add("active");
        } else {
            content.classList.remove("active");
        }
    });

    // Header updates dynamically
    let title = "Dashboard Utama";
    let subtitle = "Selamat datang di JSDB Explorer. Pelajari database dengan cara yang interaktif.";
    
    if (tabId === "db-list") {
        title = "Katalog & Daftar Database";
        subtitle = "Eksplorasi macam-macam database yang bisa diintegrasikan dengan JavaScript.";
    } else if (tabId === "playground") {
        title = "Simulator Interaktif Database";
        subtitle = "Ujicoba kueri dan operasi database secara visual langsung di browser Anda.";
        // Trigger initial draws of simulators
        drawLocalStorageVisual();
        drawIndexedDBTable();
        runSQLiteQuery();
        renderMongoDocs();
    } else if (tabId === "comparison") {
        title = "Matriks Perbandingan Database";
        subtitle = "Tabel komprehensif untuk membantu Anda menentukan database terbaik bagi project JS Anda.";
    } else if (tabId === "quiz") {
        title = "Kuis Evaluasi Database";
        subtitle = "Uji tingkat pemahaman Anda tentang database klien dan server dalam pemrograman JavaScript.";
        resetQuizState();
    }

    updateHeaderInfo(title, subtitle);
    
    // Auto-scroll to top of main content
    document.querySelector(".main-content").scrollTop = 0;
}

function updateHeaderInfo(title, subtitle) {
    document.getElementById("page-title").textContent = title;
    document.getElementById("page-subtitle").textContent = subtitle;
}

function toggleTheme() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (AppState.theme === "dark") {
        document.body.classList.add("light-theme");
        AppState.theme = "light";
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem("jsdb-explorer-theme", "light");
    } else {
        document.body.classList.remove("light-theme");
        AppState.theme = "dark";
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem("jsdb-explorer-theme", "dark");
    }
}

// ==========================================
// 4. DATABASE DIRECTORY RENDER & FILTER
// ==========================================

function renderDatabaseCards() {
    const container = document.getElementById("db-cards-container");
    container.innerHTML = "";

    DATABASE_DIRECTORY.forEach(db => {
        const card = document.createElement("div");
        card.className = "db-detail-card";
        card.setAttribute("data-db-type", db.type);
        card.setAttribute("data-db-model", db.model);
        card.setAttribute("data-db-id", db.id);

        const tagsHTML = db.tags.map(tag => `<span class="tech-badge">${tag}</span>`).join("");
        
        let prosHTML = db.pros.map(pro => `<div class="feature-item pro"><i class="fa-solid fa-circle-check"></i> <span>${pro}</span></div>`).join("");
        let consHTML = db.cons.map(con => `<div class="feature-item con"><i class="fa-solid fa-circle-xmark"></i> <span>${con}</span></div>`).join("");

        card.innerHTML = `
            <div class="db-card-header">
                <div class="db-meta">
                    <div class="db-card-icon ${db.id}">
                        <i class="fa-solid ${db.iconClass.split(' ')[1]}"></i>
                    </div>
                    <div class="db-title">
                        <h4>${db.title}</h4>
                        <span>${db.subtitle}</span>
                    </div>
                </div>
                <div class="db-type-badge">${db.type === 'client' ? 'Client-Side' : 'Server-Side'}</div>
            </div>
            <div class="db-card-body">
                <p>${db.desc}</p>
                <div class="db-features">
                    <h5>Kelebihan (Pros):</h5>
                    ${prosHTML}
                    <h5 style="margin-top: 10px;">Kekurangan (Cons):</h5>
                    ${consHTML}
                </div>
            </div>
            <div class="db-card-footer">
                <div class="tech-badges">
                    ${tagsHTML}
                </div>
                <button class="sim-nav-btn" onclick="openDatabaseSimulator('${db.id}')">
                    Coba Simulator <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    document.getElementById("db-count").textContent = DATABASE_DIRECTORY.length;
}

function filterDatabases() {
    const searchQuery = document.getElementById("db-search").value.toLowerCase();
    const activeFilterBtn = document.querySelector(".filter-btn.active");
    const filterType = activeFilterBtn.getAttribute("data-filter");

    const cards = document.querySelectorAll(".db-detail-card");

    cards.forEach(card => {
        const dbId = card.getAttribute("data-db-id");
        const dbData = DATABASE_DIRECTORY.find(d => d.id === dbId);
        
        const matchesSearch = dbData.title.toLowerCase().includes(searchQuery) || 
                              dbData.subtitle.toLowerCase().includes(searchQuery) ||
                              dbData.desc.toLowerCase().includes(searchQuery) ||
                              dbData.tags.some(t => t.toLowerCase().includes(searchQuery));

        let matchesFilter = true;
        if (filterType === "client") {
            matchesFilter = dbData.type === "client";
        } else if (filterType === "server") {
            matchesFilter = dbData.type === "server";
        } else if (filterType === "sql") {
            matchesFilter = dbData.model === "sql";
        } else if (filterType === "nosql") {
            matchesFilter = dbData.model === "nosql";
        }

        if (matchesSearch && matchesFilter) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function openDatabaseSimulator(dbId) {
    switchTab("playground");
    switchSimulator(dbId);
    
    // Update active simulator selector button
    const simBtns = document.querySelectorAll(".sim-btn");
    simBtns.forEach(btn => {
        if (btn.getAttribute("data-sim") === dbId) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

function switchSimulator(simName) {
    AppState.currentSim = simName;

    // Show selected simulator view
    const simViews = document.querySelectorAll(".sim-view");
    simViews.forEach(view => {
        if (view.id === `sim-${simName}`) {
            view.classList.add("active");
        } else {
            view.classList.remove("active");
        }
    });

    // Run custom updates if needed
    if (simName === "localstorage") {
        drawLocalStorageVisual();
    } else if (simName === "indexeddb") {
        drawIndexedDBTable();
    } else if (simName === "sqlite") {
        runSQLiteQuery();
    } else if (simName === "mongodb") {
        renderMongoDocs();
    } else if (simName === "redis") {
        drawRedisRAMVisual();
    }
}

// ==========================================
// 5. LOCALSTORAGE SIMULATOR
// ==========================================

function initLocalStorageSimulator() {
    document.getElementById("btn-ls-set").addEventListener("click", () => {
        const key = document.getElementById("ls-key").value.trim();
        const value = document.getElementById("ls-value").value.trim();

        if (!key) {
            updateTerminal("ls", "localStorage.setItem()", "Error: Kunci (Key) tidak boleh kosong!", "error");
            return;
        }

        AppState.simLocalStorage[key] = value;
        drawLocalStorageVisual();

        const code = `// Menyimpan data ke LocalStorage\nlocalStorage.setItem('${key}', '${value}');`;
        const log = `> Sukses menyimpan data!\nKey: "${key}"\nValue: "${value}"`;
        updateTerminal("ls", code, log, "success");
    });

    document.getElementById("btn-ls-get").addEventListener("click", () => {
        const key = document.getElementById("ls-key").value.trim();

        if (!key) {
            updateTerminal("ls", "localStorage.getItem()", "Error: Kunci (Key) dibutuhkan untuk pencarian!", "error");
            return;
        }

        const value = AppState.simLocalStorage[key];
        const code = `// Mengambil data dari LocalStorage\nconst data = localStorage.getItem('${key}');\nconsole.log(data);`;
        
        if (value !== undefined) {
            const log = `> Data Ditemukan!\nResult: "${value}"`;
            updateTerminal("ls", code, log, "success");
        } else {
            const log = `> Data tidak ditemukan (null).\nLocalStorage mengembalikan nilai 'null' jika key tidak ada.`;
            updateTerminal("ls", code, log, "warning");
        }
    });

    document.getElementById("btn-ls-remove").addEventListener("click", () => {
        const key = document.getElementById("ls-key").value.trim();

        if (!key) {
            updateTerminal("ls", "localStorage.removeItem()", "Error: Kunci (Key) diperlukan untuk menghapus!", "error");
            return;
        }

        if (AppState.simLocalStorage[key] !== undefined) {
            delete AppState.simLocalStorage[key];
            drawLocalStorageVisual();
            const code = `// Menghapus data dari LocalStorage\nlocalStorage.removeItem('${key}');`;
            const log = `> Sukses menghapus key: "${key}"`;
            updateTerminal("ls", code, log, "success");
        } else {
            const code = `localStorage.removeItem('${key}');`;
            const log = `> Key "${key}" tidak ada di penyimpanan. Operasi diabaikan.`;
            updateTerminal("ls", code, log, "warning");
        }
    });

    document.getElementById("btn-ls-clear").addEventListener("click", () => {
        AppState.simLocalStorage = {};
        drawLocalStorageVisual();

        const code = `// Mengosongkan seluruh isi LocalStorage untuk domain ini\nlocalStorage.clear();`;
        const log = `> Seluruh penyimpanan LocalStorage berhasil dikosongkan!`;
        updateTerminal("ls", code, log, "success");
    });
}

function drawLocalStorageVisual() {
    const container = document.getElementById("ls-storage-visual");
    container.innerHTML = "";

    const keys = Object.keys(AppState.simLocalStorage);

    if (keys.length === 0) {
        container.innerHTML = `<div class="empty-placeholder">Belum ada data dalam LocalStorage simulator ini. Masukkan key dan value di kiri untuk membuat!</div>`;
        return;
    }

    keys.forEach(key => {
        const val = AppState.simLocalStorage[key];
        const card = document.createElement("div");
        card.className = "ls-entry-card";
        card.innerHTML = `
            <div>
                <span class="entry-key">${escapeHTML(key)}</span> : 
                <span class="entry-val">${escapeHTML(val)}</span>
            </div>
            <button class="btn-card-del" onclick="deleteLocalStorageKey('${key}')" title="Hapus item ini">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        container.appendChild(card);
    });
}

function deleteLocalStorageKey(key) {
    delete AppState.simLocalStorage[key];
    drawLocalStorageVisual();
    updateTerminal("ls", `localStorage.removeItem('${key}');`, `> Menghapus item dari antarmuka visual.\nKey: "${key}" telah dihapus.`, "success");
}

// ==========================================
// 6. INDEXEDDB SIMULATOR
// ==========================================

function initIndexedDBSimulator() {
    document.getElementById("btn-idb-add").addEventListener("click", () => {
        const name = document.getElementById("idb-name").value.trim();
        const email = document.getElementById("idb-email").value.trim();
        const role = document.getElementById("idb-role").value;

        if (!name || !email) {
            updateTerminal("idb", "db.users.add()", "Error: Nama dan Email wajib diisi!", "error");
            return;
        }

        // Generate unique integer ID
        const newId = AppState.simIndexedDB.length > 0 
            ? Math.max(...AppState.simIndexedDB.map(u => u.id)) + 1 
            : 1;

        const newUser = { id: newId, name, email, role };
        AppState.simIndexedDB.push(newUser);
        
        drawIndexedDBTable();

        const code = `// Mendaftarkan database menggunakan Dexie.js (wrapper IndexedDB)
const db = new Dexie('AppDB');
db.version(1).stores({
    users: '++id, name, email, role'
});

// Operasi Penulisan Data (Asinkron)
async function addUser() {
    const id = await db.users.add({
        name: '${name}',
        email: '${email}',
        role: '${role}'
    });
    console.log('Sukses menyimpan user dengan ID:', id);
}
addUser();`;

        const log = `> Record berhasil dimasukkan (IndexedDB: users)\nAuto-Increment Key (ID) dihasilkan: ${newId}\nData: ${JSON.stringify(newUser, null, 2)}`;
        updateTerminal("idb", code, log, "success");
        
        // Reset Inputs
        document.getElementById("idb-name").value = "";
        document.getElementById("idb-email").value = "";
    });

    document.getElementById("btn-idb-list").addEventListener("click", () => {
        drawIndexedDBTable();
        const code = `// Membaca seluruh data (Fetch All)
async function getAllUsers() {
    const users = await db.users.toArray();
    console.log(users);
}
getAllUsers();`;
        const log = `> Membaca ulang IndexedDB...\nBerhasil melacak ${AppState.simIndexedDB.length} record.`;
        updateTerminal("idb", code, log, "success");
    });

    document.getElementById("btn-idb-get").addEventListener("click", () => {
        const searchId = parseInt(document.getElementById("idb-search-id").value);

        if (isNaN(searchId)) {
            updateTerminal("idb", "db.users.get()", "Error: Masukkan ID angka yang valid!", "error");
            return;
        }

        const user = AppState.simIndexedDB.find(u => u.id === searchId);
        const code = `// Mencari baris data berdasarkan Primary Key (ID)
async function findUser(id) {
    const user = await db.users.get(id);
    if(user) {
        console.log('Ditemukan:', user);
    } else {
        console.log('User tidak ditemukan.');
    }
}
findUser(${searchId});`;

        if (user) {
            const log = `> Record Ditemukan!\nData: ${JSON.stringify(user, null, 2)}`;
            updateTerminal("idb", code, log, "success");
            highlightIndexedDBRow(searchId);
        } else {
            const log = `> Record dengan ID ${searchId} tidak ditemukan.`;
            updateTerminal("idb", code, log, "warning");
        }
    });

    document.getElementById("btn-idb-delete").addEventListener("click", () => {
        const searchId = parseInt(document.getElementById("idb-search-id").value);

        if (isNaN(searchId)) {
            updateTerminal("idb", "db.users.delete()", "Error: Masukkan ID angka yang valid untuk dihapus!", "error");
            return;
        }

        const index = AppState.simIndexedDB.findIndex(u => u.id === searchId);
        const code = `// Menghapus data berdasarkan Primary Key (ID)
async function deleteUser(id) {
    await db.users.delete(id);
    console.log('User terhapus.');
}
deleteUser(${searchId});`;

        if (index !== -1) {
            AppState.simIndexedDB.splice(index, 1);
            drawIndexedDBTable();
            const log = `> Record ID ${searchId} berhasil dihapus dari Object Store 'users'.`;
            updateTerminal("idb", code, log, "success");
            document.getElementById("idb-search-id").value = "";
        } else {
            const log = `> Gagal menghapus. Record ID ${searchId} tidak ditemukan.`;
            updateTerminal("idb", code, log, "warning");
        }
    });
}

function drawIndexedDBTable() {
    const tbody = document.querySelector("#idb-table-visual tbody");
    const placeholder = document.getElementById("idb-empty-placeholder");
    tbody.innerHTML = "";

    if (AppState.simIndexedDB.length === 0) {
        placeholder.style.display = "block";
        return;
    }

    placeholder.style.display = "none";

    AppState.simIndexedDB.forEach(user => {
        const tr = document.createElement("tr");
        tr.setAttribute("id", `idb-row-${user.id}`);
        tr.innerHTML = `
            <td><strong>${user.id}</strong></td>
            <td>${escapeHTML(user.name)}</td>
            <td>${escapeHTML(user.email)}</td>
            <td><span class="db-tag" style="margin:0; font-size:11px;">${user.role}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function highlightIndexedDBRow(id) {
    const row = document.getElementById(`idb-row-${id}`);
    if (row) {
        row.classList.add("row-pulsing");
        setTimeout(() => {
            row.classList.remove("row-pulsing");
        }, 3000);
    }
}

// ==========================================
// 7. SQLITE SIMULATOR
// ==========================================

function initSQLiteSimulator() {
    // Presets handler
    const presets = document.querySelectorAll(".preset-btn");
    presets.forEach(btn => {
        btn.addEventListener("click", () => {
            document.getElementById("sql-editor").value = btn.getAttribute("data-sql");
        });
    });

    document.getElementById("btn-run-sql").addEventListener("click", runSQLiteQuery);
    
    document.getElementById("btn-reset-sqlite").addEventListener("click", () => {
        AppState.simSQLite = [
            { id: 1, name: "Alice", major: "Informatika", grade: 3.91 },
            { id: 2, name: "Bob", major: "Sistem Informasi", grade: 3.25 },
            { id: 3, name: "Charlie", major: "Informatika", grade: 3.68 }
        ];
        runSQLiteQuery();
        updateTerminal("sqlite", `// Reset Database\ndb.exec("DELETE FROM students;");`, "> Database students telah di-reset ke nilai default.", "success");
    });
}

function runSQLiteQuery() {
    const sql = document.getElementById("sql-editor").value.trim();
    const resultTable = document.getElementById("sql-result-table");
    const container = document.getElementById("sql-table-container");

    let outputLog = "";
    let codeStr = "";

    // A very simple simulated SQL parser
    const selectRegex = /^\s*SELECT\s+(.+?)\s+FROM\s+students(?:\s+WHERE\s+(.+?))?\s*;?\s*$/i;
    const insertRegex = /^\s*INSERT\s+INTO\s+students\s*\((.+?)\)\s*VALUES\s*\((.+?)\)\s*;?\s*$/i;
    const deleteRegex = /^\s*DELETE\s+FROM\s+students(?:\s+WHERE\s+(.+?))?\s*;?\s*$/i;

    try {
        if (selectRegex.test(sql)) {
            const match = sql.match(selectRegex);
            const columns = match[1].split(",").map(c => c.trim());
            const whereClause = match[2];

            // Filter rows
            let filteredRows = [...AppState.simSQLite];
            if (whereClause) {
                filteredRows = filterSqlRows(filteredRows, whereClause);
            }

            // Render Table headers
            let finalCols = columns;
            if (columns.length === 1 && columns[0] === "*") {
                finalCols = ["id", "name", "major", "grade"];
            }

            let thead = `<tr>${finalCols.map(col => `<th>${col}</th>`).join("")}</tr>`;
            let tbody = "";

            if (filteredRows.length === 0) {
                tbody = `<tr><td colspan="${finalCols.length}" class="empty-placeholder">Query berhasil, tapi tidak ada data yang cocok.</td></tr>`;
            } else {
                filteredRows.forEach(row => {
                    tbody += `<tr>${finalCols.map(col => `<td>${row[col] !== undefined ? escapeHTML(String(row[col])) : 'NULL'}</td>`).join("")}</tr>`;
                });
            }

            resultTable.innerHTML = `<thead>${thead}</thead><tbody>${tbody}</tbody>`;
            
            outputLog = `> Query SELECT berhasil dijalankan.\nDitemukan ${filteredRows.length} baris hasil.`;
            codeStr = `const db = require('better-sqlite3')('sekolah.db');\n\n// Menyiapkan dan menjalankan SELECT query\nconst stmt = db.prepare(\`${sql}\`);\nconst rows = stmt.all();\nconsole.log(rows);`;
            updateTerminal("sqlite", codeStr, outputLog, "success");

        } else if (insertRegex.test(sql)) {
            const match = sql.match(insertRegex);
            const cols = match[1].split(",").map(c => c.trim().replace(/['"`]/g, ""));
            const vals = parseSqlValues(match[2]);

            if (cols.length !== vals.length) {
                throw new Error("Jumlah kolom dan nilai VALUES tidak sama!");
            }

            const newRow = {
                id: AppState.simSQLite.length > 0 ? Math.max(...AppState.simSQLite.map(s => s.id)) + 1 : 1
            };

            cols.forEach((col, index) => {
                let val = vals[index];
                // Cast types
                if (col === "grade") val = parseFloat(val);
                newRow[col] = val;
            });

            if (!newRow.name) {
                throw new Error("Kolom 'name' tidak boleh kosong!");
            }

            AppState.simSQLite.push(newRow);
            
            // Re-render select * to show result of insert
            document.getElementById("sql-editor").value = "SELECT * FROM students;";
            runSQLiteQuery();

            outputLog = `> INSERT QUERY sukses!\nBaris baru berhasil ditambahkan: ${JSON.stringify(newRow)}`;
            codeStr = `const db = require('better-sqlite3')('sekolah.db');\n\n// Menyiapkan query insert safe dari SQL Injection\nconst stmt = db.prepare('INSERT INTO students (name, major, grade) VALUES (?, ?, ?)');\nconst info = stmt.run('${newRow.name}', '${newRow.major || ""}', ${newRow.grade || 0.0});\nconsole.log('ID baris baru:', info.lastInsertRowid);`;
            updateTerminal("sqlite", codeStr, outputLog, "success");

        } else if (deleteRegex.test(sql)) {
            const match = sql.match(deleteRegex);
            const whereClause = match[1];

            let countBefore = AppState.simSQLite.length;
            if (whereClause) {
                // Keep rows that DO NOT match where clause
                AppState.simSQLite = AppState.simSQLite.filter(row => {
                    return !evaluateSqlCondition(row, whereClause);
                });
            } else {
                AppState.simSQLite = [];
            }

            let deletedCount = countBefore - AppState.simSQLite.length;

            document.getElementById("sql-editor").value = "SELECT * FROM students;";
            runSQLiteQuery();

            outputLog = `> DELETE QUERY sukses!\n${deletedCount} baris data terhapus.`;
            codeStr = `const db = require('better-sqlite3')('sekolah.db');\n\nconst stmt = db.prepare(\`${sql}\`);\nconst info = stmt.run();\nconsole.log('Jumlah baris terhapus:', info.changes);`;
            updateTerminal("sqlite", codeStr, outputLog, "success");

        } else {
            throw new Error("Sintaks SQL Simulator terbatas. Hanya mendukung query SELECT, INSERT, atau DELETE dasar pada tabel 'students'. Pastikan diakhiri titik koma ';'");
        }
    } catch (err) {
        resultTable.innerHTML = `<thead><tr><th>Error</th></tr></thead><tbody><tr><td class="empty-placeholder" style="color:var(--accent-red);">${err.message}</td></tr></tbody>`;
        updateTerminal("sqlite", `// Sintaks Error\n// Periksa kembali kueri SQL Anda.`, `> Gagal menjalankan kueri!\nDetail: ${err.message}`, "error");
    }
}

// Helpers for sqlite mock
function parseSqlValues(valsStr) {
    const vals = [];
    let current = "";
    let inQuotes = false;
    let quoteChar = "";

    for (let i = 0; i < valsStr.length; i++) {
        const char = valsStr[i];
        if ((char === "'" || char === '"') && (i === 0 || valsStr[i-1] !== '\\')) {
            if (inQuotes && char === quoteChar) {
                inQuotes = false;
            } else if (!inQuotes) {
                inQuotes = true;
                quoteChar = char;
            }
        } else if (char === ',' && !inQuotes) {
            vals.push(current.trim().replace(/^['"]|['"]$/g, ""));
            current = "";
        } else {
            current += char;
        }
    }
    vals.push(current.trim().replace(/^['"]|['"]$/g, ""));
    return vals;
}

function filterSqlRows(rows, whereStr) {
    return rows.filter(row => evaluateSqlCondition(row, whereStr));
}

function evaluateSqlCondition(row, whereStr) {
    // E.g. grade > 3.5 or name = 'Alice' or id = 2
    const tokens = whereStr.match(/(\w+)\s*(=|>|<|>=|<=|!=)\s*(.+)/i);
    if (!tokens) return true;

    const col = tokens[1].trim();
    const op = tokens[2].trim();
    let val = tokens[3].trim().replace(/^['"]|['"]$/g, "");

    const rowVal = row[col];
    
    // Convert Types
    if (typeof rowVal === "number") {
        val = parseFloat(val);
    }

    switch(op) {
        case "=": return rowVal === val;
        case ">": return rowVal > val;
        case "<": return rowVal < val;
        case ">=": return rowVal >= val;
        case "<=": return rowVal <= val;
        case "!=": return rowVal !== val;
        default: return true;
    }
}

// ==========================================
// 8. MONGODB SIMULATOR
// ==========================================

function initMongoSimulator() {
    document.getElementById("btn-mongo-insert").addEventListener("click", () => {
        const name = document.getElementById("mongo-name").value.trim();
        const price = parseInt(document.getElementById("mongo-price").value);
        const stock = parseInt(document.getElementById("mongo-stock").value);
        const tagsInput = document.getElementById("mongo-tags").value.trim();

        if (!name || isNaN(price) || isNaN(stock)) {
            updateTerminal("mongo", "db.products.insertOne()", "Error: Nama, Harga, dan Stok wajib diisi dengan benar!", "error");
            return;
        }

        const tags = tagsInput ? tagsInput.split(",").map(t => t.trim()) : [];
        
        // Mock MongoDB ObjectID format
        const mockObjectId = "64c5a1f0a1b" + Math.random().toString(16).substring(2, 15);

        const newDoc = {
            _id: mockObjectId,
            name,
            price,
            stock,
            tags
        };

        AppState.simMongoDB.push(newDoc);
        renderMongoDocs();

        const code = `// Menggunakan Mongoose ODM di Node.js
const newProduct = new Product({
    name: '${name}',
    price: ${price},
    stock: ${stock},
    tags: ${JSON.stringify(tags)}
});

// Menyimpan ke cluster Cloud MongoDB / Lokal
const result = await newProduct.save();
console.log('Dokumen Disimpan:', result);`;

        const log = `> db.products.insertOne(${JSON.stringify({ name, price, stock, tags }, null, 2)})\n\nWriteResult({\n  "nInserted": 1,\n  "writeConcernError": null,\n  "insertedId": ObjectId("${mockObjectId}")\n})`;
        
        updateTerminal("mongo", code, log, "success");

        // Clear forms
        document.getElementById("mongo-name").value = "";
        document.getElementById("mongo-price").value = "";
        document.getElementById("mongo-stock").value = "";
        document.getElementById("mongo-tags").value = "";
    });

    document.getElementById("btn-mongo-find").addEventListener("click", () => {
        renderMongoDocs();
        const code = `// Mencari seluruh dokumen dalam koleksi
const products = await Product.find({});
console.log(products);`;
        const log = `> db.products.find({})\n\nMenampilkan ${AppState.simMongoDB.length} dokumen.`;
        updateTerminal("mongo", code, log, "success");
    });

    document.getElementById("btn-mongo-query").addEventListener("click", () => {
        const filterStr = document.getElementById("mongo-query-filter").value.trim();
        let queryObj = {};

        try {
            queryObj = JSON.parse(filterStr);
        } catch (e) {
            updateTerminal("mongo", "Product.find()", `Error Parsing JSON Filter: ${e.message}\nFormat kueri harus berupa format JSON valid!`, "error");
            return;
        }

        // Apply filters
        const filteredDocs = AppState.simMongoDB.filter(doc => matchMongoQuery(doc, queryObj));
        
        renderMongoDocs(filteredDocs);

        const code = `// Mongoose Query dengan Filter BSON
const filteredProducts = await Product.find(${JSON.stringify(queryObj, null, 2)});
console.log(filteredProducts);`;

        const log = `> db.products.find(${JSON.stringify(queryObj)})\n\nMenemukan ${filteredDocs.length} dokumen yang cocok.`;
        updateTerminal("mongo", code, log, "success");
    });
}

function renderMongoDocs(docsToRender = null) {
    const list = document.getElementById("mongo-docs-visual");
    list.innerHTML = "";

    const docs = docsToRender || AppState.simMongoDB;

    if (docs.length === 0) {
        list.innerHTML = `<div class="empty-placeholder">Koleksi kosong. Tidak ada dokumen MongoDB yang cocok dengan filter kueri Anda.</div>`;
        return;
    }

    docs.forEach(doc => {
        const card = document.createElement("div");
        card.className = "mongo-doc-card";
        
        // Mock print ObjectId nicely
        const cleanDoc = { ...doc };
        delete cleanDoc._id;

        card.innerHTML = `
            <div class="mongo-doc-actions">
                <button class="btn-card-del" onclick="deleteMongoDoc('${doc._id}')" title="Hapus Dokumen ini">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
            <pre><code>{\n  <span style="color:var(--accent-blue)">"_id"</span>: <span style="color:var(--accent-gold)">ObjectId("${doc._id}")</span>,\n${Object.keys(cleanDoc).map(key => {
                let valStr = JSON.stringify(cleanDoc[key]);
                if (key === "name") valStr = `<span style="color:#fdba74">"${cleanDoc[key]}"</span>`;
                if (typeof cleanDoc[key] === "number") valStr = `<span style="color:var(--accent-blue)">${cleanDoc[key]}</span>`;
                return `  <span style="color:var(--accent-green)">"${key}"</span>: ${valStr}`;
            }).join(",\n")}\n}</code></pre>
        `;
        list.appendChild(card);
    });
}

function deleteMongoDoc(id) {
    const index = AppState.simMongoDB.findIndex(d => d._id === id);
    if (index !== -1) {
        AppState.simMongoDB.splice(index, 1);
        renderMongoDocs();

        const code = `// Mongoose deleteOne
await Product.deleteOne({ _id: '${id}' });`;
        const log = `> db.products.deleteOne({ _id: ObjectId("${id}") })\n\n{ "acknowledged": true, "deletedCount": 1 }`;
        updateTerminal("mongo", code, log, "success");
    }
}

// Advanced custom MongoDB JSON query simulator matcher
function matchMongoQuery(doc, query) {
    for (let key in query) {
        const condition = query[key];
        
        if (typeof condition === "object" && condition !== null) {
            // Evaluates operators like $lt, $gt, $lte, $gte, $in
            for (let op in condition) {
                const val = condition[op];
                if (op === "$lt" && !(doc[key] < val)) return false;
                if (op === "$gt" && !(doc[key] > val)) return false;
                if (op === "$lte" && !(doc[key] <= val)) return false;
                if (op === "$gte" && !(doc[key] >= val)) return false;
                if (op === "$eq" && !(doc[key] === val)) return false;
                if (op === "$ne" && !(doc[key] !== val)) return false;
                if (op === "$in" && Array.isArray(val) && !val.includes(doc[key])) return false;
            }
        } else {
            // Exact value match
            if (doc[key] !== condition) return false;
        }
    }
    return true;
}

// ==========================================
// 9. REDIS SIMULATOR (IN-MEMORY WITH TIMERS)
// ==========================================

function initRedisSimulator() {
    document.getElementById("btn-redis-set").addEventListener("click", () => {
        const key = document.getElementById("redis-key").value.trim();
        const val = document.getElementById("redis-val").value.trim();
        const ttlInput = parseInt(document.getElementById("redis-ttl").value);

        if (!key || !val) {
            updateTerminal("redis", "client.set()", "Error: Key dan Value tidak boleh kosong!", "error");
            return;
        }

        // Clear existing interval if key already exists
        if (AppState.simRedis[key] && AppState.simRedis[key].intervalId) {
            clearInterval(AppState.simRedis[key].intervalId);
        }

        const isTtl = !isNaN(ttlInput) && ttlInput > 0;
        let intervalId = null;

        if (isTtl) {
            // Countdown timer interval definition
            intervalId = setInterval(() => {
                const entry = AppState.simRedis[key];
                if (entry) {
                    entry.ttl--;
                    if (entry.ttl <= 0) {
                        clearInterval(entry.intervalId);
                        delete AppState.simRedis[key];
                        drawRedisRAMVisual();
                        updateTerminal("redis", `// Kedaluwarsa otomatis (Expired)\n// Key "${key}" dihapus oleh Redis server.`, `> Event EXPIRED: Key "${key}" otomatis terhapus dari memori RAM.`, "warning");
                    } else {
                        // Just update visual countdown bar
                        updateRedisCardTTLVisual(key);
                    }
                }
            }, 1000);
        }

        AppState.simRedis[key] = {
            value: val,
            ttl: isTtl ? ttlInput : -1, // -1 means persistent
            maxTtl: isTtl ? ttlInput : -1,
            intervalId
        };

        drawRedisRAMVisual();

        let code = "";
        let log = "";

        if (isTtl) {
            code = `// Set key dengan parameter EX (Expiration dalam detik)\nawait client.set('${key}', '${val}', {\n    EX: ${ttlInput}\n});`;
            log = `> SET ${key} "${val}" EX ${ttlInput}\nOK (Kunci diset dengan masa kedaluwarsa ${ttlInput} detik)`;
        } else {
            code = `// Set key permanen di memori\nawait client.set('${key}', '${val}');`;
            log = `> SET ${key} "${val}"\nOK (Kunci diset tanpa batas waktu)`;
        }

        updateTerminal("redis", code, log, "success");

        // Clear form values
        document.getElementById("redis-key").value = "";
        document.getElementById("redis-val").value = "";
        document.getElementById("redis-ttl").value = "";
    });

    document.getElementById("btn-redis-get").addEventListener("click", () => {
        const key = document.getElementById("redis-key").value.trim();

        if (!key) {
            updateTerminal("redis", "client.get()", "Error: Masukkan Key yang ingin dicari!", "error");
            return;
        }

        const entry = AppState.simRedis[key];
        const code = `// Membaca nilai string di memory RAM\nconst value = await client.get('${key}');\nconsole.log(value);`;

        if (entry) {
            const ttlStr = entry.ttl > 0 ? ` (TTL tersisa: ${entry.ttl}s)` : " (Persistent)";
            const log = `> GET ${key}\n"${entry.value}"${ttlStr}`;
            updateTerminal("redis", code, log, "success");
            highlightRedisCard(key);
        } else {
            const log = `> GET ${key}\n(nil) - Kunci tidak ditemukan atau sudah habis masa berlakunya (Expired).`;
            updateTerminal("redis", code, log, "warning");
        }
    });

    document.getElementById("btn-redis-del").addEventListener("click", () => {
        const key = document.getElementById("redis-key").value.trim();

        if (!key) {
            updateTerminal("redis", "client.del()", "Error: Masukkan Key yang ingin dihapus!", "error");
            return;
        }

        const code = `// Menghapus data dari memory RAM\nconst deletedCount = await client.del('${key}');`;

        if (AppState.simRedis[key]) {
            if (AppState.simRedis[key].intervalId) {
                clearInterval(AppState.simRedis[key].intervalId);
            }
            delete AppState.simRedis[key];
            drawRedisRAMVisual();
            const log = `> DEL ${key}\n(integer) 1 - Sukses menghapus kunci dari RAM.`;
            updateTerminal("redis", code, log, "success");
            document.getElementById("redis-key").value = "";
        } else {
            const log = `> DEL ${key}\n(integer) 0 - Kunci tidak ditemukan.`;
            updateTerminal("redis", code, log, "warning");
        }
    });
}

function drawRedisRAMVisual() {
    const container = document.getElementById("redis-ram-visual");
    container.innerHTML = "";

    const keys = Object.keys(AppState.simRedis);

    if (keys.length === 0) {
        container.innerHTML = `<div class="empty-placeholder">Memori Redis kosong. Gunakan SET untuk menyimpan data dengan atau tanpa kedaluwarsa (TTL).</div>`;
        return;
    }

    // Limit show 5 items for cleaner view
    keys.slice(0, 5).forEach(key => {
        const item = AppState.simRedis[key];
        const card = document.createElement("div");
        card.className = "redis-ram-card";
        card.setAttribute("id", `redis-card-${key}`);
        
        let ttlBadge = `<span class="redis-ttl-badge" style="color:var(--accent-green); background-color:rgba(16,185,129,0.1)">Persisten</span>`;
        let progressBar = "";

        if (item.ttl > 0) {
            ttlBadge = `<span class="redis-ttl-badge" id="redis-ttl-val-${key}">TTL: ${item.ttl}s</span>`;
            progressBar = `<div class="redis-progress-bar" id="redis-bar-${key}" style="width: 100%;"></div>`;
        }

        card.innerHTML = `
            <div class="redis-ram-header">
                <span class="redis-k"><i class="fa-solid fa-key"></i> ${escapeHTML(key)}</span>
                ${ttlBadge}
            </div>
            <div class="redis-v">${escapeHTML(item.value)}</div>
            ${progressBar}
        `;
        container.appendChild(card);
        
        if (item.ttl > 0) {
            updateRedisCardTTLVisual(key);
        }
    });
}

function updateRedisCardTTLVisual(key) {
    const item = AppState.simRedis[key];
    if (!item) return;

    const valBadge = document.getElementById(`redis-ttl-val-${key}`);
    const progressBar = document.getElementById(`redis-bar-${key}`);

    if (valBadge) {
        valBadge.textContent = `TTL: ${item.ttl}s`;
    }

    if (progressBar && item.maxTtl > 0) {
        const percentage = (item.ttl / item.maxTtl) * 100;
        progressBar.style.width = `${percentage}%`;
        
        // Turn bar orange/red as it gets lower
        if (percentage < 30) {
            progressBar.style.backgroundColor = "var(--accent-red)";
        } else if (percentage < 60) {
            progressBar.style.backgroundColor = "var(--accent-gold)";
        }
    }
}

function highlightRedisCard(key) {
    const card = document.getElementById(`redis-card-${key}`);
    if (card) {
        card.classList.add("row-pulsing");
        setTimeout(() => {
            card.classList.remove("row-pulsing");
        }, 1500);
    }
}

// ==========================================
// 10. POSTGRES JOIN VISUALIZER
// ==========================================

function initJoinVisualizer() {
    const joinBtns = document.querySelectorAll(".join-type-btn");
    joinBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            joinBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            AppState.simJoinType = btn.getAttribute("data-join");
            updateJoinQueryText();
        });
    });

    document.getElementById("btn-animate-join").addEventListener("click", performJoinAnimation);
}

function updateJoinQueryText() {
    const codeContainer = document.getElementById("join-sql-code");
    const type = AppState.simJoinType.toUpperCase();
    codeContainer.textContent = `SELECT users.name, orders.product FROM users ${type} JOIN orders ON users.id = orders.user_id;`;
}

function performJoinAnimation() {
    const resultTable = document.getElementById("table-join-result");
    const tbody = resultTable.querySelector("tbody");
    
    // Clear output and show loading message
    tbody.innerHTML = `<tr><td colspan="2" class="empty-placeholder"><i class="fa-solid fa-spinner fa-spin"></i> Menghubungkan baris data...</td></tr>`;

    // Highlight left/right table rows to show match searching
    const leftRows = document.querySelectorAll("#table-join-users tbody tr");
    const rightRows = document.querySelectorAll("#table-join-orders tbody tr");

    leftRows.forEach(r => r.classList.add("row-pulsing"));
    rightRows.forEach(r => r.classList.add("row-pulsing"));

    setTimeout(() => {
        // Remove pulsing
        leftRows.forEach(r => r.classList.remove("row-pulsing"));
        rightRows.forEach(r => r.classList.remove("row-pulsing"));

        // Join algorithm implementation
        const users = [
            { id: 1, name: "Budi" },
            { id: 2, name: "Siti" },
            { id: 3, name: "Iwan" }
        ];

        const orders = [
            { id: 101, user_id: 1, product: "Laptop" },
            { id: 102, user_id: 2, product: "Mouse" },
            { id: 103, user_id: 1, product: "Keyboard" },
            { id: 104, user_id: 5, product: "Monitor" } // ID 5 doesn't match
        ];

        let result = [];

        if (AppState.simJoinType === "inner") {
            // Matches only
            users.forEach(user => {
                const matchedOrders = orders.filter(o => o.user_id === user.id);
                matchedOrders.forEach(order => {
                    result.push({ name: user.name, product: order.product });
                });
            });
        } else if (AppState.simJoinType === "left") {
            // All users + matched orders
            users.forEach(user => {
                const matchedOrders = orders.filter(o => o.user_id === user.id);
                if (matchedOrders.length > 0) {
                    matchedOrders.forEach(order => {
                        result.push({ name: user.name, product: order.product });
                    });
                } else {
                    result.push({ name: user.name, product: "NULL" });
                }
            });
        } else if (AppState.simJoinType === "right") {
            // All orders + matched users
            orders.forEach(order => {
                const matchedUser = users.find(u => u.id === order.user_id);
                if (matchedUser) {
                    result.push({ name: matchedUser.name, product: order.product });
                } else {
                    result.push({ name: "NULL", product: order.product });
                }
            });
        }

        // Draw Joined Output Table
        tbody.innerHTML = "";
        result.forEach(row => {
            const tr = document.createElement("tr");
            tr.className = "ls-entry-card"; // Animation slide-in
            tr.style.display = "table-row";
            tr.innerHTML = `
                <td><strong>${row.name}</strong></td>
                <td><span class="db-tag" style="margin:0; ${row.product === 'NULL' ? 'opacity:0.5;' : ''}">${row.product}</span></td>
            `;
            tbody.appendChild(tr);
        });

    }, 1500); // 1.5 second animation
}

// ==========================================
// 11. INTERACTIVE QUIZ SYSTEM
// ==========================================

function initQuizSystem() {
    document.getElementById("btn-start-quiz").addEventListener("click", startQuiz);
    document.getElementById("btn-quit-quiz").addEventListener("click", () => {
        clearInterval(AppState.quiz.timerInterval);
        resetQuizState();
        switchTab("dashboard");
    });
    document.getElementById("btn-next-question").addEventListener("click", loadNextQuestion);
    document.getElementById("btn-restart-quiz").addEventListener("click", () => {
        resetQuizState();
        startQuiz();
    });
}

function resetQuizState() {
    clearInterval(AppState.quiz.timerInterval);
    AppState.quiz.questions = [];
    AppState.quiz.currentIdx = 0;
    AppState.quiz.score = 0;
    AppState.quiz.userAnswers = [];
    
    document.getElementById("quiz-welcome-view").classList.add("active");
    document.getElementById("quiz-question-view").classList.remove("active");
    document.getElementById("quiz-result-view").classList.remove("active");
}

function startQuiz() {
    // Pick 5 random questions from QUIZ_QUESTIONS pool
    const shuffled = [...QUIZ_QUESTIONS].sort(() => 0.5 - Math.random());
    AppState.quiz.questions = shuffled.slice(0, 5);
    
    document.getElementById("quiz-welcome-view").classList.remove("active");
    document.getElementById("quiz-question-view").classList.add("active");
    document.getElementById("total-q-num").textContent = 5;

    renderQuestion();
}

function renderQuestion() {
    const qIdx = AppState.quiz.currentIdx;
    const currentQ = AppState.quiz.questions[qIdx];
    
    document.getElementById("current-q-num").textContent = qIdx + 1;
    
    // Update progress bar
    const progressPercent = ((qIdx + 1) / 5) * 100;
    document.getElementById("quiz-progress-fill").style.width = `${progressPercent}%`;

    document.getElementById("question-text").textContent = currentQ.q;
    
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    const alphabet = ["A", "B", "C", "D"];

    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `
            <span class="option-marker">${alphabet[index]}</span>
            <span>${escapeHTML(opt)}</span>
        `;
        btn.addEventListener("click", () => selectOption(index));
        optionsContainer.appendChild(btn);
    });

    document.getElementById("btn-next-question").setAttribute("disabled", "true");

    // Timer logic: 20 seconds per question
    startQuestionTimer(20);
}

function startQuestionTimer(seconds) {
    clearInterval(AppState.quiz.timerInterval);
    AppState.quiz.secondsLeft = seconds;
    const timerDisplay = document.getElementById("quiz-timer");
    timerDisplay.innerHTML = `Sisa Waktu: <strong style="color:var(--accent-green);">${seconds}s</strong>`;

    AppState.quiz.timerInterval = setInterval(() => {
        AppState.quiz.secondsLeft--;
        if (AppState.quiz.secondsLeft <= 5) {
            timerDisplay.innerHTML = `Sisa Waktu: <strong style="color:var(--accent-red);">${AppState.quiz.secondsLeft}s</strong>`;
        } else {
            timerDisplay.innerHTML = `Sisa Waktu: <strong style="color:var(--accent-green);">${AppState.quiz.secondsLeft}s</strong>`;
        }

        if (AppState.quiz.secondsLeft <= 0) {
            clearInterval(AppState.quiz.timerInterval);
            // Lock and reveal answer as incorrect (expired time)
            lockQuizChoices(-1); // -1 means none chosen
        }
    }, 1000);
}

function selectOption(chosenIndex) {
    clearInterval(AppState.quiz.timerInterval);
    lockQuizChoices(chosenIndex);
}

function lockQuizChoices(chosenIdx) {
    const qIdx = AppState.quiz.currentIdx;
    const question = AppState.quiz.questions[qIdx];
    const correctIdx = question.answer;
    const optionsButtons = document.querySelectorAll(".option-btn");

    optionsButtons.forEach((btn, index) => {
        // Disable choices
        btn.setAttribute("disabled", "true");
        btn.style.cursor = "default";

        // Mark correct in Green
        if (index === correctIdx) {
            btn.classList.add("correct-choice");
        }
        
        // Mark user choice in Red if wrong
        if (index === chosenIdx && chosenIdx !== correctIdx) {
            btn.classList.add("wrong-choice");
        }
    });

    // Record answer state
    const isCorrect = chosenIdx === correctIdx;
    if (isCorrect) AppState.quiz.score += 20;

    AppState.quiz.userAnswers.push({
        questionIdx: qIdx,
        chosenIdx: chosenIdx,
        isCorrect: isCorrect
    });

    // Enable next button
    document.getElementById("btn-next-question").removeAttribute("disabled");
}

function loadNextQuestion() {
    AppState.quiz.currentIdx++;
    if (AppState.quiz.currentIdx < 5) {
        renderQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    document.getElementById("quiz-question-view").classList.remove("active");
    document.getElementById("quiz-result-view").classList.add("active");

    const score = AppState.quiz.score;
    document.getElementById("result-score").textContent = score;

    // Custom headers based on score
    let title = "Anda Perlu Belajar Lagi!";
    let desc = "Skor Anda masih kurang. Coba pelajari kembali menu Daftar Database dan Simulator sebelum mengulang kuis!";
    const circle = document.querySelector(".result-score-circle");
    
    if (score >= 80) {
        title = "Luar Biasa! Anda Master Database!";
        desc = `Hebat sekali! Anda menjawab dengan benar hampir seluruh pertanyaan. Anda siap melangkah ke integrasi real-world.`;
        circle.style.borderColor = "var(--accent-green)";
    } else if (score >= 60) {
        title = "Cukup Baik, Teruskan Belajar!";
        desc = `Poin yang lumayan. Ada beberapa hal kecil yang terlewat, baca ulang pros & cons database di menu daftar db.`;
        circle.style.borderColor = "var(--accent-gold)";
    } else {
        circle.style.borderColor = "var(--accent-red)";
    }

    document.getElementById("result-title").textContent = title;
    document.getElementById("result-desc").textContent = desc;

    // Review Summary rendering
    const summaryBox = document.getElementById("quiz-answers-summary");
    summaryBox.innerHTML = "";

    AppState.quiz.questions.forEach((q, index) => {
        const ansInfo = AppState.quiz.userAnswers[index];
        const isCorrect = ansInfo.isCorrect;
        
        const summaryItem = document.createElement("div");
        summaryItem.className = "summary-item";

        let userAnsText = ansInfo.chosenIdx >= 0 ? q.options[ansInfo.chosenIdx] : "Waktu Habis (Kosong)";
        let correctAnsText = q.options[q.answer];

        summaryItem.innerHTML = `
            <h5>${index + 1}. ${escapeHTML(q.q)}</h5>
            <p class="your-ans ${isCorrect ? 'correct' : ''}">
                <i class="fa-solid ${isCorrect ? 'fa-check-circle' : 'fa-times-circle'}"></i> 
                Jawaban Anda: <strong>${escapeHTML(userAnsText)}</strong>
            </p>
            ${!isCorrect ? `<p class="correct-ans"><i class="fa-solid fa-info-circle"></i> Jawaban Benar: <strong>${escapeHTML(correctAnsText)}</strong></p>` : ''}
            <p style="margin-top: 8px; color: var(--text-muted); font-size:11px;"><em>Penjelasan: ${escapeHTML(q.explanation)}</em></p>
        `;

        summaryBox.appendChild(summaryItem);
    });
}

// ==========================================
// 12. HELPER UTILITY FUNCTIONS
// ==========================================

function updateTerminal(prefix, code, log, status) {
    const codeDisplay = document.getElementById(`${prefix}-code-display`);
    const outputDisplay = document.getElementById(`${prefix}-output-display`);

    if (codeDisplay) {
        codeDisplay.textContent = code;
    }

    if (outputDisplay) {
        outputDisplay.textContent = log;
        outputDisplay.style.color = "var(--text-muted)";
        
        if (status === "success") {
            outputDisplay.style.color = "var(--accent-green)";
        } else if (status === "error") {
            outputDisplay.style.color = "var(--accent-red)";
        } else if (status === "warning") {
            outputDisplay.style.color = "var(--accent-gold)";
        }
    }
}

function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
