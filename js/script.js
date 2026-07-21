// ============================================
// Real Mind AI — Complete Script
// ============================================

console.log("Real Mind AI Started 🚀");

// ===== FAQ Toggle =====
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
        const answer = item.querySelector(".faq-answer");
        answer.style.display = answer.style.display === "block" ? "none" : "block";
    });
});

// ===== Mouse Parallax (Hero Image) =====
const heroImage = document.querySelector(".hero-image");
document.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 35;
    const y = (window.innerHeight / 2 - e.clientY) / 35;
    if (heroImage) heroImage.style.transform = `translate(${x}px, ${y}px)`;
});

// ===== Cursor Glow =====
const cursor = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", (e) => {
    if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    }
});

// ===== Scroll Progress =====
const progressBar = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
    const scroll = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (scroll / height) * 100 + "%";
});

// ===== Counter Animation =====
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.dataset.target;
            let count = 0;
            const update = () => {
                const increment = Math.ceil(target / 60);
                if (count < target) {
                    count += increment;
                    if (count > target) count = target;
                    counter.innerText = count;
                    requestAnimationFrame(update);
                } else {
                    counter.innerText = target + (target === 500 ? "+" : target === 2 ? " Mins" : target === 24 ? "/7" : "%");
                }
            };
            update();
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });
counters.forEach(counter => counterObserver.observe(counter));

// ===== Ripple Effect =====
const buttons = document.querySelectorAll(".btn-primary,.btn-secondary");
buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        const ripple = document.createElement("span");
        ripple.classList.add("ripple");
        const size = Math.max(button.clientWidth, button.clientHeight);
        ripple.style.width = size + "px";
        ripple.style.height = size + "px";
        ripple.style.left = e.offsetX - size / 2 + "px";
        ripple.style.top = e.offsetY - size / 2 + "px";
        button.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ===== AOS Init =====
AOS.init({ duration: 1000, once: true, offset: 120, easing: "ease-in-out" });

// ===== Back to Top =====
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop?.classList.add("show");
    } else {
        backToTop?.classList.remove("show");
    }
});
backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Typed.js =====
try {
    new Typed("#typing", {
        strings: ["AI Assistant", "AI Chatbot", "Business Automation", "Future with AI"],
        typeSpeed: 70, backSpeed: 40, backDelay: 1500, loop: true, showCursor: true, cursorChar: "|"
    });
} catch (e) { console.log("Typed init:", e); }

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
    });
});

// ===== Active Nav Link =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (scrollY >= sectionTop) current = section.getAttribute("id");
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) link.classList.add("active");
    });
});

// ===== Loader =====
window.addEventListener("load", () => {
    document.getElementById("loader")?.classList.add("hide");
});

// ===== Vanilla Tilt =====
try {
    VanillaTilt.init(
        document.querySelectorAll(".feature-card,.stat-card,.step-card,.testimonial-card,.preview-card"),
        { max: 10, speed: 400, glare: true, "max-glare": 0.2 }
    );
} catch (e) { console.log("Tilt init:", e); }

// ===== Theme Toggle =====
const toggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") == "light") {
    document.body.classList.add("light");
    if (toggle) toggle.innerHTML = "☀️";
}
if (toggle) {
    toggle.onclick = () => {
        document.body.classList.toggle("light");
        if (document.body.classList.contains("light")) {
            localStorage.setItem("theme", "light");
            toggle.innerHTML = "☀️";
        } else {
            localStorage.setItem("theme", "dark");
            toggle.innerHTML = "🌙";
        }
    };
}

// ==========================================
// AI CHAT — Backend Proxy
// ==========================================
const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("userInput");
const messages = document.getElementById("chatMessages");

