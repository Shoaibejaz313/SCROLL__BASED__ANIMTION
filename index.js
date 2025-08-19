gsap.registerPlugin(ScrollTrigger);



// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

let frames = {
    currentIndex: 0,
    maxIndex: 382
}
const canvas = document.getElementById("mycanvas");
const ctx = canvas.getContext("2d");
let imageloded = 0;
const images = [];
function Preloader() {
    for (let i = 1; i <= frames.maxIndex; i++) {
      let imageURL = `./allimages/frame_${i.toString().padStart(4,"0")}.jpg`;
        let img = new Image()
        img.src = imageURL;
        img.onload = () => {
            imageloded++;
            if (imageloded === frames.maxIndex) {
                loadImages(frames.currentIndex);
                startAnimation();
            }
        }
        images.push(img)
    }
}


function loadImages(index){
    if(index>=0 && index<=frames.maxIndex){
        const img = images[index]
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const scaleX = canvas.width /  img.width;
        const scaleY = canvas.height / img.height;
        const scale = Math.max(scaleX,scaleY)

        const newWidth = img.width*scale;
        const newHeight = img.height*scale;

        const offsetX = (canvas.width - newWidth)/2;
        const offsetY = (canvas.height - newHeight)/2;

        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuailty = "high"
        ctx.drawImage(img,offsetX,offsetY,newWidth,newHeight);

        frames.currentIndex = index;
    }
}

function startAnimation(){
    let tl = gsap.timeline({
        scrollTrigger:{
            trigger:".parent",
            start:"top top",
            scrub:2,
        }
    })

    tl.to(frames,{
        currentIndex:frames.maxIndex,
        onUpdate:function(){
            loadImages(Math.floor(frames.currentIndex))
        }
    })
}

Preloader()