(function(){
var BP=900,t=document.querySelector(".navtoggle"),n=document.getElementById("navlinks");
function setOpen(o){if(!t||!n)return;n.classList.toggle("open",o);t.setAttribute("aria-expanded",o?"true":"false");t.setAttribute("aria-label",o?"Close menu":"Open menu");document.documentElement.style.overflow=o?"hidden":"";}
if(t){t.addEventListener("click",function(){setOpen(!n.classList.contains("open"));});}
document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});
window.addEventListener("resize",function(){if(window.innerWidth>BP)setOpen(false);});
var bs=document.querySelectorAll(".hasdrop>button");
for(var i=0;i<bs.length;i++){bs[i].addEventListener("click",function(){if(window.innerWidth>BP){var li=this.parentNode,o=li.classList.contains("open");for(var j=0;j<bs.length;j++){bs[j].parentNode.classList.remove("open");bs[j].setAttribute("aria-expanded","false");}if(!o){li.classList.add("open");this.setAttribute("aria-expanded","true");}}});}
document.addEventListener("click",function(e){if(!e.target.closest(".hasdrop")){for(var j=0;j<bs.length;j++){bs[j].parentNode.classList.remove("open");}}});
})();