async function askAI(question) {
    const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question })
    });
    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${response.status}`);
    }
    const data = await response.json();
    return data.reply || "Sorry, could not get response.";
}

if (sendBtn && input && messages) {
    sendBtn.onclick = async () => {
        const text = input.value.trim();
        if (text === "") return;

        messages.innerHTML += `<div class="message user">${text}</div>`;
        input.value = "";

        const loadingId = "loading-" + Date.now();
        messages.innerHTML += `<div class="message ai" id="${loadingId}">⏳ Thinking...</div>`;
        messages.scrollTop = messages.scrollHeight;

        try {
            const reply = await askAI(text);
            document.getElementById(loadingId)?.remove();
            messages.innerHTML += `<div class="message ai">${reply}</div>`;
        } catch (error) {
            const el = document.getElementById(loadingId);
            if (el) el.innerHTML = `❌ Error: ${error.message}. Please try again.`;
        }
        messages.scrollTop = messages.scrollHeight;
    };

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendBtn.click();
    });
}

// ==========================================
// CONSULTATION FORM — Full Upgrade
// ==========================================
const consultationForm = document.querySelector(".consultation-form");
const generateBtn = document.getElementById("generateBtn");
const errorBox = document.getElementById("formError");

function calculateProject(type, pages, companySize) {
    const configs = {
        "Landing Page": { base: 15000, complexity: "Easy", score: 90 },
        "Portfolio": { base: 25000, complexity: "Easy", score: 92 },
        "Business Website": { base: 45000, complexity: "Medium", score: 95 },
        "E-Commerce": { base: 80000, complexity: "Hard", score: 97 },
        "AI SaaS": { base: 150000, complexity: "Expert", score: 99 }
    };
    const cfg = configs[type] || configs["Business Website"];
    let baseCost = cfg.base;
    const pageCost = Number(pages) * 2000;

    if (companySize === "Enterprise") baseCost += 30000;
    else if (companySize === "Agency") baseCost += 15000;
    else if (companySize === "Small Business") baseCost += 7000;

    return { baseCost, pageCost, total: baseCost + pageCost, complexity: cfg.complexity, score: cfg.score };
}

async function generateAIProposal(formData) {
    const response = await fetch(`${BACKEND_URL}/api/proposal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    });
    if (!response.ok) throw new Error("AI Proposal generation failed");
    const data = await response.json();
    return data.recommendation;
}

function renderProposal(analysis, recommendation, formData) {
    const { fullName, business, websiteType, budget, timeline, pages, companySize, description } = formData;

    document.getElementById("proposalBudget").innerText = budget;
    document.getElementById("proposalTimeline").innerText = timeline;
    document.getElementById("proposalType").innerText = websiteType;
    document.getElementById("proposalPages").innerText = pages;
    document.getElementById("complexity").innerText = analysis.complexity;
    document.getElementById("aiScore").innerText = analysis.score + "%";
    document.getElementById("developmentTime").innerText = timeline;
    document.getElementById("projectStatus").innerText = "Proposal Ready ✅";
    document.getElementById("baseCost").innerText = "₹" + analysis.baseCost.toLocaleString();
    document.getElementById("featureCost").innerText = "₹" + analysis.pageCost.toLocaleString();
    document.getElementById("totalCost").innerText = "₹" + analysis.total.toLocaleString();

    document.getElementById("proposalRecommendation").innerHTML =
        recommendation.replace(/\n/g, '<br>');

    // Hide waiting, show result
    document.getElementById("waitingState").style.display = "none";
    document.querySelector(".proposal-grid").style.display = "grid";
    document.querySelector(".proposal-text").style.display = "block";
    document.querySelector(".proposal-analysis").style.display = "block";
    document.querySelector(".budget-breakdown").style.display = "block";

    proposalResult.scrollIntoView({ behavior: "smooth" });
}

if (consultationForm && generateBtn) {
    consultationForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        errorBox.style.display = "none";

        if (!consultationForm.checkValidity()) {
            errorBox.style.display = "block";
            errorBox.innerHTML = "⚠️ कृपया सभी जरूरी फील्ड भरें।";
            return;
        }

        generateBtn.disabled = true;
        const originalText = generateBtn.innerHTML;

        const formData = {
            fullName: document.getElementById("fullName").value,
            email: document.getElementById("email").value,
            business: document.getElementById("business").value,
            websiteType: document.getElementById("websiteType").value,
            budget: document.getElementById("budget").value,
            timeline: document.getElementById("timeline").value,
            pages: document.getElementById("pages").value,
            companySize: document.getElementById("companySize").value,
            description: document.getElementById("description").value
        };

        try {
            // Phase 1
            generateBtn.innerHTML = "🤖 प्रोजेक्ट समझ रहे हैं...";
            await new Promise(r => setTimeout(r, 600));

            // Phase 2 — Local calculation
            generateBtn.innerHTML = "📊 बजट कैलकुलेट कर रहे हैं...";
            const analysis = calculateProject(formData.websiteType, formData.pages, formData.companySize);

            // Phase 3 — AI Recommendation
            generateBtn.innerHTML = "🧠 AI से सलाह ले रहे हैं...";
            let recommendation;
            try {
                recommendation = await generateAIProposal(formData);
            } catch (aiErr) {
                // Fallback if backend is down
                recommendation = `Hello ${formData.fullName},

Based on your ${formData.business} project, Real Mind AI recommends a professional ${formData.websiteType} with modern UI, responsive design, SEO optimization, fast performance and scalable architecture.

Estimated Budget: ${formData.budget}
Estimated Timeline: ${formData.timeline}
Company Size: ${formData.companySize}
Project Pages: ${formData.pages}

Project Description:
${formData.description}

Note: AI recommendation unavailable — showing estimated proposal.`;
            }

            // Phase 4 — Render
            generateBtn.innerHTML = "📄 प्रपोज़ल तैयार कर रहे हैं...";
            await new Promise(r => setTimeout(r, 400));

            renderProposal(analysis, recommendation, formData);

            // Save to history
            saveProposal({
                name: formData.fullName,
                website: formData.websiteType,
                budget: formData.budget,
                timeline: formData.timeline,
                pages: formData.pages
            });

            generateBtn.innerHTML = "✅ प्रपोज़ल तैयार!";
        } catch (err) {
            errorBox.style.display = "block";
            errorBox.innerHTML = `❌ ${err.message}`;
        } finally {
            setTimeout(() => {
                generateBtn.disabled = false;
                generateBtn.innerHTML = originalText;
            }, 2000);
        }
    });
}

