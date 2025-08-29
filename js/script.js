let time = 5000,
currrentImageIndex = 0,
images = document.querySelectorAll('.header #img')

max = images.length;

function nextImage(){

    images[currrentImageIndex]
    .classList.remove("selected")


    currrentImageIndex++

    if(currrentImageIndex >= max)
        currrentImageIndex = 0
    

    images[currrentImageIndex]
    .classList.add("selected")
}

function start(){
    setInterval(() => {
        // troca de imagem
        nextImage()
    }, time)
}

window.addEventListener("load", start)






var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname){
    for(tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}








var sidemenu = document.getElementById("sidemenu");
       

function openmenu(){
    sidemenu.style.right = "0"


}
function closemenu(){
    sidemenu.style.right = "-200px"
}

