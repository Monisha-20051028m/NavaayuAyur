// mobile nav toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', ()=> mobileNav.classList.toggle('hidden'));
  }
});

// facility modal data
const facilityDetails = {
  "Ayurveda Consultation": {
    desc: "Personalized assessment & tailored Ayurvedic plan.",
    img: "images/hero2.jpg"
  },
  "Panchakarma Procedures": { desc: "Classical detox therapies for deep cleansing.", img: "images/panchakarma.jpg" },
  "Abhyanga": { desc: "Full body warm oil massage for deep relaxation.", img: "images/abhyanga.jpg" },
  "Kati Basti": { desc: "Lower back oil retention treatment for pain relief.", img: "images/hero1.jpg" },
  "Shirodhara": { desc: "Gentle warm oil pour to calm the nervous system.", img: "images/hero1.jpg" },
  "Diabetes & Hypertension": { desc: "Holistic lifestyle & Ayurvedic management.", img: "images/herbs.jpg" }
};

function openModal(title) {
  const data = facilityDetails[title] || {desc: 'Details coming soon.', img: ''};
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalDesc').innerText = data.desc;
  const img = document.getElementById('modalImg');
  if (data.img) { img.src = data.img; img.classList.remove('hidden'); } else { img.classList.add('hidden'); }
  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}
