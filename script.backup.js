/* =========================================================
   MUSE â€” DIGITAL EXHIBITION
   Final Interactive Experience
========================================================= */

/* Wait until the page markup exists before querying elements or
    attaching interaction handlers. This also supports scripts loaded
    from the document head. */
function initMuse() {

/* =========================================================
   01 â€” DOM
========================================================= */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const categoryButtons =
    document.querySelectorAll(".category-list button");

const storyCards =
    document.querySelectorAll(".story-card");

const bookmarks =
    document.querySelectorAll(".bookmark");

const newsletterForm =
    document.querySelector(".newsletter-form");

const emailInput =
    document.querySelector("#email");

const formMessage =
    document.querySelector(".form-message");

const collectionButtons =
    document.querySelectorAll(".card-link");

const navigationLinks =
    document.querySelectorAll(
        ".main-nav a, .site-footer nav a"
    );

const collectionCards =
    document.querySelectorAll(".collection-card");

const header =
    document.querySelector(".site-header");


/* =========================================================
   02 â€” MUSE DATA
========================================================= */

const museCollections = [

    {
        title: "Light & Shadow",
        category: "Photography",
        number: "01",

        description:
            "A visual study of contrast, atmosphere and fleeting moments.",

        details:
            "Light changes how we remember a place. This collection explores quiet contrasts, disappearing shadows and the small moments that become photographs in our minds.",

        exhibits: [
            "Observation",
            "Atmosphere",
            "Memory"
        ]
    },

    {
        title: "Forms of Memory",
        category: "Contemporary Art",
        number: "02",

        description:
            "Traces of places, people and stories we carry with us.",

        details:
            "Memory is rarely complete. This collection explores fragments, objects and visual traces that remain long after the original moment has passed.",

        exhibits: [
            "Fragments",
            "Objects",
            "Remembrance"
        ]
    },

    {
        title: "Places Between",
        category: "Visual Culture",
        number: "03",

        description:
            "Exploring the spaces between where we are and where we belong.",

        details:
            "Some places are neither destinations nor homes. They exist somewhere between departure and arrival, belonging and discovery.",

        exhibits: [
            "Departure",
            "Belonging",
            "Discovery"
        ]
    }

];


const museStories = [

    {
        title:
            "Why We Keep Objects That No Longer Serve Us",

        category: "culture",
        label: "CULTURE",
        date: "08.24.26",
        number: "01",

        description:
            "We keep things long after their practical purpose disappears. A ticket from a forgotten journey, a book with a handwritten name, a chair that belongs to another chapter of life.",

        body: [
            "There is a strange tenderness in the things we refuse to throw away. Their value is rarely practical. Instead, they hold evidence that something happened â€” that we were somewhere, knew someone, wanted something, or once imagined a different future.",

            "The objects around us slowly become a private archive. We may forget the exact day attached to an old photograph, but touching it can bring back the atmosphere of an entire season.",

            "Perhaps that is why letting go can feel surprisingly difficult. We are not always keeping the object. Sometimes, we are keeping the version of ourselves that existed when it mattered."
        ]
    },

    {
        title:
            "The Beauty of Things Made Slowly",

        category: "design",
        label: "DESIGN",
        date: "08.19.26",
        number: "02",

        description:
            "Why patience, craft and intentional design continue to matter in a world built for speed.",

        body: [
            "In a world obsessed with speed, making something slowly can feel almost rebellious. A carefully shaped object carries traces of the person who made it â€” the decisions, imperfections and hours that cannot be automated.",

            "Slow design asks us to notice what usually disappears beneath convenience. Texture. Material. Process. Patience.",

            "The result is not simply a beautiful object. It is an invitation to pay attention."
        ]
    },

    {
        title:
            "Finding Meaning in Unfamiliar Places",

        category: "travel",
        label: "TRAVEL",
        date: "08.12.26",
        number: "03",

        description:
            "A visual journey through unfamiliar places and the perspectives they create.",

        body: [
            "Unfamiliar places interrupt the stories we tell ourselves about the world. They make ordinary routines feel new and force us to look again.",

            "Travel is often described as movement between destinations, but its deeper value is perspective. A different street, language or rhythm can reveal parts of ourselves that remain invisible at home.",

            "Sometimes the most meaningful journey is simply learning to see differently."
        ]
    }

];


/* =========================================================
   03 â€” MOBILE NAVIGATION
========================================================= */

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", event => {

        event.stopPropagation();

        const isOpen =
            mainNav.classList.toggle("nav-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );
    });


    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("nav-open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        });

    });


    document.addEventListener("click", event => {

        if (
            mainNav.classList.contains("nav-open") &&
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            mainNav.classList.remove("nav-open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

    });

}


/* =========================================================
   04 â€” ESCAPE SUPPORT
========================================================= */

document.addEventListener("keydown", event => {

    if (event.key !== "Escape") return;

    if (
        mainNav &&
        mainNav.classList.contains("nav-open")
    ) {

        mainNav.classList.remove("nav-open");

        if (menuToggle) {

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }
    }

    closeMuseOverlay();

});


/* =========================================================
   05 â€” CATEGORY / PERSPECTIVE SYSTEM
========================================================= */

let activeCategory = null;


categoryButtons.forEach(button => {

    button.setAttribute(
        "aria-pressed",
        "false"
    );


    button.addEventListener("click", () => {

        const category =
            button.dataset.category;


        /* Same category = reset */

        if (activeCategory === category) {

            resetCategory();

            return;
        }


        activeCategory = category;


        categoryButtons.forEach(item => {

            item.setAttribute(
                "aria-pressed",
                String(item === button)
            );

        });


        updateDiscoveries(category);


        /* Move user to discoveries */

        const storiesSection =
            document.querySelector("#stories");

        if (storiesSection) {

            setTimeout(() => {

                storiesSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 120);

        }

    });

});


function updateDiscoveries(category) {

    /* -------------------------
       STORIES
    ------------------------- */

    storyCards.forEach(card => {

        const matches =
            card.dataset.category === category;

        card.hidden = !matches;

    });


    /* -------------------------
       COLLECTIONS
    ------------------------- */

    collectionCards.forEach((card, index) => {

        const collection =
            museCollections[index];

        if (!collection) return;


        const collectionCategory =
            collection.category.toLowerCase();

        let matches = false;


        if (category === "art") {

            matches =
                collectionCategory.includes(
                    "contemporary"
                );
        }


        if (category === "design") {

            matches =
                collectionCategory.includes(
                    "visual"
                );
        }


        if (category === "culture") {

            matches =
                collectionCategory.includes(
                    "photography"
                ) ||
                collectionCategory.includes(
                    "contemporary"
                );
        }


        if (category === "travel") {

            matches =
                collection.title ===
                "Places Between";
        }


        card.hidden = !matches;

        card.classList.toggle(
            "muse-selected",
            matches
        );

    });


    const names = {

        art: "Art",
        design: "Design",
        culture: "Culture",
        travel: "Travel"

    };


    showDiscoveryToast(
        `${names[category]} perspective selected`
    );

}


function resetCategory() {

    activeCategory = null;


    categoryButtons.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            "false"
        );

    });


    storyCards.forEach(card => {

        card.hidden = false;

    });


    collectionCards.forEach(card => {

        card.hidden = false;

        card.classList.remove(
            "muse-selected"
        );

    });


    showDiscoveryToast(
        "All perspectives restored"
    );

}


