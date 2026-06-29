const buttons = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content");

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => {
            btn.classList.remove("flight-red");
        });
        contents.forEach(content => {
            content.style.display = "none";
        });
        button.classList.add("flight-red");
        contents[index].style.display = "block";
        
    });
});

const show = document.querySelector(".Experience")
const exit = document.querySelector(".exit")

show.addEventListener("click", ()=>{
    document.querySelector(".dropdown").style.display = "block"
})

exit.addEventListener("click", ()=>{
    document.querySelector(".dropdown").style.display = "none"
})

const image = document.getElementById("image");
const video = document.getElementById("video");

image.addEventListener("click", function(){

    image.style.display = "none";
    video.style.display = "block";
});