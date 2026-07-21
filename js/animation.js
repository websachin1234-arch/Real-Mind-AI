const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

const hiddenElements = document.querySelectorAll(
".hero-content,.dashboard-card,.stat-card,.step-card,.feature-card,.dashboard-left,.dashboard-right,.testimonial-card,.faq-item,.cta-box"
);

hiddenElements.forEach((el)=>{
    observer.observe(el);
});