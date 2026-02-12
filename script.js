let slideIndex = 1;

function show(){
document.getElementById("slide").src =
"images/scene" + slideIndex + ".png";
}

function next(){
slideIndex++;
if(slideIndex > 5){ slideIndex = 1; }
show();
}

function prev(){
slideIndex--;
if(slideIndex < 1){ slideIndex = 5; }
show();
}
