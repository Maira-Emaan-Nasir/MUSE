/* =========================================================
   MUSE — DIGITAL EXHIBITION
   Final Interactive Experience
========================================================= */

/* Wait until the page markup exists before querying elements or
    attaching interaction handlers. This also supports scripts loaded
    from the document head. */
function initMuse() {

/* =========================================================
   01 — DOM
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
   02 — MUSE DATA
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
            "There is a strange tenderness in the things we refuse to throw away. Their value is rarely practical. Instead, they hold evidence that something happened — that we were somewhere, knew someone, wanted something, or once imagined a different future.",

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
            "In a world obsessed with speed, making something slowly can feel almost rebellious. A carefully shaped object carries traces of the person who made it — the decisions, imperfections and hours that cannot be automated.",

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
   03 — MOBILE NAVIGATION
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
   04 — ESCAPE SUPPORT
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
   05 — CATEGORY / PERSPECTIVE SYSTEM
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
   06 — COLLECTION EXPERIENCE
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
                ×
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
                                0${index + 1} · ${item}
                            </span>`
                    )
                    .join("")}

            </div>


            <button
                class="muse-story-action collection-explore"
                type="button"
            >
                Explore this collection
                ↗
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
   07 — STORY EXPERIENCE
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
                ×
            </button>


            <p class="muse-panel-number">
                JOURNAL ${story.number}
            </p>


            <p class="muse-panel-category">
                ${story.date} · ${story.label}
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
                Save this story ♡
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
            ? "Saved to My MUSE ♥"
            : "Save this story ♡";


    button.classList.toggle(
        "is-saved",
        saved
    );

}


/* =========================================================
   08 — MY MUSE STORAGE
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
   09 — BOOKMARKS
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
        saved ? "♥" : "♡";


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
   10 — MY MUSE BUTTON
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
    const accountButton = document.querySelector("#museAccountButton");

    if (accountButton) {
        accountButton.parentElement.insertBefore(
            myMuseButton,
            accountButton
        );
    } else {
        header.appendChild(myMuseButton);
    }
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
                                        ·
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
                ×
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
   11 — NEWSLETTER / BACKEND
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
   12 — SMOOTH NAVIGATION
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
   13 — TOAST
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
   14 — OVERLAY SYSTEM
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
   15 — INITIAL STATE
========================================================= */

updateMyMuseCount();

updateAllBookmarks();


console.log(
    "MUSE — Personal discovery experience initialized."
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


/* =========================================================
   MUSE — AUTHENTICATION + ACCOUNT
   (single consolidated controller — replaces the three
   separate/competing auth & account scripts from before)
========================================================= */

// Change this to your deployed backend's URL when you go live.
const MUSE_API = "http://localhost:3001";

document.addEventListener("DOMContentLoaded", () => {

    const overlay = document.getElementById("authOverlay");
    const form = document.getElementById("authForm");
    const accountButton = document.getElementById("museAccountButton");
    const closeBtn = document.getElementById("authClose");
    const switchButton = document.getElementById("authSwitch");

    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const submit = document.getElementById("authSubmit");
    const message = document.getElementById("authMessage");

    const nameField = document.querySelector(".auth-name-field");
    const nameInput = document.getElementById("authName");
    const emailInput = document.getElementById("authEmail");
    const passwordInput = document.getElementById("authPassword");

    if (!overlay || !form || !accountButton) {
        console.error("MUSE AUTH: required elements missing.");
        return;
    }

    let registerMode = false;

    /* ---------- storage helpers ---------- */

    function getUser() {
        try {
            return JSON.parse(localStorage.getItem("muse_user") || "null");
        } catch {
            return null;
        }
    }

    function isLoggedIn() {
        return Boolean(localStorage.getItem("muse_token") && getUser());
    }

    /* ---------- auth modal ---------- */

    function openAuth(mode) {

        registerMode = mode === "register";

        overlay.hidden = false;
        overlay.setAttribute("aria-hidden", "false");

        form.reset();
        message.textContent = "";

        if (registerMode) {

            title.textContent = "Join MUSE.";
            subtitle.textContent =
                "Create your personal space for stories worth keeping.";

            nameField.hidden = false;
            nameInput.required = true;

            submit.textContent = "Create account";
            switchButton.textContent = "Already a member? Sign in";

            passwordInput.autocomplete = "new-password";

            setTimeout(() => nameInput.focus(), 50);

        } else {

            title.textContent = "Enter MUSE.";
            subtitle.textContent =
                "Sign in to keep your personal collection.";

            nameField.hidden = true;
            nameInput.required = false;

            submit.textContent = "Sign in";
            switchButton.textContent = "New to MUSE? Create an account";

            passwordInput.autocomplete = "current-password";

            setTimeout(() => emailInput.focus(), 50);
        }

        document.body.style.overflow = "hidden";
    }

    function closeAuth() {
        overlay.hidden = true;
        overlay.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    closeBtn?.addEventListener("click", closeAuth);

    overlay.addEventListener("click", event => {
        if (event.target === overlay) closeAuth();
    });

    switchButton?.addEventListener("click", () => {
        openAuth(registerMode ? "login" : "register");
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !overlay.hidden) closeAuth();
    });

    form.addEventListener("submit", async event => {

        event.preventDefault();

        submit.disabled = true;

        message.textContent = registerMode
            ? "Creating your MUSE account..."
            : "Signing you in...";

        try {

            const endpoint = registerMode
                ? "/api/auth/register"
                : "/api/auth/login";

            const body = registerMode
                ? {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    password: passwordInput.value
                }
                : {
                    email: emailInput.value.trim(),
                    password: passwordInput.value
                };

            const response = await fetch(MUSE_API + endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Authentication failed.");
            }

            localStorage.setItem("muse_token", result.token);
            localStorage.setItem("muse_user", JSON.stringify(result.user));

            refreshAccountUI();

            message.textContent = result.message || "Welcome to MUSE.";

            setTimeout(() => {

                closeAuth();

                if (typeof showDiscoveryToast === "function") {
                    showDiscoveryToast(
                        registerMode ? "Welcome to MUSE." : "Welcome back."
                    );
                }

            }, 500);

        } catch (error) {

            console.error("MUSE AUTH ERROR:", error);

            message.textContent =
                error.message || "Unable to connect to MUSE.";

        } finally {
            submit.disabled = false;
        }
    });

    /* ---------- account button + dropdown ---------- */

    const wrapper = document.createElement("div");
    wrapper.className = "muse-account-wrap";

    accountButton.parentNode.insertBefore(wrapper, accountButton);
    wrapper.appendChild(accountButton);

    const menu = document.createElement("div");
    menu.className = "muse-account-menu";

    menu.innerHTML = `
        <p class="muse-account-label">MUSE MEMBER</p>
        <p class="muse-account-name">Welcome.</p>
        <p class="muse-account-email"></p>

        <button type="button" class="muse-account-action muse-signin-action">
            Sign in
        </button>

        <button type="button" class="muse-account-action muse-register-action">
            Create account
        </button>

        <button type="button" class="muse-account-action muse-signout-action" hidden>
            Sign out
        </button>
    `;

    wrapper.appendChild(menu);

    const nameEl = menu.querySelector(".muse-account-name");
    const emailEl = menu.querySelector(".muse-account-email");
    const signInBtn = menu.querySelector(".muse-signin-action");
    const registerBtn = menu.querySelector(".muse-register-action");
    const signOutBtn = menu.querySelector(".muse-signout-action");

    function refreshAccountUI() {

        const user = getUser();

        if (isLoggedIn()) {

            const name = user?.name || "MUSE Member";
            const email = user?.email || "";

            const initial =
                name.trim().charAt(0).toUpperCase() || "M";

            accountButton.innerHTML =
                `<span class="muse-avatar">${initial}</span>`;

            accountButton.classList.add("is-avatar");
            accountButton.setAttribute("aria-label", `Account — ${name}`);

            nameEl.textContent = name;
            emailEl.textContent = email;

            signInBtn.hidden = true;
            registerBtn.hidden = true;
            signOutBtn.hidden = false;

        } else {

            accountButton.textContent = "Sign in";
            accountButton.classList.remove("is-avatar");
            accountButton.setAttribute("aria-label", "MUSE Account");

            nameEl.textContent = "Welcome.";
            emailEl.textContent = "Sign in to access your MUSE.";

            signInBtn.hidden = false;
            registerBtn.hidden = false;
            signOutBtn.hidden = true;
        }
    }

    function toggleMenu() {
        menu.classList.toggle("is-open");
    }

    accountButton.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        refreshAccountUI();
        toggleMenu();
    });

    signInBtn.addEventListener("click", event => {
        event.preventDefault();
        menu.classList.remove("is-open");
        openAuth("login");
    });

    registerBtn.addEventListener("click", event => {
        event.preventDefault();
        menu.classList.remove("is-open");
        openAuth("register");
    });

    signOutBtn.addEventListener("click", event => {
        event.preventDefault();

        localStorage.removeItem("muse_token");
        localStorage.removeItem("muse_user");

        menu.classList.remove("is-open");
        refreshAccountUI();

        if (typeof showDiscoveryToast === "function") {
            showDiscoveryToast("Signed out of MUSE.");
        }
    });

    document.addEventListener("click", event => {
        if (!wrapper.contains(event.target)) {
            menu.classList.remove("is-open");
        }
    });

    window.addEventListener("storage", refreshAccountUI);

    refreshAccountUI();

    console.log("MUSE AUTH + ACCOUNT READY");
});
function toggleMenu() {
  document.getElementById('my-muse-drawer').classList.toggle('open');
  document.getElementById('drawer-overlay').classList.toggle('open');
}