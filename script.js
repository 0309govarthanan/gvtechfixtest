// REMOVE NO-JS FALLBACK
document.body.classList.remove("no-js");

// MOBILE MENU
function toggleMenu(){
  document.getElementById("menu").classList.toggle("active");
}

// SAFE ANIMATION OBSERVER
const observer = new IntersectionObserver((entries, obs)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      obs.unobserve(entry.target);
    }
  });
},{threshold:0.15});

// OBSERVE ALL ANIMATED ELEMENTS
document.querySelectorAll(".animate").forEach(el=>{
  observer.observe(el);

  // If already visible on load
  if(el.getBoundingClientRect().top < window.innerHeight){
    el.classList.add("show");
  }
});