/* =========================================================
   06 â€” COLLECTION EXPERIENCE
========================================================= */

collectionButtons.forEach((button, index) => {

    button.addEventListener("click", event => {

        event.preventDefault();

        const collection =
            museCollections[index];

        if (!collection) return;

        openCollection(collection);

    });

});


function openCollection(collection) {

    const overlay =
        createMuseOverlay();


    overlay.innerHTML = `

        <div
            class="muse-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="muse-panel-title"
        >

            <button
                class="muse-close"
                type="button"
                aria-label="Close collection"
            >
                Ã—
            </button>


            <p class="muse-panel-number">
                COLLECTION ${collection.number}
            </p>


            <p class="muse-panel-category">
                ${collection.category}
            </p>


            <h2 id="muse-panel-title">
                ${collection.title}
            </h2>


            <div class="muse-panel-line"></div>


            <p class="muse-panel-description">
                ${collection.description}
            </p>


            <p class="muse-panel-details">
                ${collection.details}
            </p>


            <div class="muse-panel-exhibits">

                ${collection.exhibits
                    .map(
                        (item, index) =>
                            `<span>
                                0${index + 1} Â· ${item}
                            </span>`
                    )
                    .join("")}

            </div>


            <button
                class="muse-story-action collection-explore"
                type="button"
            >
                Explore this collection
                â†—
            </button>

        </div>
    `;


    showOverlay(overlay);


    const closeButton =
        overlay.querySelector(".muse-close");


    closeButton.focus();


    closeButton.addEventListener(
        "click",
        closeMuseOverlay
    );


    overlay.addEventListener("click", event => {

        if (event.target === overlay) {

            closeMuseOverlay();

        }

    });


    const exploreButton =
        overlay.querySelector(
            ".collection-explore"
        );


    if (exploreButton) {

        exploreButton.addEventListener(
            "click",
            () => {

                closeMuseOverlay();

                setTimeout(() => {

                    showDiscoveryToast(
                        `Exploring ${collection.title}`
                    );

                }, 300);

            }
        );

    }

}


/* =========================================================
   07 â€” STORY EXPERIENCE
========================================================= */

storyCards.forEach((card, index) => {

    const title =
        card.querySelector("h3");

    if (!title) return;


    title.style.cursor = "pointer";


    title.addEventListener("click", () => {

        const story =
            museStories[index];

        if (!story) return;

        openStory(story);

    });

});


