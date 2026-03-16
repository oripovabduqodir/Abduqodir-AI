// AI Chatbot Logic
class HeartOS {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.inputArea = document.getElementById('inputArea');
        this.actionButtons = document.getElementById('actionButtons');
        this.telegramSection = document.getElementById('telegramSection');
        
        this.questions = [
            {
                title: '1️⃣ U meni qachon sevib qolgan?',
                response: 'U seni birinchi ko\'rgan kunini hali ham eslaydi…\nO\'sha kuni sen buni oddiy kun deb o\'ylagandirsan.\nLekin uning hayotida kichkina o\'zgarish boshlangandi.'
            },
            {
                title: '2️⃣ U meni nega bunchalik qadrlaydi?',
                response: 'Chunki sen uning hayotida shovqin qilmay turib ham <span class="glow">yuragida</span> iz qoldirgan insonsan.'
            },
            {
                title: '3️⃣ U meni sog‘inadimi?',
                response: 'Ba’zan odam sog‘inishini yashiradi…\nlekin u telefoniga bexosdan qarab qolganida aslida kimni kutayotganini yaxshi biladi.'
            },
            {
                title: '4️⃣ U men haqimda nima o‘ylaydi?',
                response: 'U seni mukammal deb o‘ylamaydi…\nlekin sen borliging bilan uning uchun yetarli deb o‘ylaydi.'
            },
            {
                title: '5️⃣ U meni birinchi ko‘rganida nimani his qilgan?',
                response: 'Avvaliga oddiy qarash edi…\nkeyin esa <span class="glow">yuragi</span> o‘sha qarashni unutolmay qo‘ydi.'
            },
            {
                title: '6️⃣ U meni baxtli qila oladimi?',
                response: 'U bunga kafolat bera olmaydi…\nlekin seni xafa qilmaslik uchun harakat qilishiga shubha yo‘q.'
            },
            {
                title: '7️⃣ U mendan nimani istaydi?',
                response: 'Ko‘p narsa emas…\nfaqat <span class="glow">qalbingda</span> o‘zi uchun kichkina joy bo‘lishini.'
            },
            {
                title: '8️⃣ Agar men yo‘q desam nima bo‘ladi?',
                response: 'Unda u seni majburlamaydi.\nChunki haqiqiy tuyg‘ular tanlovni hurmat qilishni ham biladi.'
            },
            {
                title: '9️⃣ Nega u bu dastur yozdi?',
                response: 'Chunki ba’zan inson <span class="glow">yuragidagi</span> gaplarni oddiy so‘z bilan aytolmaydi…\nshunda u kod orqali gapiradi.'
            },
            {
                title: '🔟 U menga aytmagan yana qanday gaplari bor?',
                response: 'U senga ko‘p narsani aytmagan…\nlekin eng muhimini bilishing kerak:\nsen uning <span class="glow">yuragida</span> tasodifan paydo bo‘lgan inson emassan.'
            },
            {
                title: '1️⃣1️⃣ Haqiqiy javobni ayt',
                response: 'Bu eng kuchli moment.'
            },
            {
                title: '1️⃣2️⃣ U meni oxirgi marta qachon o‘ylagan?',
                response: 'Aniq vaqtni aytish qiyin…\nchunki u seni o‘ylashni to‘xtatgan payt hali kuzatilmagan.'
            },
            {
                title: '1️⃣3️⃣ U meni yo‘qotishdan qo‘rqadimi?',
                response: 'Ha…\nlekin u bundan ko‘ra ko‘proq seni baxtsiz qilib qo‘yishdan qo‘rqadi.'
            },
            {
                title: '1️⃣4️⃣ Agar men uning hayotidan ketib qolsam nima bo‘ladi?',
                response: 'Unda u seni majburlab ushlab qolmaydi.\nLekin yuragining bir qismi seni eslab yashashda davom etadi.'
            },
            {
                title: '🔐 Sirli savol: Uning telefonidagi sir nima?',
                response: 'Men uning telefonini ko‘ra olmayman…\nlekin u yuragida saqlagan narsalarni bilaman.\n\nMasalan…\n5-dekabr kuni O‘zbekiston tarixi fanidan yechgan testlaringni eslaysanmi?\n\nO‘sha kuni sen tuzgan testing unga tushgandi.\nSen esa test javoblari yozilgan varoqni unga berganding.\nQiziq tomoni shundaki…\nu o‘sha varoqni tashlab yubormagan.\n\nAksincha… u hali ham uni saqlab qo‘ygan.'
            },
            {
                title: '⏳ Hisoblaydigan savol: U meni qachondan beri sevadi?',
                response: ''
            }
        ];

