const canvas = document.getElementById('tuval');
const ctx = canvas.getContext('2d');

let cicekler = [];
let damlalar = [];
let maxBuyumeX = -50; 

// Fotoğraftaki o çok canlı ve net renkler
const renkler = ['#FF3855', '#FFB02E', '#32FF7E', '#18DCFF', '#8258FA', '#FF1DCE', '#FFFFFF'];

function boyutAyarla() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', () => { boyutAyarla(); baslat(); });
boyutAyarla();

class Damla {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.hiz = 8 + Math.random() * 5;
    }
    ak() {
        this.y += this.hiz;
        if (this.y > canvas.height) this.reset();
    }
    ciz() {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + 10);
        ctx.stroke();
    }
}

class Cicek {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height - 10;
        this.sapUzunlugu = 0;
        // Fotoğraftaki gibi kısa ve orta boy saplar
        this.maksSap = 30 + Math.random() * 100;
        this.aktif = false;
        this.renk = renkler[Math.floor(Math.random() * renkler.length)];
        this.acmaOrani = 0;
        this.yaprakSayisi = 5; // Fotoğraftaki o klasik çiçek yapısı
    }

    guncelle() {
        if (!this.aktif && this.x < maxBuyumeX) {
            this.aktif = true;
        }
        if (this.aktif) {
            if (this.sapUzunlugu < this.maksSap) {
                this.sapUzunlugu += 2; // Sapın çıkma hızı
            } else if (this.acmaOrani < 1) {
                this.acmaOrani += 0.1; // Çiçeğin pıt diye açılma hızı
            }
        }
    }

    ciz() {
        if (!this.aktif) return;

        const cx = this.x;
        const cy = this.y - this.sapUzunlugu;

        // Sap Çizimi (İnce ve koyu yeşil)
        ctx.strokeStyle = '#1a3d17';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Çiçek Başı Çizimi (Fotoğraftaki o pikselsi/emoji tarzı çiçek)
        if (this.acmaOrani > 0) {
            const r = 8 * this.acmaOrani; // Yaprak boyutu
            
            ctx.save();
            ctx.translate(cx, cy);
            
            // Yaprakları tek tek çiz (Daha belirgin ve pürüzsüz daireler)
            ctx.fillStyle = this.renk;
            for (let i = 0; i < this.yaprakSayisi; i++) {
                const aci = (i * Math.PI * 2) / this.yaprakSayisi;
                // Yaprakların merkezden biraz dışarıda olması o çiçek şeklini verir
                const px = Math.cos(aci) * (r * 0.8);
                const py = Math.sin(aci) * (r * 0.8);
                
                ctx.beginPath();
                ctx.arc(px, py, r, 0, Math.PI * 2);
                ctx.fill();
                
                // Yapraklara hafif bir derinlik (kenar çizgisi)
                ctx.strokeStyle = 'rgba(0,0,0,0.1)';
                ctx.stroke();
            }

            // Çiçeğin göbeği (Sarı/Beyaz)
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.6, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }
}

function baslat() {
    cicekler = [];
    damlalar = [];
    maxBuyumeX = -50;
    // Fotoğraftaki gibi çok gür bir tarla için sayıyı artırdık
    const miktar = Math.floor(canvas.width / 2.5); 
    for (let i = 0; i < miktar; i++) cicekler.push(new Cicek());
    for (let i = 0; i < 100; i++) damlalar.push(new Damla());
}

function animasyon() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Yağmur
    damlalar.forEach(d => { d.ak(); d.ciz(); });

    // Sağa doğru yayılma hızı (Sakin bir akış için 3 ideal)
    maxBuyumeX += 3;

    // Çiçekler
    cicekler.forEach(c => { c.guncelle(); c.ciz(); });

    requestAnimationFrame(animasyon);
}

baslat();
animasyon();