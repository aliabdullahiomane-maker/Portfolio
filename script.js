/* =========================================
   ALIYANZE PORTFOLIO
   JAVASCRIPT
========================================= */


/* =========================================
   PROJECT / SERVICE LINKS
========================================= */

const projectLinks = {

    youtube:
        "https://youtube.com/@obinnatvextra?si=NVItQQlNcdok99ex",

    obinna:
        "https://www.obinnatvstudios.com/",

    hopeCollege:
        "https://www.tiktok.com/@hopecollegeltd1?_r=1&_t=ZS-99PvRW7oXA5",

    tanaGardens:
        "https://www.tiktok.com/@tana.gardens.hotel?_r=1&_t=ZS-99PvUKt4sh3",

    paradiseHub:
        "https://www.tiktok.com/@paradise_hub2?_r=1&_t=ZS-99PvX1WBE2P"

};



/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle =
    document.getElementById("menuToggle");


const navigation =
    document.getElementById("navigation");



if (menuToggle && navigation) {

    menuToggle.addEventListener(
        "click",
        function() {

            navigation.classList.toggle("active");

            menuToggle.classList.toggle("active");


            const isOpen =
                navigation.classList.contains("active");


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );


    /*
        Close mobile menu after
        clicking a navigation link.
    */

    const navLinks =
        navigation.querySelectorAll("a");


    navLinks.forEach(function(link) {

        link.addEventListener(
            "click",
            function() {

                navigation.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });

}



/* =========================================
   CLICKABLE SERVICE CARDS
========================================= */

const clickableCards =
    document.querySelectorAll(
        ".clickable-card"
    );


clickableCards.forEach(function(card) {

    card.addEventListener(
        "click",
        function(event) {

            /*
                If the visitor clicks the
                actual link, allow the browser
                to handle it normally.
            */

            if (
                event.target.closest("a")
            ) {

                return;

            }


            const destination =
                card.getAttribute(
                    "data-link"
                );


            if (
                destination &&
                projectLinks[destination]
            ) {

                window.open(
                    projectLinks[destination],
                    "_blank",
                    "noopener,noreferrer"
                );

            }

        }
    );

});



/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements =
    document.querySelectorAll(
        ".service-card, " +
        ".project-card, " +
        ".about-point, " +
        ".skill-category, " +
        ".experience-item, " +
        ".stat"
    );



revealElements.forEach(function(element) {

    element.classList.add("reveal");

});



const revealObserver =
    new IntersectionObserver(

        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "active"
                        );


                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold: 0.12
        }

    );



revealElements.forEach(
    function(element) {

        revealObserver.observe(
            element
        );

    }
);



/* =========================================
   ANIMATED COUNTERS
========================================= */

const counters =
    document.querySelectorAll(
        ".counter"
    );


let countersStarted = false;



function startCounters() {

    if (countersStarted) {

        return;

    }


    countersStarted = true;


    counters.forEach(
        function(counter) {

            const target =
                Number(
                    counter.getAttribute(
                        "data-target"
                    )
                );


            let current = 0;


            const duration = 1200;

            const increment =
                target /
                (duration / 30);


            const updateCounter =
                setInterval(
                    function() {

                        current += increment;


                        if (
                            current >= target
                        ) {

                            counter.textContent =
                                target;

                            clearInterval(
                                updateCounter
                            );

                        } else {

                            counter.textContent =
                                Math.floor(
                                    current
                                );

                        }

                    },
                    30
                );

        }
    );

}



const statsSection =
    document.querySelector(
        ".stats-section"
    );



if (statsSection) {

    const statsObserver =
        new IntersectionObserver(

            function(entries) {

                entries.forEach(
                    function(entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            startCounters();

                            statsObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.3
            }

        );


    statsObserver.observe(
        statsSection
    );

}



/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navigationItems =
    document.querySelectorAll(
        ".navigation a"
    );



function updateActiveNavigation() {

    let currentSection = "";


    sections.forEach(
        function(section) {

            const sectionTop =
                section.offsetTop;


            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >=
                sectionTop - 150
            ) {

                currentSection =
                    section.getAttribute(
                        "id"
                    );

            }

        }
    );


    navigationItems.forEach(
        function(link) {

            link.classList.remove(
                "active"
            );


            const href =
                link.getAttribute(
                    "href"
                );


            if (
                href ===
                "#" + currentSection
            ) {

                link.classList.add(
                    "active"
                );

            }

        }
    );

}



window.addEventListener(
    "scroll",
    updateActiveNavigation
);


window.addEventListener(
    "load",
    updateActiveNavigation
);



/* =========================================
   SMOOTH INTERNAL NAVIGATION
========================================= */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach(
    function(link) {

        link.addEventListener(
            "click",
            function(event) {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({

                        behavior: "smooth",

                        block: "start"

                    });

                }

            }
        );

    }
);



/* =========================================
   BACK TO TOP
========================================= */

const backToTop =
    document.createElement(
        "button"
    );


backToTop.className =
    "back-to-top";


backToTop.innerHTML =
    "↑";


backToTop.setAttribute(
    "aria-label",
    "Back to top"
);


backToTop.setAttribute(
    "title",
    "Back to top"
);


document.body.appendChild(
    backToTop
);



window.addEventListener(
    "scroll",
    function() {

        if (
            window.scrollY > 500
        ) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }
);



backToTop.addEventListener(
    "click",
    function() {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);



/* =========================================
   EXTERNAL LINK SECURITY
========================================= */

const externalLinks =
    document.querySelectorAll(
        'a[target="_blank"]'
    );


externalLinks.forEach(
    function(link) {

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    }
);



/* =========================================
   KEYBOARD ACCESSIBILITY
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            if (navigation) {

                navigation.classList.remove(
                    "active"
                );

            }


            if (menuToggle) {

                menuToggle.classList.remove(
                    "active"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }

    }
);



/* =========================================
   PAGE LOADED
========================================= */

window.addEventListener(
    "load",
    function() {

        document.body.classList.add(
            "loaded"
        );


        console.log(
            "Aliyanze Portfolio loaded successfully."
        );

    }
);