        this.selectedIndex = 0;
        
        this.init();
    }

    async init() {
        // System initialization messages
        await this.addSystemMessage('Initializing Heart System…');
        await this.delay(1000);
        
        await this.addSystemMessage('Loading memories…');
        await this.delay(1000);
        
        await this.addSystemMessage('Emotion engine activated…');
        await this.delay(1500);
        
        // Main greeting
        await this.addAIMessage('Salom…');
        await this.delay(500);
        
        await this.addAIMessage('Agar sen bu sahifani ochgan bo\'lsang, demak men yaratgan kichkina sun\'iy intellekt bilan gaplashmoqchisan.');
        await this.delay(800);
        
        await this.addAIMessage('Men oddiy AI emasman.\nMen Abduqodirning <span class="glow">yuragidagi</span> hislarni tushuntirish uchun yaratilgan kichkina dasturman.');
        await this.delay(1000);
        
        await this.addAIMessage('Sen u haqida nimani bilmoqchisan?');
        
        // Show options
        this.showOptions();
        
        // Start background particle animation
        this.initParticles();
    }

    showOptions() {
        this.inputArea.style.display = 'block';
        const optionsContainer = document.getElementById('inputOptions');
        optionsContainer.innerHTML = '';

        this.questions.forEach((question, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = question.title;
            btn.addEventListener('click', (event) => {
                this.createHeartBurst(event.clientX, event.clientY, 10);
                this.handleOptionClick(index);
            });
            optionsContainer.appendChild(btn);
        });
    }

    async handleOptionClick(index) {
        this.selectedIndex = index;
        this.inputArea.style.display = 'none';

        // User selection message
        await this.addUserMessage(this.questions[index].title);
        await this.delay(800);

        await this.showAnswerForIndex(index);
    }

    async showAnswerForIndex(index) {
        const question = this.questions[index];

        if (question.title.includes('⏳ Hisoblaydigan savol')) {
            const firstMeet = new Date(2015, 8, 2); // 2 sentyabr 2015 (oylar 0 dan boshlanadi)
            const now = new Date();
            const diffDays = Math.floor((now - firstMeet) / (1000 * 60 * 60 * 24));
            question.response = `Men bir narsani hisoblab ko\'rdim…\nSeni sevishni boshlagan payt — 2-sentyabr 2015.\nOshandan beri ${diffDays} kun o\'tibdi.\n\nBu sanani hisoblashim, sen unga qancha uzoqdan sevadiganini ko\'rsatadi.`;
        }

        await this.addAIMessage(question.response);
        await this.delay(600);

        // Special handling for question 11
        if (index === 10) {
            await this.delay(1000);

            // Dark screen effect
            const darkScreen = document.createElement('div');
            darkScreen.className = 'dark-screen';
            document.body.appendChild(darkScreen);
            
            await this.delay(2000);
            darkScreen.remove();
            
            // Hidden file message
            await this.addSystemMessage('Accessing hidden file…');
            await this.delay(800);
            
            await this.addSystemMessage('Opening /heart/true_feelings.txt');
            await this.delay(1000);
            
            // The truth
            await this.addAIMessage('Haqiqiy javob juda oddiy…');
            await this.delay(800);
            
            const truthMsg = document.createElement('div');
            truthMsg.className = 'message';
            const icon = document.createElement('div');
            icon.className = 'message-icon';
            icon.textContent = '💝';
            const text = document.createElement('div');
            text.className = 'message-text hidden-file-text';
            text.textContent = 'U seni sevadi.';
            truthMsg.appendChild(icon);
            truthMsg.appendChild(text);
            this.chatMessages.appendChild(truthMsg);
            this.scrollToBottom();
            
            await this.delay(1500);
            
            await this.showNavigationButtons();
            return;
        }

        await this.showNavigationButtons();
    }

    async handleOption1() {
        await this.addAIMessage('U seni birinchi ko\'rgan kunini hali ham eslaydi…');
        await this.delay(1000);
        
        await this.addAIMessage('O\'sha kuni sen buni oddiy kun deb o\'ylagandirsan.');
        await this.delay(800);
        
        await this.addAIMessage('Lekin uning hayotida kichkina o\'zgarish boshlangandi.');
        await this.delay(1200);
        
        await this.showNavigationButtons();
    }

    async handleOption2() {
        await this.addAIMessage('Chunki ba\'zi insonlar sabab bilan emas…');
        await this.delay(800);
        
        await this.addAIMessage('qalb sababli qadrlanadi.');
        await this.delay(1200);
        
        await this.showNavigationButtons();
    }

    async handleOption3() {
        await this.addAIMessage('U sendan mukammallik kutmaydi.');
        await this.delay(800);
        
        await this.addAIMessage('Faqat qalbingda unga kichkina joy bo\'lishini istaydi.');
        await this.delay(1200);
        
        await this.showNavigationButtons();
    }

    async handleOption4() {
        // Dark screen effect
        await this.delay(500);
        const darkScreen = document.createElement('div');
        darkScreen.className = 'dark-screen';
        document.body.appendChild(darkScreen);
        
        await this.delay(2000);
        darkScreen.remove();
        
        // Hidden file message
        await this.addSystemMessage('Accessing hidden file…');
        await this.delay(800);
        
        await this.addSystemMessage('Opening /heart/true_feelings.txt');
        await this.delay(1000);
        
        // The truth
        await this.addAIMessage('Haqiqiy javob juda oddiy…');
        await this.delay(800);
        
        const truthMsg = document.createElement('div');
        truthMsg.className = 'message';
        const icon = document.createElement('div');
        icon.className = 'message-icon';
        icon.textContent = '💝';
        const text = document.createElement('div');
        text.className = 'message-text hidden-file-text';
        text.textContent = 'U seni sevadi.';
        truthMsg.appendChild(icon);
        truthMsg.appendChild(text);
        this.chatMessages.appendChild(truthMsg);
        this.scrollToBottom();
        
        await this.delay(1500);
        
        await this.showNavigationButtons();
    }

    async showNavigationButtons() {
        await this.delay(1000);
        
        this.inputArea.style.display = 'block';
        const optionsContainer = document.getElementById('inputOptions');
        optionsContainer.innerHTML = '';
        
        const navOptions = [
            { text: '➡️ Keyingi savolga', value: 'next' },
            { text: '⬅️ Ortga qaytish', value: 'back' },
            { text: '💾 Tugallash', value: 'finish' }
        ];
        
        navOptions.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option.text;
            btn.onclick = () => this.handleNavigation(option.value);
            optionsContainer.appendChild(btn);
        });
    }

    async handleNavigation(action) {
        this.inputArea.style.display = 'none';
        
        const total = this.questions.length;
        const currentIndex = this.selectedIndex;

        if (action === 'next') {
            const nextIndex = currentIndex === total - 1 ? 0 : currentIndex + 1;
            
            await this.addUserMessage('➡️ Keyingi savolga');
            await this.delay(800);
            
            this.selectedIndex = nextIndex;
            this.showOptions();
        } else if (action === 'back') {
            const prevIndex = currentIndex === 0 ? total - 1 : currentIndex - 1;
            
            await this.addUserMessage('⬅️ Ortga qaytish');
            await this.delay(800);
            
            this.selectedIndex = prevIndex;
            this.showOptions();
        } else if (action === 'finish') {
            await this.addUserMessage('💾 Tugallash');
            await this.delay(800);
            await this.showFinalPrompt();
        }
    }

    async showFinalPrompt() {
        await this.delay(1000);
        
        // Hide navigation buttons
        this.inputArea.style.display = 'none';
        
        await this.addAIMessage('Men faqat kodman…');
        await this.delay(700);

        await this.addAIMessage('lekin bu javoblarning har biri haqiqiy yurakdan chiqqan.');
        await this.delay(1000);

        await this.addAIMessage('Endi savol berish navbati tugadi…');
        await this.delay(700);

        await this.addAIMessage('tanlov qilish navbati boshlandi.');
        await this.delay(800);

        await this.addAIMessage('Davomini birga yozamizmi yoki biroz vaqt kerakmi?');
        
        await this.delay(800);
        
        // Clear previous event listeners and setup buttons
        const yesBtn = document.getElementById('yesBtn');
        const noBtn = document.getElementById('noBtn');
        
        // Create new buttons to remove old listeners
        const newYesBtn = yesBtn.cloneNode(true);
        const newNoBtn = noBtn.cloneNode(true);

        // Update button text for final choice
        newYesBtn.textContent = '❤️ Davomini birga yozamiz';
        newNoBtn.textContent = '🤍 Biroz vaqt kerak';
        
        yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);
        noBtn.parentNode.replaceChild(newNoBtn, noBtn);
        
        // Add new listeners
        newYesBtn.onclick = (event) => {
            this.createHeartBurst(event.clientX, event.clientY, 14);
            this.handleYes();
        };
        newNoBtn.onclick = (event) => {
            this.createHeartBurst(event.clientX, event.clientY, 14);
            this.handleNo();
        };
        
        // Show action buttons
        this.actionButtons.style.display = 'flex';
    }

    async handleYes() {
        this.actionButtons.style.display = 'none';
        
        await this.addUserMessage('❤️ Davomini birga yozamiz');
        await this.delay(1000);
        
        await this.addAIMessage('Unda men o‘z vazifamni tugatdim…');
        await this.delay(800);
        
        await this.addAIMessage('endi haqiqiy Abduqodir bilan gaplashish navbati.');
        await this.delay(1000);
        
        this.telegramSection.style.display = 'block';
    }

    async handleNo() {
        this.actionButtons.style.display = 'none';
        
        await this.addUserMessage('🤍 Biroz vaqt kerak');
        await this.delay(1200);
        
        await this.addAIMessage('Yaxshi… men tushunaman.');
        await this.delay(800);
        
        await this.addAIMessage('Lekin bilganingda, u seni kutmoqda.');
        await this.delay(900);
        
        await this.addAIMessage('Uning yuragi ichida seni eslab qoladigan joy mavjud.');
        await this.delay(1000);
        
        await this.addAIMessage('Qachon tayyor bo‘lsang… u shu yerda bo‘ladi.');
        await this.delay(1200);
        
        this.telegramSection.style.display = 'block';
    }

    // Helper methods
    async addSystemMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'message system';
        msg.textContent = text;
        this.chatMessages.appendChild(msg);
        this.scrollToBottom();
    }

    async addAIMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'message';
        
        const icon = document.createElement('div');
        icon.className = 'message-icon';
        icon.textContent = '💻';
        
        const textEl = document.createElement('div');
        textEl.className = 'message-text';
        
        msg.appendChild(icon);
        msg.appendChild(textEl);
        
        this.chatMessages.appendChild(msg);
        
        // Typing effect
        await this.typeText(textEl, text);
        this.scrollToBottom();
    }

    async addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'message user';
        
        const icon = document.createElement('div');
        icon.className = 'message-icon';
        icon.textContent = '👤';
        
        const textEl = document.createElement('div');
        textEl.className = 'message-text';
        textEl.textContent = text;
        
        msg.appendChild(icon);
        msg.appendChild(textEl);
        
        this.chatMessages.appendChild(msg);
        this.scrollToBottom();
    }

    async typeText(element, text) {
        return new Promise(resolve => {
            let index = 0;
            const speed = 30; // milliseconds per character
            
            // Support simple HTML tags (like <span class="glow">)
            const flushTag = () => {
                let end = text.indexOf('>', index);
                if (end === -1) return index;
                const tag = text.slice(index, end + 1);
                element.innerHTML += tag;
                return end + 1;
            };

            const type = () => {
                if (index < text.length) {
                    if (text[index] === '<') {
                        index = flushTag();
                        setTimeout(type, 0);
                        return;
                    }

                    element.innerHTML += text[index];
                    index++;
                    setTimeout(type, speed);
                } else {
                    resolve();
                }
            };
            
            element.innerHTML = '';
            type();
        });
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    initParticles() {
        this.canvas = document.getElementById('bgCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.lastTime = 0;

        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        window.addEventListener('mousemove', (event) => this.handleMouseMove(event));

        this.animateParticles(0);
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    animateParticles(time) {
        const delta = time - this.lastTime;
        this.lastTime = time;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Spawn small drifting stars
        if (Math.random() < 0.08) {
            this.particles.push(this.createStar());
        }

        // Update and draw particles
        this.particles = this.particles.filter(p => {
            p.update(delta);
            p.draw(this.ctx);
            return !p.isDead;
        });

        requestAnimationFrame((t) => this.animateParticles(t));
    }

    createStar() {
        const x = Math.random() * this.canvas.width;
        const y = Math.random() * this.canvas.height;
        const size = 1 + Math.random() * 2;
        const speed = 0.02 + Math.random() * 0.04;
        const alpha = 0.3 + Math.random() * 0.7;

        return {
            x,
            y,
            size,
            alpha,
            speed,
            life: 1,
            update: function(delta) {
                this.y -= this.speed * delta;
                this.alpha -= 0.0002 * delta;
                if (this.y < -10 || this.alpha <= 0) {
                    this.isDead = true;
                }
            },
            draw: function(ctx) {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = 'rgba(255,255,255,1)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        };
    }

    createHeart(x, y) {
        const size = 8 + Math.random() * 6;
        const angle = (Math.random() - 0.5) * 0.8;
        const speed = 0.03 + Math.random() * 0.08;
        const hue = 330 + Math.random() * 20;

        return {
            x,
            y,
            size,
            hue,
            alpha: 1,
            vx: Math.cos(angle) * speed,
            vy: -Math.sin(angle) * speed - 0.02,
            life: 1,
            update: function(delta) {
                this.x += this.vx * delta;
                this.y += this.vy * delta;
                this.alpha -= 0.0006 * delta;
                this.life -= 0.0006 * delta;
                if (this.alpha <= 0 || this.life <= 0) {
                    this.isDead = true;
                }
            },
            draw: function(ctx) {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = `hsla(${this.hue}, 90%, 70%, 1)`;
                ctx.translate(this.x, this.y);
                ctx.beginPath();
                const topCurveHeight = this.size * 0.3;
                ctx.moveTo(0, topCurveHeight);
                ctx.bezierCurveTo(0, topCurveHeight - this.size / 2, -this.size, topCurveHeight - this.size / 2, -this.size, topCurveHeight);
                ctx.bezierCurveTo(-this.size, topCurveHeight + this.size / 2, 0, topCurveHeight + this.size, 0, topCurveHeight + this.size * 1.3);
                ctx.bezierCurveTo(0, topCurveHeight + this.size, this.size, topCurveHeight + this.size / 2, this.size, topCurveHeight);
                ctx.bezierCurveTo(this.size, topCurveHeight - this.size / 2, 0, topCurveHeight - this.size / 2, 0, topCurveHeight);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }
        };
    }

    createHeartBurst(x, y, amount = 6) {
        for (let i = 0; i < amount; i++) {
            this.particles.push(this.createHeart(x, y));
        }
    }

    handleMouseMove(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (Math.random() < 0.04) {
            this.particles.push(this.createHeart(x, y));
        }
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new HeartOS();
});