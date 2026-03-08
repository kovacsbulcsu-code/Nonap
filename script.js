const heart = document.getElementById("heart");
const poem = document.getElementById("poem");

const text = `Anya, Luca, Andi, Gréta, Mama,
Felsorolni is sokáig tartana...
Megcsináltam ezt a weboldalt,
remélem ez tetszeni fog majd.
Így, hogy már ilyet is tudok,
Én így kívánok nektek boldog nőnapot!`;

let index = 0;

heart.addEventListener("click", openHeart);

function openHeart(){

    heart.classList.add("open");

    poem.classList.add("show");

    typeWriter();

}

function typeWriter(){

    if(index < text.length){

        poem.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 50);

    }

}