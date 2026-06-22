
const themeButton = document.getElementById("themeToggle");

const currentTheme = localStorage.getItem("theme");

if(currentTheme === "dark"){

    document.body.classList.add("dark");

    if(themeButton){
        themeButton.innerHTML="☀";
    }

}else{

    if(themeButton){
        themeButton.innerHTML="🌙";
    }

}

if(themeButton){

themeButton.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeButton.innerHTML="☀";

    }else{

        localStorage.setItem("theme","light");

        themeButton.innerHTML="🌙";

    }

});

}

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        header.classList.add("scroll");

    }else{

        header.classList.remove("scroll");

    }

});

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

    if(entry.isIntersecting){

        entry.target.classList.add("show");

    }

});

},{
    threshold:.15
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

const topButton=document.createElement("div");

topButton.className="topButton";

topButton.innerHTML="↑";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.classList.add("active");

}else{

topButton.classList.remove("active");

}

});

topButton.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",(e)=>{

const target=document.querySelector(link.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

const cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.setProperty("--x",`${x}px`);

card.style.setProperty("--y",`${y}px`);

});

});

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.classList.add("hide");

setTimeout(()=>{

loader.remove();

},600);

}

});

console.log("Royals Flowers carregada com sucesso.");

const formulario = document.querySelector("form");

const popup = document.getElementById("mensagemSucesso");

const fechar = document.getElementById("fecharPopup");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    popup.classList.add("active");

    formulario.reset();

});

fechar.addEventListener("click", function(){

    popup.classList.remove("active");

});

popup.addEventListener("click", function(e){

    if(e.target === popup){

        popup.classList.remove("active");

    }

});
