function toggleNav(){document.getElementById("navLinks").classList.toggle("open")}
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity="1";e.target.style.transform="translateY(0)"}}),{threshold:0.1});
document.querySelectorAll(".course-card,.feature-card,.blog-card").forEach(el=>{el.style.opacity="0";el.style.transform="translateY(20px)";el.style.transition="opacity .5s ease,transform .5s ease";obs.observe(el)});
