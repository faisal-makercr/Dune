const videoSection = document.querySelector(".vid1");
const scrollContainer = document.querySelector(".container");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if (entry.isIntersecting){
            videoSection.classList.add("show-text");
            observer.unobserve(videoSection);
        }
    });
}, {
    root: scrollContainer,
    threshold: 0.3
});
observer.observe(videoSection);