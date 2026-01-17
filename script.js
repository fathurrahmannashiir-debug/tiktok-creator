// FITUR 1: LIHAT PROFIL
function lihatProfil() {
    const user = document.getElementById('targetUser').value;
    if (!user) return alert("Ketik usernamenya dulu bro!");

    document.getElementById('profileCard').style.display = 'block';
    document.getElementById('displayUser').innerText = "@" + user;
    
    // Foto Profil Generator (Mockup)
    document.getElementById('pp').src = `https://api.dicebear.com/7.x/micah/svg?seed=${user}`;
    
    // Angka stats simulasi
    document.getElementById('followers').innerText = (Math.random() * 500).toFixed(1) + "K";
    document.getElementById('following').innerText = Math.floor(Math.random() * 1000);
}

function bukaTiktok() {
    const user = document.getElementById('targetUser').value;
    window.open(`https://www.tiktok.com/@${user}`, '_blank');
}

// FITUR 2: AI PREPARATION
function handlePreview() {
    const file = document.getElementById('videoUpload').files[0];
    if (!file) return;

    document.getElementById('videoName').innerText = "✅ " + file.name;
    document.getElementById('aiSuggestion').style.display = 'block';

    const name = file.name.toLowerCase();
    let cap = "Gak nyangka hasilnya sekeren ini! 😱 Cek sampai habis ya!";
    let tag = "#fyp #viral #trending #xyzbca";

    if (name.includes("game")) {
        cap = "Gameplay terseru minggu ini! 🔥 Siapa yang mau mabar?";
        tag = "#gaming #mobilelegends #gameplay #fyp";
    } else if (name.includes("lucu")) {
        cap = "Tahan tawa kalian! 😂 Tag temen kalian yang kayak gini.";
        tag = "#ngakak #lucu #komedi #kocak";
    }

    document.getElementById('finalCaption').value = cap;
    document.getElementById('finalHashtag').value = tag;
}

function copyText(id) {
    const el = document.getElementById(id);
    el.select();
    navigator.clipboard.writeText(el.value);
    alert("Berhasil disalin! Sekarang buka TikTok.");
}

function bukaAppTiktok() {
    // Mencoba membuka aplikasi TikTok langsung
    window.location.href = "snssdk1233://";
    // Jika tidak bisa, buka lewat browser
    setTimeout(() => {
        window.open("https://www.tiktok.com/upload", "_blank");
    }, 500);
}
