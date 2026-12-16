const videoSection = document.querySelector(".vid1");
const headings = document.querySelectorAll(".headTitle, .coreIdeahead");
const scrollContainer = document.querySelector(".container");
const bgmlogo = document.querySelector(".bgm-logo");
const logoSection = document.querySelector(".img-container");
const headingObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting) {
            entry.target.classList.add("show-heading");
        }
        else{
            entry.target.classList.remove("show-heading");
        }
    });
}, {
    root:scrollContainer,
    threshold: 0.3
});
headings.forEach(heading =>{
    headingObserver.observe(heading);
});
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

const logoObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if (entry.isIntersecting){
            bgmlogo.classList.add("show-logo");
        }
        else{
        bgmlogo.classList.remove("show-logo");
        }
    });
}, {
    root:scrollContainer,
    threshold: 0.3
});
logoObserver.observe(logoSection);