// Navbar toggle
const menuBtn=document.getElementById('menuBtn');
const navMenu=document.getElementById('navMenu');
menuBtn.addEventListener('click',()=>navMenu.classList.toggle('open'));

// Active link on scroll
const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('.nav-link');
function setActiveLink(){
  let current='';
  sections.forEach(sec=>{
    const rect=sec.getBoundingClientRect();
    if(rect.top<=120 && rect.bottom>=120) current='#'+sec.id;
  });
  navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===current));
}
document.addEventListener('scroll',setActiveLink,{passive:true});
setActiveLink();

// Footer year
document.getElementById('year').textContent=new Date().getFullYear();

// Contact form (demo)
const form=document.getElementById('contactForm');
const msg=document.getElementById('formMsg');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form).entries());
  msg.textContent="Sending...";
  setTimeout(()=>{
    msg.textContent=`Thanks ${data.name}, I'll contact you at ${data.email}`;
    form.reset();
  },1000);
});
