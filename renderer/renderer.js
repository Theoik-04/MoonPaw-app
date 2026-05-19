const { MongoClient } = require("mongodb");

// 🔧 Sem vlož svůj MongoDB connection string
const uri = "mongodb+srv://Theo-04:Galaxy04@dashboard.jyfow0v.mongodb.net/moonpaw?appName=dashboard";


// 🔧 Tvoje Discord ID (pro načítání statistik)
const USER_ID = "383948762458095616";

// 🔧 Název databáze
const DB_NAME = "moonpaw";

// 🔧 Funkce pro připojení k databázi
async function connectDB() {
    const client = new MongoClient(uri);
    await client.connect();
    return client;
}

// ⭐ Načtení statistik uživatele
async function loadStats() {
    document.getElementById("title").innerText = "📊 Statistiky";
    const panel = document.getElementById("panel");

    const client = await connectDB();
    const db = client.db(DB_NAME);
    const users = db.collection("users");

    const user = await users.findOne({ userId: USER_ID });

    panel.innerHTML = `
        <h2>Uživatel: ${user.userId}</h2>
        <p>Coins: <b>${user.coins}</b></p>
        <p>XP: <b>${user.xp}</b></p>
        <p>Level: <b>${user.level}</b></p>
        <p>Streak: <b>${user.streak}</b></p>
    `;

    await client.close();
}

// ⭐ Furry obrázek
function loadFurry() {
    document.getElementById("title").innerText = "🦊 Furry obrázek";
    document.getElementById("panel").innerHTML = `
        <img src="https://randomfox.ca/images/${Math.floor(Math.random() * 100)}.jpg" width="400">
    `;
}

// ⭐ Osu modul (zatím placeholder)
function loadOsu() {
    document.getElementById("title").innerText = "🎮 Osu!";
    document.getElementById("panel").innerHTML = `
        <p>Osu statistiky budou tady.</p>
    `;
}

// ⭐ Nastavení (zatím placeholder)
function loadSettings() {
    document.getElementById("title").innerText = "⚙️ Nastavení";
    document.getElementById("panel").innerHTML = `
        <p>Nastavení MoonPawa bude tady.</p>
    `;
}

// ⭐ Moderátorské akce
async function loadModActions() {
    document.getElementById("title").innerText = "🔨 Moderátorské akce";
    const panel = document.getElementById("panel");

    const client = await connectDB();
    const db = client.db(DB_NAME);
    const logs = db.collection("modlogs");

    const actions = await logs.find().sort({ timestamp: -1 }).limit(20).toArray();

    let html = "<h2>Poslední moderátorské akce</h2>";

    if (actions.length === 0) {
        html += "<p>Žádné moderátorské akce zatím nejsou uložené.</p>";
    }

    actions.forEach(a => {
        html += `
            <div style="margin-bottom: 15px; padding: 10px; background: #1f1f1f; border-radius: 6px;">
                <p><b>Typ:</b> ${a.type}</p>
                <p><b>Uživatel:</b> ${a.user}</p>
                <p><b>Moderátor:</b> ${a.moderator}</p>
                <p><b>Detail:</b> ${a.detail}</p>
                <p><b>Čas:</b> ${new Date(a.timestamp).toLocaleString("cs-CZ")}</p>
            </div>
        `;
    });

    panel.innerHTML = html;

    await client.close();
}
