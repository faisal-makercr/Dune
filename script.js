const videoSection = document.querySelector(".vid1");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if (entry.isIntersecting){
            videoSection.classList.add("show-text");
        }
        else{
            videoSection.classList.remove("show-text");
        }
    });
}, {
    root: document.querySelector(".container"),
    threshold: 0.3
});
observer.observe(videoSection);