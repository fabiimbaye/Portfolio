/* =========================================================
   PORTFOLIO NDEYE FATOU MBAYE
   SCRIPT.JS
   ========================================================= */


/* =========================================================
   1. CONFIGURATION
   ========================================================= */

const CONFIG = {

    // Adresse utilisée par le formulaire de contact
    email: "fabiimbaye@gmail.com",

    // Textes affichés dans l'animation de la page d'accueil
    titres: [
        "Community Manager",
        "Infographiste",
        "Créatrice de contenus",
        "Créatrice multimédia"
    ],

    // Vitesse de l'animation
    vitesseEcriture: 90,
    vitesseSuppression: 45,

    // Temps d'attente après avoir écrit un titre
    tempsPause: 1800

};


/* =========================================================
   2. ATTENDRE QUE LA PAGE SOIT CHARGÉE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initialiserMenu();
    initialiserMachineAEcrire();
    initialiserAnimationsScroll();
    initialiserNavigationActive();
    initialiserFormulaire();
    initialiserAnnee();

});


/* =========================================================
   3. MENU MOBILE
   ========================================================= */

function initialiserMenu() {

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    // Vérification
    if (!hamburger || !navLinks) {
        return;
    }

    // Ouvrir / fermer le menu
    hamburger.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        hamburger.classList.toggle("active");

    });


    // Fermer le menu lorsqu'on clique sur un lien
    const liens = navLinks.querySelectorAll("a");

    liens.forEach((lien) => {

        lien.addEventListener("click", () => {

            navLinks.classList.remove("active");

            hamburger.classList.remove("active");

        });

    });


    // Fermer le menu avec la touche Échap
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            hamburger.classList.remove("active");

        }

    });

}


/* =========================================================
   4. MACHINE À ÉCRIRE
   ========================================================= */

function initialiserMachineAEcrire() {

    const element = document.getElementById("typed");

    // Si l'élément n'existe pas, on arrête
    if (!element) {
        return;
    }

    let indexTitre = 0;

    let indexLettre = 0;

    let suppression = false;


    function animation() {

        const titreActuel = CONFIG.titres[indexTitre];

        // -------------------------------------------------
        // ÉCRITURE
        // -------------------------------------------------

        if (!suppression) {

            element.textContent =
                titreActuel.substring(0, indexLettre + 1);

            indexLettre++;


            // Lorsque le mot est complètement écrit
            if (indexLettre >= titreActuel.length) {

                suppression = true;

                setTimeout(
                    animation,
                    CONFIG.tempsPause
                );

                return;

            }


            setTimeout(
                animation,
                CONFIG.vitesseEcriture
            );

        }

        // -------------------------------------------------
        // SUPPRESSION
        // -------------------------------------------------

        else {

            element.textContent =
                titreActuel.substring(0, indexLettre - 1);

            indexLettre--;


            // Lorsque tout est supprimé
            if (indexLettre <= 0) {

                suppression = false;

                indexTitre++;

                // Revenir au premier titre
                if (indexTitre >= CONFIG.titres.length) {

                    indexTitre = 0;

                }

            }


            setTimeout(
                animation,
                CONFIG.vitesseSuppression
            );

        }

    }


    // Lancer l'animation
    animation();

}


/* =========================================================
   5. ANIMATIONS AU SCROLL
   ========================================================= */

function initialiserAnimationsScroll() {

    const elements =
        document.querySelectorAll(".reveal");

    if (!elements.length) {
        return;
    }


    // Respect de l'accessibilité
    // Si l'utilisateur demande moins d'animations,
    // les éléments sont immédiatement visibles.

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (reducedMotion) {

        elements.forEach((element) => {

            element.classList.add("show");

        });

        return;

    }


    // Intersection Observer
    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    // On arrête d'observer après apparition
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        }
    );


    elements.forEach((element) => {

        observer.observe(element);

    });

}


/* =========================================================
   6. NAVIGATION ACTIVE
   ========================================================= */

