/* =========================
   LOADER
========================= */

window.addEventListener("load",()=>{

    const loader = document.querySelector(".loader");

    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },500);

    },1000);

});





/* =========================
   MENU MOBILE
========================= */


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}





document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});







/* =========================
   INSTAGRAM RENZO WEB STUDIO
========================= */


const instagramLink = "https://www.instagram.com/renzoweb.uy/";



document.querySelectorAll(".instagram-link").forEach(button=>{

    button.href = instagramLink;

});







/* =========================
   CURSOR PERSONALIZADO
========================= */


const cursor = document.querySelector(".cursor");


if(cursor){

document.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

}







/* =========================
   FAQ
========================= */


const faqBoxes = document.querySelectorAll(".faq-box");


faqBoxes.forEach(box=>{


    const question = box.querySelector(".faq-question");


    question.addEventListener("click",()=>{


        const answer = box.querySelector(".faq-answer");


        if(answer.style.maxHeight){

            answer.style.maxHeight=null;

        }else{

            answer.style.maxHeight = answer.scrollHeight + "px";

        }


    });


});







/* =========================
   BOTON SUBIR
========================= */


const scrollBtn = document.getElementById("scrollTop");


if(scrollBtn){


window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){

        scrollBtn.style.display="block";

    }else{

        scrollBtn.style.display="none";

    }


});



scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


}







/* =========================
   CONTADORES
========================= */


const counters = document.querySelectorAll(".counter");


counters.forEach(counter=>{


    let start = 0;

    const end = Number(counter.innerText);


    const update = ()=>{


        if(start < end){

            start++;

            counter.innerText=start;

            setTimeout(update,30);

        }


    };


    update();


});







/* =========================
   ANIMACIONES SCROLL
========================= */


const hiddenElements = document.querySelectorAll(

".service-card, .project-card, .tech-card, .stat-box, .gallery-item, .testimonial-card"

);



const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }


    });


});




hiddenElements.forEach(el=>{


    el.classList.add("hidden");

    observer.observe(el);


});







/* =========================
   HEADER SCROLL
========================= */


const header = document.querySelector(".header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.style.background="rgba(10,10,10,.8)";

    }else{

        header.style.background="transparent";

    }


});







/* =========================
   FORMULARIO
========================= */


const form = document.querySelector("form");


if(form){


form.addEventListener("submit",(e)=>{


    e.preventDefault();


    alert("Mensaje enviado correctamente 🚀");


    form.reset();


});


}