function openStory(story) {

    const overlay =
        createMuseOverlay();


    const paragraphs =
        story.body
            .map(
                paragraph =>
                    `<p>${paragraph}</p>`
            )
            .join("");


    overlay.innerHTML = `

        <div
            class="muse-panel muse-story-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="muse-story-title"
        >

            <button
                class="muse-close"
                type="button"
                aria-label="Close story"
            >
                Ã—
            </button>


            <p class="muse-panel-number">
                JOURNAL ${story.number}
            </p>


            <p class="muse-panel-category">
                ${story.date} Â· ${story.label}
            </p>


            <h2 id="muse-story-title">
                ${story.title}
            </h2>


            <div class="muse-panel-line"></div>


            <p class="muse-panel-description">
                ${story.description}
            </p>


            <div class="muse-story-body">
                ${paragraphs}
            </div>


            <button
                class="muse-story-action"
                type="button"
                data-story-id="story-${story.number}"
            >
                Save this story â™¡
            </button>

        </div>
    `;


    showOverlay(overlay);


    const closeButton =
        overlay.querySelector(".muse-close");


    closeButton.focus();


    closeButton.addEventListener(
        "click",
        closeMuseOverlay
    );


    overlay.addEventListener("click", event => {

        if (event.target === overlay) {

            closeMuseOverlay();

        }

    });


    const saveButton =
        overlay.querySelector(
            ".muse-story-action"
        );


    const storyId =
        `story-${story.number}`;


    if (getSavedStories().includes(storyId)) {

        updateStoryAction(
            saveButton,
            true
        );

    }


    saveButton.addEventListener(
        "click",
        () => {

            const saved =
                getSavedStories();


            if (saved.includes(storyId)) {

                removeStory(storyId);

                updateStoryAction(
                    saveButton,
                    false
                );

            } else {

                saveStory(storyId);

                updateStoryAction(
                    saveButton,
                    true
                );

            }


            updateAllBookmarks();

            updateMyMuseCount();

        }
    );

}


function updateStoryAction(button, saved) {

    if (!button) return;


    button.textContent =
        saved
            ? "Saved to My MUSE â™¥"
            : "Save this story â™¡";


    button.classList.toggle(
        "is-saved",
        saved
    );

}


/* =========================================================
   08 â€” MY MUSE STORAGE
========================================================= */

const STORAGE_KEY =
    "museSavedStories";


function getSavedStories() {

    try {

        return JSON.parse(
            localStorage.getItem(
                STORAGE_KEY
            )
        ) || [];

    } catch {

        return [];

    }

}


function saveStory(id) {

    const saved =
        getSavedStories();


    if (!saved.includes(id)) {

        saved.push(id);

    }


    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(saved)
    );

}


function removeStory(id) {

    const saved =
        getSavedStories();


    const updated =
        saved.filter(
            item => item !== id
        );


    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
    );

}


/* =========================================================
   09 â€” BOOKMARKS
========================================================= */

bookmarks.forEach((button, index) => {

    const storyId =
        `story-${index + 1}`;


    updateBookmark(
        button,
        getSavedStories().includes(
            storyId
        )
    );


    button.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            const currentlySaved =
                getSavedStories().includes(
                    storyId
                );


            if (currentlySaved) {

                removeStory(storyId);

            } else {

                saveStory(storyId);

            }


            updateAllBookmarks();

            updateMyMuseCount();

        }
    );

});


function updateAllBookmarks() {

    bookmarks.forEach(
        (button, index) => {

            const storyId =
                `story-${index + 1}`;


            updateBookmark(
                button,
                getSavedStories().includes(
                    storyId
                )
            );

        }
    );

}


function updateBookmark(
    button,
    saved
) {

    button.classList.toggle(
        "saved",
        saved
    );


    button.textContent =
        saved ? "â™¥" : "â™¡";


    button.setAttribute(
        "aria-pressed",
        String(saved)
    );


    button.setAttribute(
        "aria-label",
        saved
            ? "Remove story from My MUSE"
            : "Save story to My MUSE"
    );

}


/* =========================================================
   10 â€” MY MUSE BUTTON
========================================================= */

const myMuseButton =
    document.createElement("button");


myMuseButton.type =
    "button";


myMuseButton.className =
    "my-muse-trigger";


myMuseButton.innerHTML =
    `My MUSE <span class="my-muse-count">0</span>`;


myMuseButton.setAttribute(
    "aria-label",
    "Open My MUSE saved stories"
);


if (header) {

    header.appendChild(
        myMuseButton
    );

}


myMuseButton.addEventListener(
    "click",
    openMyMuse
);