// ==========================================
// PDF DOWNLOAD
// ==========================================
function downloadProposalPDF() {
    const element = document.getElementById("proposalResult");
    if (!element) return;

    // Temporarily ensure all sections are visible for capture
    element.style.padding = "20px";
    element.style.background = "#0B1020";

    html2canvas(element, {
        scale: 2,
        backgroundColor: "#0B1020",
        useCORS: true
    }).then(canvas => {
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 190;
        const imgHeight = canvas.height * imgWidth / canvas.width;
        let heightLeft = imgHeight;
        let position = 10;

        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        pdf.save("RealMindAI_Proposal.pdf");
    }).catch(err => {
        alert("PDF generation failed: " + err.message);
    });
}

// Add download button dynamically
const proposalResult = document.getElementById("proposalResult");
if (proposalResult) {
    const downloadBtn = document.createElement("button");
    downloadBtn.className = "btn-primary";
    downloadBtn.innerHTML = "📥 PDF डाउनलोड करें";
    downloadBtn.style.marginTop = "20px";
    downloadBtn.style.width = "100%";
    downloadBtn.onclick = downloadProposalPDF;
    proposalResult.appendChild(downloadBtn);
}

// ==========================================
// PROPOSAL HISTORY (Local Storage)
// ==========================================
function saveProposal(data) {
    let proposals = JSON.parse(localStorage.getItem("realmind_proposals")) || [];
    proposals.unshift({ ...data, id: Date.now() });
    localStorage.setItem("realmind_proposals", JSON.stringify(proposals));
    loadProposals();
}

function deleteProposal(index) {
    let proposals = JSON.parse(localStorage.getItem("realmind_proposals")) || [];
    proposals.splice(index, 1);
    localStorage.setItem("realmind_proposals", JSON.stringify(proposals));
    loadProposals();
}

function loadProposals() {
    const container = document.getElementById("historyContainer");
    if (!container) return;

    const proposals = JSON.parse(localStorage.getItem("realmind_proposals")) || [];
    container.innerHTML = "";

    if (proposals.length === 0) {
        container.innerHTML = "<p style='text-align:center;color:#AEB7D0;'>अभी तक कोई प्रपोज़ल नहीं बनाया गया।</p>";
        return;
    }

    proposals.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "history-card";
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p><strong>वेबसाइट:</strong> ${item.website}</p>
            <p><strong>बजट:</strong> ${item.budget}</p>
            <p><strong>टाइमलाइन:</strong> ${item.timeline}</p>
            <p><strong>पेज:</strong> ${item.pages}</p>
            <button class="btn-primary delete-btn" style="background:#ff4d4f;margin-top:10px;" onclick="deleteProposal(${index})">
                
            </button>
        `;
        container.appendChild(card);
    });
}

// Load history on page load
window.addEventListener("load", () => {
    loadProposals();
});

// ===== Intersection Observer for animations =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
}, { threshold: 0.2 });

document.querySelectorAll(
    ".hero-content,.dashboard-card,.stat-card,.step-card,.feature-card,.dashboard-left,.dashboard-right,.testimonial-card,.faq-item,.cta-box"
).forEach(el => observer.observe(el));


document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("waitingState").style.display = "block";
    document.querySelector(".proposal-grid").style.display = "none";
    document.querySelector(".proposal-text").style.display = "none";
    document.querySelector(".proposal-analysis").style.display = "none";
    document.querySelector(".budget-breakdown").style.display = "none";
});