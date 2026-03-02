// --- Helpers ---
const YEAR_EL = document.getElementById('year');
if (YEAR_EL) YEAR_EL.textContent = new Date().getFullYear();

const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('active');
}
});
},{ threshold:0.5 });

sections.forEach(section=>{
observer.observe(section);
});