function openMyMuse() {

    const saved =
        getSavedStories();


    const overlay =
        createMuseOverlay();


    let content = "";


    if (saved.length === 0) {

        content = `

            <p class="muse-empty">
                Your MUSE is waiting.
            </p>

            <p class="muse-panel-details">
                Explore the exhibition and save
                the stories that stay with you.
            </p>

        `;

    } else {

        const savedStories =
            museStories.filter(
                (_, index) =>
                    saved.includes(
                        `story-${index + 1}`
                    )
            );


        content = `

            <div class="muse-saved-list">

                ${savedStories
                    .map(
                        story => `

                            <article
                                class="muse-saved-item"
                                data-story-id="story-${story.number}"
                            >

                                <span>
                                    ${story.number}
                                </span>

                                <div>

                                    <small>
                                        ${story.date}
                                        Â·
                                        ${story.label}
                                    </small>

                                    <h3>
                                        ${story.title}
                                    </h3>

                                </div>

                            </article>

                        `
                    )
                    .join("")}

            </div>

        `;

    }


    overlay.innerHTML = `

        <div
            class="muse-panel muse-my-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="my-muse-title"
        >

            <button
                class="muse-close"
                type="button"
                aria-label="Close My MUSE"
            >
                Ã—
            </button>


            <p class="muse-panel-number">
                PERSONAL COLLECTION
            </p>


            <h2 id="my-muse-title">
                My <em>MUSE.</em>
            </h2>


            <div class="muse-panel-line"></div>


            ${content}

        </div>

    `;


    showOverlay(overlay);


    const close =
        overlay.querySelector(
            ".muse-close"
        );


    close.focus();


    close.addEventListener(
        "click",
        closeMuseOverlay
    );


    overlay.addEventListener(
        "click",
        event => {

            if (event.target === overlay) {

                closeMuseOverlay();

            }

        }
    );


    /* Saved story opens again */

    overlay
        .querySelectorAll(
            ".muse-saved-item"
        )
        .forEach(item => {

            item.style.cursor =
                "pointer";


            item.addEventListener(
                "click",
                () => {

                    const id =
                        item.dataset.storyId;


                    const index =
                        Number(
                            id.replace(
                                "story-",
                                ""
                            )
                        ) - 1;


                    const story =
                        museStories[index];


                    if (!story) return;


                    closeMuseOverlay();


                    setTimeout(() => {

                        openStory(story);

                    }, 260);

                }
            );

        });

}


function updateMyMuseCount() {

    const count =
        getSavedStories().length;


    const countElement =
        document.querySelector(
            ".my-muse-count"
        );


    if (countElement) {

        countElement.textContent =
            count;

    }

}


/* =========================================================
   11 â€” NEWSLETTER / BACKEND
========================================================= */

if (
    newsletterForm &&
    emailInput &&
    formMessage
) {

    newsletterForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const email =
                emailInput.value.trim();


            if (!isValidEmail(email)) {

                formMessage.textContent =
                    "Please enter a valid email address.";

                emailInput.focus();

                return;

            }


            formMessage.textContent =
                "Joining the MUSE list...";


            const button =
                newsletterForm.querySelector(
                    "button"
                );


            if (button) {

                button.disabled = true;

            }


            try {

                const response =
                    await fetch(
                        "/api/subscribe",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify({
                                    email: email
                                })
                        }
                    );


                const result =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        result.message ||
                        "Something went wrong."
                    );

                }


                formMessage.textContent =
                    result.message ||
                    "You're on the MUSE list. Welcome.";


                newsletterForm.reset();

                emailInput.disabled =
                    true;


                if (button) {

                    button.textContent =
                        "Subscribed";

                }


            } catch (error) {

                console.error(
                    "MUSE newsletter error:",
                    error
                );


                formMessage.textContent =
                    "We couldn't subscribe you right now. Please try again.";


                if (button) {

                    button.disabled =
                        false;

                }

            }

        }
    );

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================================
   12 â€” SMOOTH NAVIGATION
========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const id =
                    link.getAttribute(
                        "href"
                    );


                if (!id) return;


                if (id === "#") {

                    event.preventDefault();

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                    return;

                }


                const target =
                    document.querySelector(
                        id
                    );


                if (!target) return;


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


/* =========================================================
   13 â€” TOAST
========================================================= */

function showDiscoveryToast(message) {

    let toast =
        document.querySelector(
            ".muse-toast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.className =
            "muse-toast";

        document.body.appendChild(
            toast
        );

    }


    toast.textContent =
        message;


    toast.classList.add(
        "muse-toast-visible"
    );


    clearTimeout(
        toast._timeout
    );


    toast._timeout =
        setTimeout(() => {

            toast.classList.remove(
                "muse-toast-visible"
            );

        }, 1800);

}


/* =========================================================
   14 â€” OVERLAY SYSTEM
========================================================= */

function createMuseOverlay() {

    closeMuseOverlay();


    const overlay =
        document.createElement(
            "div"
        );


    overlay.className =
        "muse-overlay";


    document.body.appendChild(
        overlay
    );


    return overlay;

}


function showOverlay(overlay) {

    requestAnimationFrame(() => {

        overlay.classList.add(
            "muse-overlay-visible"
        );

    });

}


function closeMuseOverlay() {

    const overlay =
        document.querySelector(
            ".muse-overlay"
        );


    if (!overlay) return;


    overlay.classList.remove(
        "muse-overlay-visible"
    );


    setTimeout(() => {

        if (overlay.parentNode) {

            overlay.remove();

        }

    }, 250);

}


/* =========================================================
   15 â€” DYNAMIC POLISH
========================================================= */

const dynamicStyle =
    document.createElement(
        "style"
    );


