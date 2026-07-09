/* ===== Loading Screen ===== */

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hide');
    }, 2600);
});

/* ===== Lenis Smooth Scroll ===== */
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
});

function raf(time){
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* ===== Shared AI brain (used by both the big chat section and the popup) ===== */

const responses = [
    { keywords: ['skill', 'know', 'tech'], reply: "Abhishek knows Python, HTML, CSS, JavaScript, Git and OOPs concepts. He's currently a 6th semester CSE student focused on AI and Web Development." },
    { keywords: ['project'], reply: "He has built an AI Personal Assistant, a Personal Portfolio, a Decision Tree ML Classifier, and a Logistics Dashboard." },
    { keywords: ['contact', 'email', 'reach'], reply: "You can reach Abhishek through the contact form above, or via LinkedIn and GitHub linked in the hero section." },
    { keywords: ['about', 'who'], reply: "Abhishek is a disciplined, self-motivated CSE student who loves solving real-world problems and building impactful projects." },
    { keywords: ['internship', 'job', 'hire', 'work'], reply: "Abhishek is currently available for internships and open to freelance web development work." }
];

function getReply(text){
    const lower = text.toLowerCase();
    for(const item of responses){
        if(item.keywords.some(k => lower.includes(k))){
            return item.reply;
        }
    }
    return "That's a great question! Abhishek would love to tell you more directly — try the contact form above.";
}

/* ===== Big AI Chat Section (near bottom of page) ===== */

const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

function addMessage(text, sender){
    const div = document.createElement('div');
    div.className = 'msg ' + sender;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage(){
    const text = chatInput.value.trim();
    if(text === '') return;

    addMessage(text, 'user');
    chatInput.value = '';

    setTimeout(() => {
        addMessage(getReply(text), 'bot');
    }, 500);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', function(e){
    if(e.key === 'Enter') sendMessage();
});

/* ===== Floating AI Welcome Popup (bottom-right, with its own mini chat) ===== */

const aiWelcome = document.getElementById('aiWelcome');
const aiClose = document.getElementById('aiClose');
const aiPopupMessages = document.getElementById('aiPopupMessages');
const aiPopupInput = document.getElementById('aiPopupInput');
const aiPopupSend = document.getElementById('aiPopupSend');

const welcomeMessage = "Hi, I'm Abhi AI. Welcome to Abhishek Mishra's portfolio. Feel free to ask me anything about his skills, projects, experience, or internship availability.";

function addPopupMessage(text, sender){
    const div = document.createElement('div');
    div.className = 'msg ' + sender;
    div.textContent = text;
    aiPopupMessages.appendChild(div);
    aiPopupMessages.scrollTop = aiPopupMessages.scrollHeight;
}

function typeWriterPopup(text, speed, callback){
    const div = document.createElement('div');
    div.className = 'msg bot';
    aiPopupMessages.appendChild(div);
    let i = 0;
    function type(){
        if(i < text.length){
            div.textContent += text.charAt(i);
            i++;
            aiPopupMessages.scrollTop = aiPopupMessages.scrollHeight;
            setTimeout(type, speed);
        } else if(callback){
            callback();
        }
    }
    type();
}

function sendPopupMessage(){
    const text = aiPopupInput.value.trim();
    if(text === '') return;

    addPopupMessage(text, 'user');
    aiPopupInput.value = '';

    setTimeout(() => {
        addPopupMessage(getReply(text), 'bot');
    }, 500);
}

aiPopupSend.addEventListener('click', sendPopupMessage);
aiPopupInput.addEventListener('keypress', function(e){
    if(e.key === 'Enter') sendPopupMessage();
});

window.addEventListener('load', () => {
    setTimeout(() => {
        aiWelcome.classList.add('show');
        typeWriterPopup(welcomeMessage, 25);
    }, 1200);
});

aiClose.addEventListener('click', () => {
    aiWelcome.classList.remove('show');
});

/* ===== Scroll Reveal Animation ===== */

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));
/* ===== Hamburger Menu ===== */

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('#navLinks a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});
/* ===== Typing Roles Effect ===== */

const typingSpan = document.getElementById('typingSpan');
const roles = ["Web Developer", "AI Enthusiast", "Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole(){
    const currentRole = roles[roleIndex];

    if(!isDeleting){
        typingSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if(charIndex === currentRole.length){
            isDeleting = true;
            setTimeout(typeRole, 1500);
            return;
        }
    } else {
        typingSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if(charIndex === 0){
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeRole, isDeleting ? 50 : 100);
}

typeRole();