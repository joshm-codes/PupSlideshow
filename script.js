window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});


const slide = document.getElementById("slide");
const images = ["pupImages/pup1.jpg", 
                "pupImages/pup2.jpg", 
                "pupImages/pup3.jpg",
                "pupImages/pup4.jpg",
                "pupImages/pup5.jpg",
                "pupImages/pup6.webp",
                "pupImages/pup7.webp"
            ];
let index = 0;

function showNext() {
  slide.style.opacity = 0;

  setTimeout(() => {
    index = (index + 1) % images.length;
    slide.src = images[index];
    slide.style.opacity = 1;
  }, 500);
}
function showPrevious(){
    slide.style.opacity = 0;

    setTimeout(()=>{
    index = (index - 1 + images.length) % images.length;
    slide.src = images[index];
    slide.style.opacity = 1;
}, 500);
}

document.getElementById("next").addEventListener("click", showNext);
document.getElementById("previous").addEventListener("click", showPrevious);
