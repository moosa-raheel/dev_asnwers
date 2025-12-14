if(location.pathname == "/"){
    gsap.to(".wrapper", {
        background : "#000",
        scrollTrigger : {
            scroller : "body",
            start : "top -20%",
            end : "top -100%",
            scrub : true,
        }
    })
}