dynamicStyle.textContent = `

    .muse-overlay {

        position: fixed;
        inset: 0;
        z-index: 9999;

        display: flex;
        align-items: center;
        justify-content: center;

        padding: 24px;

        background:
            rgba(0, 0, 0, 0.48);

        opacity: 0;
        visibility: hidden;

        transition:
            opacity 0.25s ease,
            visibility 0.25s ease;

    }


    .muse-overlay-visible {

        opacity: 1;
        visibility: visible;

    }


    .muse-panel {

        position: relative;

        width:
            min(760px, 100%);

        max-height:
            88vh;

        overflow-y: auto;

        padding:
            clamp(32px, 6vw, 64px);

        background:
            var(--paper, #f4f0e8);

        color:
            var(--ink, #171717);

        transform:
            translateY(20px);

        transition:
            transform 0.3s ease;

    }


    .muse-overlay-visible
    .muse-panel {

        transform:
            translateY(0);

    }


    .muse-close {

        position: absolute;

        top: 18px;
        right: 20px;

        width: 40px;
        height: 40px;

        border: 0;

        background:
            transparent;

        color:
            inherit;

        font-size:
            28px;

        line-height:
            1;

        cursor:
            pointer;

    }


    .muse-panel-number,
    .muse-panel-category {

        margin:
            0 0 10px;

        font-size:
            0.72rem;

        letter-spacing:
            0.14em;

        text-transform:
            uppercase;

    }


    .muse-panel h2 {

        max-width:
            620px;

        margin:
            24px 0;

        font-size:
            clamp(2.3rem, 6vw, 4.5rem);

        line-height:
            0.98;

        font-weight:
            500;

        letter-spacing:
            -0.045em;

    }


    .muse-panel-line {

        width:
            100%;

        height:
            1px;

        margin:
            28px 0;

        background:
            currentColor;

        opacity:
            0.18;

    }


    .muse-panel-description {

        max-width:
            600px;

        font-size:
            1.12rem;

        line-height:
            1.6;

    }


    .muse-panel-details {

        max-width:
            600px;

        font-size:
            0.95rem;

        line-height:
            1.75;

        opacity:
            0.7;

    }


    .muse-story-body {

        max-width:
            600px;

        margin-top:
            30px;

    }


    .muse-story-body p {

        margin:
            0 0 22px;

        font-size:
            1rem;

        line-height:
            1.8;

    }


    .muse-panel-exhibits {

        display:
            grid;

        gap:
            10px;

        margin-top:
            32px;

        padding-top:
            24px;

        border-top:
            1px solid currentColor;

        opacity:
            0.7;

        font-size:
            0.75rem;

        letter-spacing:
            0.1em;

        text-transform:
            uppercase;

    }


    .muse-story-action {

        margin-top:
            28px;

        padding:
            13px 20px;

        border:
            1px solid currentColor;

        background:
            transparent;

        color:
            inherit;

        font:
            inherit;

        cursor:
            pointer;

        transition:
            opacity 0.2s ease,
            transform 0.2s ease;

    }


    .muse-story-action:hover {

        transform:
            translateY(-1px);

    }


    .muse-story-action.is-saved {

        opacity:
            0.65;

    }


    .my-muse-trigger {

        margin-left:
            20px;

        padding:
            8px 12px;

        border:
            1px solid currentColor;

        background:
            transparent;

        color:
            inherit;

        font:
            inherit;

        font-size:
            0.72rem;

        letter-spacing:
            0.08em;

        text-transform:
            uppercase;

        cursor:
            pointer;

    }


    .my-muse-count {

        margin-left:
            5px;

        opacity:
            0.65;

    }


    .muse-saved-list {

        display:
            grid;

    }


    .muse-saved-item {

        display:
            grid;

        grid-template-columns:
            42px 1fr;

        gap:
            16px;

        padding:
            20px 0;

        border-bottom:
            1px solid currentColor;

        border-bottom-color:
            color-mix(
                in srgb,
                currentColor 15%,
                transparent
            );

    }


    .muse-saved-item span {

        opacity:
            0.45;

        font-size:
            0.75rem;

    }


    .muse-saved-item small {

        opacity:
            0.55;

        letter-spacing:
            0.08em;

        text-transform:
            uppercase;

    }


    .muse-saved-item h3 {

        margin:
            7px 0 0;

        font-size:
            1.15rem;

        font-weight:
            500;

    }


    .muse-empty {

        font-size:
            1.35rem;

    }


    .muse-selected {

        outline:
            1px solid currentColor;

        outline-offset:
            6px;

    }


    .muse-toast {

        position:
            fixed;

        left:
            50%;

        bottom:
            28px;

        z-index:
            10000;

        padding:
            11px 17px;

        background:
            var(--ink, #171717);

        color:
            var(--paper, #f4f0e8);

        font-size:
            0.75rem;

        letter-spacing:
            0.06em;

        transform:
            translate(-50%, 15px);

        opacity:
            0;

        pointer-events:
            none;

        transition:
            opacity 0.25s ease,
            transform 0.25s ease;

    }


    .muse-toast-visible {

        opacity:
            1;

        transform:
            translate(-50%, 0);

    }


    [hidden] {

        display:
            none !important;

    }


    @media (max-width: 767px) {

        .my-muse-trigger {

            margin-left:
                8px;

            font-size:
                0.65rem;

        }


        .muse-overlay {

            padding:
                14px;

        }


        .muse-panel {

            max-height:
                92vh;

            padding:
                42px 24px 34px;

        }


        .muse-panel h2 {

            font-size:
                2.5rem;

        }


        .muse-story-body p {

            font-size:
                0.95rem;

            line-height:
                1.7;

        }

    }

`;


