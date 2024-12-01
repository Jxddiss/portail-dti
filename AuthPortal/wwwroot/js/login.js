const stripHolder = document.querySelector(".stripHolder")

gsap.from(stripHolder.children, {
    height: "0rem",
    stagger: 0.06,
    ease:"back"
})