function initialiserNavigationActive() {

    const sections =
        document.querySelectorAll("main section");

    const liens =
        document.querySelectorAll(".nav-links a");


    if (!sections.length || !liens.length) {
        return;
    }


    function mettreAJourNavigation() {

        let sectionActuelle = "";

        const positionScroll =
            window.scrollY + 180;


        sections.forEach((section) => {

            const debut = section.offsetTop;

            const fin =
                debut + section.offsetHeight;


            if (
                positionScroll >= debut &&
                positionScroll < fin
            ) {

                sectionActuelle =
                    section.getAttribute("id");

            }

        });


        liens.forEach((lien) => {

            lien.classList.remove("active");

            const cible =
                lien.getAttribute("href");


            if (
                sectionActuelle &&
                cible === "#" + sectionActuelle
            ) {

                lien.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        mettreAJourNavigation,
        { passive: true }
    );


    // Exécuter une première fois
    mettreAJourNavigation();

}


/* =========================================================
   7. HEADER AU SCROLL
   ========================================================= */

function initialiserHeader() {

    const header =
        document.querySelector(".header");


    if (!header) {
        return;
    }


    function gererHeader() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    window.addEventListener(
        "scroll",
        gererHeader,
        { passive: true }
    );


    gererHeader();

}


/* =========================================================
   8. FORMULAIRE DE CONTACT
   ========================================================= */

function initialiserFormulaire() {

    const formulaire =
        document.getElementById("contactForm");


    if (!formulaire) {
        return;
    }


    formulaire.addEventListener(
        "submit",
        (event) => {

            // Empêcher le rechargement de la page
            event.preventDefault();


            // Récupération des champs
            const nom =
                formulaire.elements["name"]?.value.trim() || "";

            const email =
                formulaire.elements["email"]?.value.trim() || "";

            const sujet =
                formulaire.elements["subject"]?.value.trim() || "";

            const message =
                formulaire.elements["message"]?.value.trim() || "";


            // Vérification simple
            if (!nom || !email || !sujet || !message) {

                alert(
                    "Veuillez remplir tous les champs."
                );

                return;

            }


            // Vérification de l'adresse email
            if (!validerEmail(email)) {

                alert(
                    "Veuillez entrer une adresse email valide."
                );

                return;

            }


            // Construction du contenu de l'email
            const contenu =

                "Bonjour Ndeye Fatou," +
                "\n\n" +

                "Vous avez reçu un nouveau message depuis votre portfolio." +
                "\n\n" +

                "Nom : " +
                nom +
                "\n" +

                "Email : " +
                email +
                "\n\n" +

                "Message :" +
                "\n" +

                message +
                "\n\n" +

                "--------------------------------" +
                "\n" +

                "Message envoyé depuis le portfolio de Ndeye Fatou Mbaye.";


            // Création du lien mailto
            const lienEmail =

                "mailto:" +
                CONFIG.email +

                "?subject=" +
                encodeURIComponent(sujet) +

                "&body=" +
                encodeURIComponent(contenu);


            // Ouvrir le logiciel de messagerie
            window.location.href = lienEmail;

        }
    );

}


/* =========================================================
   9. VALIDATION EMAIL
   ========================================================= */

function validerEmail(email) {

    const expression =

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expression.test(email);

}


/* =========================================================
   10. ANNÉE AUTOMATIQUE
   ========================================================= */

function initialiserAnnee() {

    const element =
        document.getElementById("year");


    if (!element) {
        return;
    }


    element.textContent =
        new Date().getFullYear();

}


/* =========================================================
   11. BOUTON RETOUR EN HAUT
   ========================================================= */

function initialiserRetourHaut() {

    const bouton =
        document.querySelector(
            'a[href="#hero"]'
        );


    if (!bouton) {
        return;
    }


    bouton.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================================
   12. INITIALISATION DU HEADER
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initialiserHeader();
        initialiserRetourHaut();

    }
);


/* =========================================================
   13. EFFET DE SURVOL DES PROJETS
   ========================================================= */

function initialiserEffetsProjets() {

    const projets =
        document.querySelectorAll(".project");


    projets.forEach((projet) => {

        projet.addEventListener(
            "mouseenter",
            () => {

                projet.classList.add("hovered");

            }
        );


        projet.addEventListener(
            "mouseleave",
            () => {

                projet.classList.remove("hovered");

            }
        );

    });

}


document.addEventListener(
    "DOMContentLoaded",
    initialiserEffetsProjets
);


/* =========================================================
   14. LIENS "DÉMO À AJOUTER"
   ========================================================= */

function initialiserDemo() {

    const demos =
        document.querySelectorAll(".demo");


    demos.forEach((demo) => {

        demo.addEventListener(
            "click",
            () => {

                alert(
                    "Le lien de démonstration de ce projet sera ajouté prochainement."
                );

            }
        );

    });

}


document.addEventListener(
    "DOMContentLoaded",
    initialiserDemo
);


/* =========================================================
   15. PROTECTION CONTRE LES ERREURS DE LIENS
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const liens =
            document.querySelectorAll("a[href^='#']");


        liens.forEach((lien) => {

            lien.addEventListener(
                "click",
                (event) => {

                    const id =
                        lien.getAttribute("href");


                    if (
                        id &&
                        id !== "#" &&
                        document.querySelector(id)
                    ) {

                        event.preventDefault();

                        const element =
                            document.querySelector(id);


                        const position =
                            element.getBoundingClientRect().top +
                            window.scrollY -
                            75;


                        window.scrollTo({

                            top: position,

                            behavior: "smooth"

                        });

                    }

                }
            );

        });

    }
);


/* =========================================================
   FIN DU SCRIPT
   ========================================================= */