document.head.appendChild(
    dynamicStyle
);


/* =========================================================
   16 â€” INITIAL STATE
========================================================= */

updateMyMuseCount();

updateAllBookmarks();


console.log(
    "MUSE â€” Personal discovery experience initialized."
);

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initMuse,
        { once: true }
    );

} else {

    initMuse();

}
// =========================================================
// MUSE â€” MY MUSE SAVED COUNT
// =========================================================

const myMuseLink = document.querySelector(".site-header a[href*='My MUSE']");
const savedBookmarks = document.querySelectorAll(".bookmark");

function updateMuseCount() {
    let count = 0;

    savedBookmarks.forEach((button, index) => {
        if (localStorage.getItem(`muse-story-${index}`) === "true") {
            count++;
        }
    });

    if (myMuseLink) {
        myMuseLink.textContent = `My MUSE ${count}`;
    }
}

updateMuseCount();

savedBookmarks.forEach((button) => {
    button.addEventListener("click", updateMuseCount);
});
// =========================================================
// MUSE REAL USER AUTHENTICATION
// =========================================================

// =========================================================
// MUSE — REAL USER AUTHENTICATION
// =========================================================

const MUSE_API = "http://localhost:3001";

let authOverlay;
let authForm;
let authTitle;
let authSubtitle;
let authSubmit;
let authMessage;
let authNameField;
let authName;
let authEmail;
let authPassword;
let authAccountButton;
let authClose;
let authSwitch;

let isRegisterMode = false;

