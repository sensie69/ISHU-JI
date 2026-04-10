document.addEventListener('DOMContentLoaded', () => {
    // Screen transitions
    const screens = {
        start: document.getElementById('start-screen'),
        q1: document.getElementById('question-1'),
        q2: document.getElementById('question-2'),
        scratch: document.getElementById('scratch-screen')
    };

    const buttons = {
        start: document.getElementById('start-btn'),
        submit1: document.getElementById('submit-1'),
        submit2: document.getElementById('submit-2')
    };

    const inputs = {
        q1: document.getElementById('netflix-profile'),
        q2: document.getElementById('profile-password')
    };

    const errors = {
        e1: document.getElementById('error-1'),
        e2: document.getElementById('error-2')
    };

    function showScreen(screenId) {
        Object.values(screens).forEach(s => s.classList.remove('active'));
        screens[screenId].classList.add('active');
        
        if (screenId === 'scratch') {
            initScratchCard();
        }
    }

    buttons.start.addEventListener('click', () => showScreen('q1'));

    buttons.submit1.addEventListener('click', () => {
        const val = inputs.q1.value.trim().toLowerCase();
        if (val === "senpaiii") {
            showScreen('q2');
            errors.e1.textContent = "";
        } else if (val === "") {
            errors.e1.textContent = "Please enter the secret name, my love.";
        } else {
            errors.e1.textContent = "That doesn't feel like us... try again.";
        }
    });

    buttons.submit2.addEventListener('click', () => {
        const val = inputs.q2.value.trim();
        if (val === "1726") {
            showScreen('scratch');
            errors.e2.textContent = "";
        } else if (val === "") {
            errors.e2.textContent = "The key is missing...";
        } else {
            errors.e2.textContent = "The lock remains closed. Is that the right key?";
        }
    });

    // Download functionality
    document.addEventListener('click', (e) => {
        if (e.target.id === 'download-btn') {
            const img = document.getElementById('reward-image');
            const link = document.createElement('a');
            link.href = img.src;
            link.download = 'Our_Romantic_Moment.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    });

    function checkReveal(canvas, ctx) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let count = 0;
        for (let i = 0; i < imageData.data.length; i += 4) {
            if (imageData.data[i + 3] === 0) count++;
        }
        if (count > (imageData.data.length / 4) * 0.5) {
            canvas.style.transition = 'opacity 1s ease-out';
            canvas.style.opacity = '0';
            setTimeout(() => {
                canvas.remove();
                const downloadBtn = document.getElementById('download-btn');
                if (downloadBtn) {
                    downloadBtn.style.display = 'block';
                    downloadBtn.style.margin = '2rem auto';
                    downloadBtn.style.animation = 'fadeIn 0.5s ease-out';
                }
            }, 1000);
        }
    }

    // Scratch Card Logic
    function initScratchCard() {
        const canvas = document.getElementById('scratch-canvas');
        const ctx = canvas.getContext('2d');
        const container = canvas.parentElement;
        
        // Set canvas size to match container
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;

        // Draw overlay
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#4a0404');
        gradient.addColorStop(0.5, '#8b0000');
        gradient.addColorStop(1, '#1a0505');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add some text to the scratch surface
        ctx.font = '24px "Cormorant Garamond"';
        ctx.fillStyle = '#d4af37';
        ctx.textAlign = 'center';
        ctx.fillText('Scratch with Love', canvas.width / 2, canvas.height / 2);

        let isDrawing = false;

        function scratch(e) {
            if (!isDrawing) return;

            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
            const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 30, 0, Math.PI * 2);
            ctx.fill();
            
            if (Math.random() > 0.9) checkReveal(canvas, ctx);
        }

        canvas.addEventListener('mousedown', () => isDrawing = true);
        canvas.addEventListener('touchstart', (e) => {
            isDrawing = true;
            e.preventDefault();
        });

        window.addEventListener('mouseup', () => isDrawing = false);
        window.addEventListener('touchend', () => isDrawing = false);

        canvas.addEventListener('mousemove', scratch);
        canvas.addEventListener('touchmove', (e) => {
            scratch(e);
            e.preventDefault();
        });
    }
});
