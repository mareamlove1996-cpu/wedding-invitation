// تشغيل صوت فتح الباب
function playDoorSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // صوت الطرق
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);

    // صوت فتح الباب
    setTimeout(() => {
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();

        osc2.connect(gain2);
        gain2.connect(audioContext.destination);

        osc2.frequency.setValueAtTime(100, audioContext.currentTime);
        osc2.frequency.linearRampToValueAtTime(150, audioContext.currentTime + 0.5);
        gain2.gain.setValueAtTime(0.2, audioContext.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        osc2.start(audioContext.currentTime);
        osc2.stop(audioContext.currentTime + 0.5);
    }, 200);
}

// إنشاء طيور متحركة
function createBirds() {
    const birdsContainer = document.getElementById('birdsContainer');
    const birdEmojis = ['🕊️', '🐦', '🦅', '✨'];

    for (let i = 0; i < 5; i++) {
        const bird = document.createElement('div');
        bird.className = 'bird';
        bird.textContent = birdEmojis[Math.floor(Math.random() * birdEmojis.length)];
        bird.style.animationDelay = `${i * 1.5}s`;
        bird.style.top = `${Math.random() * 100}px`;
        birdsContainer.appendChild(bird);
    }
}

// العداد الموقت (Countdown Timer)
function startCountdown() {
    // تاريخ الزفاف: 14 سبتمبر 2026
    const weddingDate = new Date('2026-09-14T10:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days;
            document.getElementById('hours').textContent = hours;
            document.getElementById('minutes').textContent = minutes;
            document.getElementById('seconds').textContent = seconds;
        } else {
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
        }
    }

    updateCountdown(); // تحديث أولي
    setInterval(updateCountdown, 1000); // تحديث كل ثانية
}

// فتح الباب وإظهار المحتوى
function openDoor() {
    playDoorSound();

    setTimeout(() => {
        const doorContainer = document.getElementById('doorContainer');
        const invitationContent = document.getElementById('invitationContent');

        doorContainer.style.display = 'none';
        invitationContent.style.display = 'block';

        createBirds();
        startCountdown();
    }, 1500);
}

// تشغيل عند تحميل الصفحة
window.addEventListener('load', () => {
    openDoor();
});

// السماح بفتح الباب عند الضغط على الشاشة (للأجهزة المحمولة)
document.addEventListener('click', () => {
    if (document.getElementById('doorContainer').style.display !== 'none') {
        openDoor();
    }
});