function initMuseAuth() {

    authOverlay = document.getElementById("authOverlay");
    authForm = document.getElementById("authForm");
    authTitle = document.getElementById("authTitle");
    authSubtitle = document.getElementById("authSubtitle");
    authSubmit = document.getElementById("authSubmit");
    authMessage = document.getElementById("authMessage");
    authNameField = document.querySelector(".auth-name-field");
    authName = document.getElementById("authName");
    authEmail = document.getElementById("authEmail");
    authPassword = document.getElementById("authPassword");
    authAccountButton = document.getElementById("museAccountButton");
    authClose = document.getElementById("authClose");
    authSwitch = document.getElementById("authSwitch");

    if (!authOverlay || !authForm || !authSwitch) {
        console.error("MUSE AUTH: initialization failed.");
        return;
    }

    authOverlay.hidden = true;

    function openAuth(mode = "login") {

        isRegisterMode = mode === "register";

        authOverlay.hidden = false;
        authOverlay.setAttribute("aria-hidden", "false");

        authMessage.textContent = "";
        authForm.reset();

        if (isRegisterMode) {

            authTitle.textContent = "Join MUSE.";

            authSubtitle.textContent =
                "Create your personal space for stories worth keeping.";

            authNameField.hidden = false;
            authName.required = true;

            authSubmit.textContent = "Create account";

            authSwitch.textContent =
                "Already a member? Sign in";

            authPassword.autocomplete = "new-password";

        } else {

            authTitle.textContent = "Enter MUSE.";

            authSubtitle.textContent =
                "Sign in to keep your personal collection.";

            authNameField.hidden = true;
            authName.required = false;

            authSubmit.textContent = "Sign in";

            authSwitch.textContent =
                "New to MUSE? Create an account";

            authPassword.autocomplete = "current-password";
        }

        document.body.style.overflow = "hidden";

        setTimeout(() => authEmail.focus(), 50);
    }

    function closeAuth() {

        authOverlay.hidden = true;
        authOverlay.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    authAccountButton?.addEventListener("click", () => {

        const token = localStorage.getItem("muse_token");

        if (token) {

            localStorage.removeItem("muse_token");
            localStorage.removeItem("muse_user");

            authAccountButton.textContent = "Sign in";

            if (typeof showDiscoveryToast === "function") {
                showDiscoveryToast("Signed out of MUSE.");
            }

            return;
        }

        openAuth("login");
    });

    authClose?.addEventListener("click", closeAuth);

    authOverlay.addEventListener("click", event => {

        if (event.target === authOverlay) {
            closeAuth();
        }

    });

    authSwitch.addEventListener("click", () => {

        openAuth(
            isRegisterMode
                ? "login"
                : "register"
        );

    });

    authForm.addEventListener("submit", async event => {

        event.preventDefault();

        authMessage.textContent =
            isRegisterMode
                ? "Creating your MUSE account..."
                : "Signing you in...";

        authSubmit.disabled = true;

        try {

            const endpoint =
                isRegisterMode
                    ? "/api/auth/register"
                    : "/api/auth/login";

            const body =
                isRegisterMode
                    ? {
                        name: authName.value.trim(),
                        email: authEmail.value.trim(),
                        password: authPassword.value
                    }
                    : {
                        email: authEmail.value.trim(),
                        password: authPassword.value
                    };

            const response = await fetch(
                `${MUSE_API}${endpoint}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    "Authentication failed."
                );
            }

            localStorage.setItem(
                "muse_token",
                result.token
            );

            localStorage.setItem(
                "muse_user",
                JSON.stringify(result.user)
            );

            authMessage.textContent =
                result.message || "Success.";

            if (authAccountButton) {
                authAccountButton.innerHTML = `<span class="muse-avatar">M</span>`;
            }

            setTimeout(() => {

                closeAuth();

                if (typeof showDiscoveryToast === "function") {
                    showDiscoveryToast(
                        isRegisterMode
                            ? "Welcome to MUSE."
                            : "Welcome back."
                    );
                }

            }, 600);

        } catch (error) {

            console.error(
                "MUSE authentication error:",
                error
            );

            authMessage.textContent =
                error.message ||
                "Unable to connect to MUSE.";

        } finally {

            authSubmit.disabled = false;
        }

    });

    console.log("MUSE AUTH INITIALIZED");
}

document.addEventListener(
    "DOMContentLoaded",
    initMuseAuth,
    { once: true }
);





/* =========================================================
   MUSE — FINAL AUTH CONTROLLER
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const overlay = document.getElementById("authOverlay");
    const form = document.getElementById("authForm");
    const account = document.getElementById("museAccountButton");
    const close = document.getElementById("authClose");
    const switchButton = document.getElementById("authSwitch")
        || document.getElementById("auth-switch");

    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const submit = document.getElementById("authSubmit");
    const message = document.getElementById("authMessage");
    const nameField = document.querySelector(".auth-name-field");
    const nameInput = document.getElementById("authName");
    const emailInput = document.getElementById("authEmail");
    const passwordInput = document.getElementById("authPassword");

    const menu = document.getElementById("accountMenu");
    const menuName = document.getElementById("accountMenuName");
    const menuEmail = document.getElementById("accountMenuEmail");
    const menuAuth = document.getElementById("accountMenuAuth");

    if (!overlay || !form || !account) {
        console.error("MUSE FINAL AUTH: required elements missing.");
        return;
    }

    let registerMode = false;

    overlay.hidden = true;

    function getUser() {
        try {
            return JSON.parse(
                localStorage.getItem("muse_user") || "null"
            );
        } catch {
            return null;
        }
    }

    function updateAccount() {

        const token =
            localStorage.getItem("muse_token");

        const user = getUser();

        account.innerHTML = `<span class="muse-avatar">M</span>`;

        if (menu) {
            menu.hidden = true;
        }

        if (token && user) {

            if (menuName) {
                menuName.textContent =
                    user.name || "MUSE Member";
            }

            if (menuEmail) {
                menuEmail.textContent =
                    user.email || "";
            }

            if (menuAuth) {
                menuAuth.textContent = "Sign out";
            }

        } else {

            if (menuName) {
                menuName.textContent = "Guest";
            }

            if (menuEmail) {
                menuEmail.textContent = "";
            }

            if (menuAuth) {
                menuAuth.textContent = "Sign in";
            }
        }
    }

    function openLogin() {

        registerMode = false;

        overlay.hidden = false;

        title.textContent = "Enter MUSE.";

        subtitle.textContent =
            "Sign in to keep your personal collection.";

        nameField.hidden = true;
        nameInput.required = false;

        submit.textContent = "Sign in";

        switchButton.textContent =
            "New to MUSE? Create an account";

        message.textContent = "";

        form.reset();

        document.body.style.overflow = "hidden";

        setTimeout(function () {
            emailInput.focus();
        }, 50);
    }

    function openRegister() {

        registerMode = true;

        overlay.hidden = false;

        title.textContent = "Join MUSE.";

        subtitle.textContent =
            "Create your personal space for stories worth keeping.";

        nameField.hidden = false;
        nameInput.required = true;

        submit.textContent = "Create account";

        switchButton.textContent =
            "Already a member? Sign in";

        message.textContent = "";

        form.reset();

        document.body.style.overflow = "hidden";

        setTimeout(function () {
            nameInput.focus();
        }, 50);
    }

    function closeAuth() {

        overlay.hidden = true;

        document.body.style.overflow = "";
    }

    account.addEventListener("click", function () {

        if (!menu) {
            openLogin();
            return;
        }

        const token =
            localStorage.getItem("muse_token");

        if (!token) {
            openLogin();
            return;
        }

        menu.hidden = !menu.hidden;
        updateAccount();
        menu.hidden = false;
    });

    close?.addEventListener("click", closeAuth);

    overlay.addEventListener("click", function (event) {

        if (event.target === overlay) {
            closeAuth();
        }
    });

    switchButton?.addEventListener("click", function () {

        if (registerMode) {
            openLogin();
        } else {
            openRegister();
        }
    });

    menuAuth?.addEventListener("click", function () {

        const token =
            localStorage.getItem("muse_token");

        if (token) {

            localStorage.removeItem("muse_token");
            localStorage.removeItem("muse_user");

            updateAccount();

            if (menu) {
                menu.hidden = true;
            }

            return;
        }

        if (menu) {
            menu.hidden = true;
        }

        openLogin();
    });

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        message.textContent =
            registerMode
                ? "Creating your MUSE account..."
                : "Signing you in...";

        submit.disabled = true;

        try {

            const endpoint =
                registerMode
                    ? "/api/auth/register"
                    : "/api/auth/login";

            const body =
                registerMode
                    ? {
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        password: passwordInput.value
                    }
                    : {
                        email: emailInput.value.trim(),
                        password: passwordInput.value
                    };

            const response = await fetch(
                "http://localhost:3001" + endpoint,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    "Authentication failed."
                );
            }

            localStorage.setItem(
                "muse_token",
                result.token
            );

            localStorage.setItem(
                "muse_user",
                JSON.stringify(result.user)
            );

            message.textContent =
                result.message || "Success.";

            updateAccount();

            setTimeout(function () {
                closeAuth();
            }, 500);

        } catch (error) {

            console.error(
                "MUSE FINAL AUTH ERROR:",
                error
            );

            message.textContent =
                error.message ||
                "Unable to connect to MUSE.";

        } finally {

            submit.disabled = false;
        }
    });

    updateAccount();

    console.log("MUSE FINAL AUTH READY");
});



// =========================================================
// MUSE — FINAL ACCOUNT CONTROLLER
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    const accountButton =
        document.getElementById("museAccountButton");

    if (!accountButton) return;

    // Wrap existing Account button
    const wrapper =
        document.createElement("div");

    wrapper.className =
        "muse-account-wrap";

    accountButton.parentNode.insertBefore(
        wrapper,
        accountButton
    );

    wrapper.appendChild(accountButton);

    // Account menu
    const menu =
        document.createElement("div");

    menu.className =
        "muse-account-menu";

    menu.innerHTML = `
        <p class="muse-account-label">MUSE MEMBER</p>
        <p class="muse-account-name">Welcome.</p>
        <p class="muse-account-email"></p>

        <button
            type="button"
            class="muse-account-action muse-signin-action">
            Sign in
        </button>

        <button
            type="button"
            class="muse-account-action muse-register-action">
            Create account
        </button>

        <button
            type="button"
            class="muse-account-action muse-signout-action"
            hidden>
            Sign out
        </button>
    `;

    wrapper.appendChild(menu);

    const nameEl =
        menu.querySelector(".muse-account-name");

    const emailEl =
        menu.querySelector(".muse-account-email");

    const signIn =
        menu.querySelector(".muse-signin-action");

    const register =
        menu.querySelector(".muse-register-action");

    const signOut =
        menu.querySelector(".muse-signout-action");


    function getUser() {

        try {
            return JSON.parse(
                localStorage.getItem("muse_user")
            );
        } catch {
            return null;
        }

    }


    function refreshAccountUI() {

        const token =
            localStorage.getItem("muse_token");

        const user =
            getUser();

        if (token && user) {

            const name =
                user.name ||
                "MUSE Member";

            const email =
                user.email ||
                "";

            const initials =
                name
                    .split(/\s+/)
                    .filter(Boolean)
                    .map(word => word[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

            accountButton.textContent =
                initials || "M";

            accountButton.classList.add(
                "muse-account-avatar"
            );

            accountButton.setAttribute(
                "aria-label",
                `Account — ${name}`
            );

            nameEl.textContent =
                name;

            emailEl.textContent =
                email;

            signIn.hidden = true;
            register.hidden = true;
            signOut.hidden = false;

        } else {

            accountButton.textContent =
                "Account";

            accountButton.classList.remove(
                "muse-account-avatar"
            );

            accountButton.setAttribute(
                "aria-label",
                "MUSE Account"
            );

            nameEl.textContent =
                "Welcome.";

            emailEl.textContent =
                "Sign in to access your MUSE.";

            signIn.hidden = false;
            register.hidden = false;
            signOut.hidden = true;
        }
    }


    function toggleMenu() {

        menu.classList.toggle(
            "is-open"
        );

    }


    // Capture phase prevents the old auth listener
    // from immediately opening the login overlay.
    accountButton.addEventListener(
        "click",
        event => {

            event.preventDefault();
            event.stopImmediatePropagation();

            refreshAccountUI();
            toggleMenu();

        },
        true
    );


    signIn.addEventListener(
        "click",
        event => {

            event.preventDefault();
            event.stopPropagation();

            menu.classList.remove(
                "is-open"
            );

            if (typeof openAuth === "function") {
                openAuth("login");
            }

        }
    );


    register.addEventListener(
        "click",
        event => {

            event.preventDefault();
            event.stopPropagation();

            menu.classList.remove(
                "is-open"
            );

            if (typeof openAuth === "function") {
                openAuth("register");
            }

        }
    );


    signOut.addEventListener(
        "click",
        event => {

            event.preventDefault();
            event.stopPropagation();

            localStorage.removeItem(
                "muse_token"
            );

            localStorage.removeItem(
                "muse_user"
            );

            menu.classList.remove(
                "is-open"
            );

            refreshAccountUI();

            if (
                typeof showDiscoveryToast ===
                "function"
            ) {
                showDiscoveryToast(
                    "Signed out of MUSE."
                );
            }

        }
    );


    document.addEventListener(
        "click",
        event => {

            if (!wrapper.contains(event.target)) {
                menu.classList.remove(
                    "is-open"
                );
            }

        }
    );


    // Update account automatically after auth
    window.addEventListener(
        "storage",
        refreshAccountUI
    );


    refreshAccountUI();

    console.log(
        "MUSE FINAL ACCOUNT UI READY"
    );

});

