let slides=document.querySelectorAll(".slide");
let index=0;

slides[index].style.display="block";

function show() {
    for(let i=0;i<slides.length;i++){
        slides[i].style.display="none";
    }
    slides[index].style.display="block";
}

function next(){
    index++;
    if(index==slides.length) {
        index=0;
    }
    show();
}

function prev(){
    index--;
    if(index<0) {
        index=slides.length-1;
    }
    show();
}