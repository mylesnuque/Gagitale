"use strict";
function initDress() {
    const game = document.getElementById("dress-game");
    if (!game || game.dataset.ready) return;
    game.dataset.ready = "true";

    const art = document.getElementById("dress-art");
    const personSelect = document.getElementById("dress-person");
    const result = document.getElementById("dress-result");
    const model = document.getElementById("wardrobe-model");

    const uiOpen = new Audio("audio/UI_Cmn_Open_Short.wav");
    const normalChange = new Audio("audio/Pl_ChangeClothes_Normal.wav");
    const sanrioChange = new Audio("audio/Pl_ChangeClothes_Sanrio.wav");
    const sanrioItems = new Set(["kitty", "pompom", "cinnamoroll", "melody"]);

    const optionMeta = {
        top: {
            spider: { label: "Spider-Web Tee", icon: "images/wardrobe/boy-icon-spider.webp" },
            jacket: { label: "Black School Jacket", icon: "images/wardrobe/boy-icon-jacket.webp" },
            base: { label: "Default top", icon: null },
            dolly: { label: "Pink Dolly Shirt", icon: "images/wardrobe/dolly.webp" },
            pompom: { label: "Pompompurin Tee", icon: "images/wardrobe/pompom.webp" },
            kitty: { label: "Hello Kitty Tee", icon: "images/wardrobe/kitty.webp" },
            camo: { label: "Brown Camo Tee", icon: "images/wardrobe/camo.webp" },
            whiteblouse: { label: "White Bow Blouse", icon: "images/wardrobe/white-bow-blouse.webp" }
        },
        bottom: {
            elephant: { label: "Elephant-Print Pants", icon: "images/wardrobe/boy-icon-elephant.webp" },
            base: { label: "Default shorts", icon: null },
            pants: { label: "Black School Pants", icon: "images/wardrobe/pants.webp" },
            frilly: { label: "Gray Frilly Skirt", icon: "images/wardrobe/frilly.webp" },
            pleather: { label: "White Cut-Pleather Skirt", icon: "images/wardrobe/pleather.webp" },
            lace: { label: "White Buttoned Lace Skirt", icon: "images/wardrobe/lace.webp" },
            denim: { label: "Navy Denim Painter’s Pants", icon: "images/wardrobe/denim.webp" },
            gingham: { label: "Gray Gingham Picnic Skirt", icon: "images/wardrobe/gingham.webp" },
            cutoffs: { label: "Blue Denim Cutoffs", icon: "images/wardrobe/cutoffs.webp" },
            checkered: { label: "Checkered School Skirt", icon: "images/wardrobe/checkered.webp" },
            blackskirt: { label: "Black Pleated Skirt", icon: "images/wardrobe/rendered/white-blouse-black-skirt-HD.webp" },
            pinkpleated: { label: "Pink Pleated Skirt", icon: "images/wardrobe/rendered/pink-dolly-pleated-HD.webp" },

        },
        dress: {
            cinnamoroll: { label: "Cinnamoroll Puffy Blouse", icon: "images/wardrobe/cinnamoroll.webp" },
            base: { label: "No dress", icon: null },
            pintuck: { label: "Pink Pintuck-Pleated Dress", icon: "images/wardrobe/pintuck.webp" },
            melody: { label: "My Melody Dress", icon: "images/wardrobe/melody.webp" },
            princess: { label: "Pink Mermaid Princess Dress", icon: "images/wardrobe/princess.webp" },
            fishy: { label: "Pink Mermaid Fishy Dress", icon: "images/wardrobe/fishy.webp" }
        }
    };

    const rendered = {
        girl: [
            { id: "base-base", top: "base", bottom: "base", dress: "base", image: "base", label: "Default look" },
            {"id": "base-checkered", "top": "base", "bottom": "checkered", "dress": "base", "image": "base-checkered", "label": "Default + Checkered School Skirt"},
            {"id": "base-pinkpleated", "top": "base", "bottom": "pinkpleated", "dress": "base", "image": "base-pinkpleated", "label": "Default + Pink Pleated Skirt"},
            {"id": "base-blackskirt", "top": "base", "bottom": "blackskirt", "dress": "base", "image": "base-blackskirt", "label": "Default + Black Pleated Skirt"},
            {"id": "whiteblouse-base", "top": "whiteblouse", "bottom": "base", "dress": "base", "image": "whiteblouse-base", "label": "White Bow Blouse + Default shorts"},
            {"id": "kitty-base", "top": "kitty", "bottom": "base", "dress": "base", "image": "kitty-base", "label": "Hello Kitty Tee + Default shorts"},
            {"id": "kitty-gingham", "top": "kitty", "bottom": "gingham", "dress": "base", "image": "kitty-gingham", "label": "Hello Kitty Tee + Gray Gingham Skirt"},
            {"id": "kitty-pinkpleated", "top": "kitty", "bottom": "pinkpleated", "dress": "base", "image": "kitty-pinkpleated", "label": "Hello Kitty Tee + Pink Pleated Skirt"},
            {"id": "kitty-blackskirt", "top": "kitty", "bottom": "blackskirt", "dress": "base", "image": "kitty-blackskirt", "label": "Hello Kitty Tee + Black Pleated Skirt"},
            {"id": "kitty-cutoffs", "top": "kitty", "bottom": "cutoffs", "dress": "base", "image": "kitty-cutoffs", "label": "Hello Kitty Tee + Blue Denim Cutoffs"},
            {"id": "kitty-lace", "top": "kitty", "bottom": "lace", "dress": "base", "image": "kitty-lace", "label": "Hello Kitty Tee + White Buttoned Lace Skirt"},
            {"id": "pompom-base", "top": "pompom", "bottom": "base", "dress": "base", "image": "pompom-base", "label": "Pompompurin Tee + Default shorts"},
            {"id": "pompom-blackskirt", "top": "pompom", "bottom": "blackskirt", "dress": "base", "image": "pompom-blackskirt", "label": "Pompompurin Tee + Black Pleated Skirt"},
            {"id": "pompom-cutoffs", "top": "pompom", "bottom": "cutoffs", "dress": "base", "image": "pompom-cutoffs", "label": "Pompompurin Tee + Blue Denim Cutoffs"},
            {"id": "pompom-lace", "top": "pompom", "bottom": "lace", "dress": "base", "image": "pompom-lace", "label": "Pompompurin Tee + White Buttoned Lace Skirt"},
            {"id": "dolly-lace", "top": "dolly", "bottom": "lace", "dress": "base", "image": "dolly-lace", "label": "Pink Dolly Shirt + White Buttoned Lace Skirt"},
            {"id": "dolly-cutoffs", "top": "dolly", "bottom": "cutoffs", "dress": "base", "image": "dolly-cutoffs", "label": "Pink Dolly Shirt + Blue Denim Cutoffs"},

            { id: "whiteblouse-frilly", top: "whiteblouse", bottom: "frilly", dress: "base", image: "whiteblouse-frilly", label: "White Bow Blouse + Frilly Skirt" },
            { id: "whiteblouse-pleather", top: "whiteblouse", bottom: "pleather", dress: "base", image: "whiteblouse-pleather", label: "White Bow Blouse + Cut-Pleather Skirt" },
            { id: "whiteblouse-lace", top: "whiteblouse", bottom: "lace", dress: "base", image: "whiteblouse-lace", label: "White Bow Blouse + Buttoned Lace Skirt" },
            { id: "whiteblouse-checkered", top: "whiteblouse", bottom: "checkered", dress: "base", image: "whiteblouse-checkered", label: "White Bow Blouse + Checkered School Skirt" },
            { id: "whiteblouse-pinkpleated", top: "whiteblouse", bottom: "pinkpleated", dress: "base", image: "whiteblouse-pinkpleated", label: "White Bow Blouse + Pink Pleated Skirt" },
            {"id": "kitty-frilly", "top": "kitty", "bottom": "frilly", "dress": "base", "image": "kitty-frilly", "label": "Hello Kitty + frilly skirt"},
            {"id": "kitty-pleather", "top": "kitty", "bottom": "pleather", "dress": "base", "image": "kitty-pleather", "label": "Hello Kitty + cut-pleather skirt"},
            {"id": "pompom-gingham", "top": "pompom", "bottom": "gingham", "dress": "base", "image": "pompom-gingham", "label": "Pompompurin + gingham skirt"},
            {"id": "pompom-frilly", "top": "pompom", "bottom": "frilly", "dress": "base", "image": "pompom-frilly", "label": "Pompompurin + frilly skirt"},
            {"id": "pompom-pleather", "top": "pompom", "bottom": "pleather", "dress": "base", "image": "pompom-pleather", "label": "Pompompurin + cut-pleather skirt"},
            {"id": "dolly-gingham", "top": "dolly", "bottom": "gingham", "dress": "base", "image": "dolly-gingham", "label": "Pink Dolly + gingham skirt"},
            {"id": "dolly-checkered", "top": "dolly", "bottom": "checkered", "dress": "base", "image": "dolly-checkered", "label": "Pink Dolly + checkered skirt"},
            {"id": "dolly-frilly", "top": "dolly", "bottom": "frilly", "dress": "base", "image": "dolly-frilly", "label": "Pink Dolly + frilly skirt"},
            { id: "base-lace", top: "base", bottom: "lace", dress: "base", image: "buttoned-skirt", label: "Lace skirt look" },
            { id: "base-cutoffs", top: "base", bottom: "cutoffs", dress: "base", image: "denim-shorts", label: "Denim cutoffs look" },
            { id: "base-frilly", top: "base", bottom: "frilly", dress: "base", image: "frilly-skirt", label: "Frilly skirt look" },
            { id: "base-gingham", top: "base", bottom: "gingham", dress: "base", image: "gingham-skirt", label: "Gingham skirt look" },
            { id: "base-pleather", top: "base", bottom: "pleather", dress: "base", image: "pleather-skirt", label: "Pleather skirt look" },
            { id: "kitty-checkered", top: "kitty", bottom: "checkered", dress: "base", image: "hello-kitty-plaid", label: "Hello Kitty plaid outfit" },
            { id: "pompom-checkered", top: "pompom", bottom: "checkered", dress: "base", image: "pompompurin-plaid", label: "Pompompurin plaid outfit" },
            { id: "dolly-pleather", top: "dolly", bottom: "pleather", dress: "base", image: "pink-dolly-lace", label: "Pink Dolly + Cut-Pleather Skirt" },
            { id: "cinnamoroll", top: "base", bottom: "base", dress: "cinnamoroll", image: "cinnamoroll-blue-skirt-HD", label: "Cinnamoroll Puffy Blouse" },
            { id: "dolly-pinkpleated", top: "dolly", bottom: "pinkpleated", dress: "base", image: "pink-dolly-pleated-HD", label: "Pink dolly pleated outfit" },
            { id: "pompom-pinkpleated", top: "pompom", bottom: "pinkpleated", dress: "base", image: "pompompurin-pink-skirt-HD", label: "Pompompurin pink skirt outfit" },
            { id: "whiteblouse-blackskirt", top: "whiteblouse", bottom: "blackskirt", dress: "base", image: "white-blouse-black-skirt-HD", label: "White blouse black skirt outfit" },
            { id: "whiteblouse-cutoffs", top: "whiteblouse", bottom: "cutoffs", dress: "base", image: "white-blouse-denim-HD", label: "White blouse denim outfit" },
            { id: "whiteblouse-gingham", top: "whiteblouse", bottom: "gingham", dress: "base", image: "white-blouse-gingham-HD", label: "White blouse gingham outfit" },
            { id: "pintuck", top: "base", bottom: "base", dress: "pintuck", image: "pink-pintuck", label: "Pink pintuck dress" },
            { id: "melody", top: "base", bottom: "base", dress: "melody", image: "my-melody", label: "My Melody dress" },
            { id: "princess", top: "base", bottom: "base", dress: "princess", image: "mermaid-princess", label: "Mermaid princess dress" },
            { id: "fishy", top: "base", bottom: "base", dress: "fishy", image: "mermaid-fishy", label: "Mermaid fishy dress" }
        ],
        boy: [
            {
                        "id": "camo-denim",
                        "top": "camo",
                        "bottom": "denim",
                        "dress": "base",
                        "image": "boy-camo-denim",
                        "label": "Brown Camo Tee + Navy Jeans"
            },
            {
                        "id": "camo-pants",
                        "top": "camo",
                        "bottom": "pants",
                        "dress": "base",
                        "image": "boy-camo-pants",
                        "label": "Brown Camo Tee + Black School Pants"
            },
            {
                        "id": "camo-elephant",
                        "top": "camo",
                        "bottom": "elephant",
                        "dress": "base",
                        "image": "boy-camo-elephant",
                        "label": "Brown Camo Tee + Elephant-Print Pants"
            },
            {
                        "id": "spider-denim",
                        "top": "spider",
                        "bottom": "denim",
                        "dress": "base",
                        "image": "boy-spider-denim",
                        "label": "Spider-Web Tee + Navy Jeans"
            },
            {
                        "id": "spider-pants",
                        "top": "spider",
                        "bottom": "pants",
                        "dress": "base",
                        "image": "boy-spider-pants",
                        "label": "Spider-Web Tee + Black School Pants"
            },
            {
                        "id": "spider-elephant",
                        "top": "spider",
                        "bottom": "elephant",
                        "dress": "base",
                        "image": "boy-spider-elephant",
                        "label": "Spider-Web Tee + Elephant-Print Pants"
            },
            {
                        "id": "jacket-denim",
                        "top": "jacket",
                        "bottom": "denim",
                        "dress": "base",
                        "image": "boy-jacket-denim",
                        "label": "School Jacket + Navy Jeans"
            },
            {
                        "id": "jacket-pants",
                        "top": "jacket",
                        "bottom": "pants",
                        "dress": "base",
                        "image": "boy-jacket-pants",
                        "label": "School Jacket + Black School Pants"
            },
            {
                        "id": "jacket-elephant",
                        "top": "jacket",
                        "bottom": "elephant",
                        "dress": "base",
                        "image": "boy-jacket-elephant",
                        "label": "School Jacket + Elephant-Print Pants"
            },
            {
                        "id": "pompom-denim",
                        "top": "pompom",
                        "bottom": "denim",
                        "dress": "base",
                        "image": "boy-pompom-denim",
                        "label": "Pompompurin Tee + Navy Jeans"
            },
            {
                        "id": "pompom-pants",
                        "top": "pompom",
                        "bottom": "pants",
                        "dress": "base",
                        "image": "boy-pompom-pants",
                        "label": "Pompompurin Tee + Black School Pants"
            },
            {"id":"pompom-elephant","top":"pompom","bottom":"elephant","dress":"base","image":"boy-pompom-elephant","label":"Pompompurin Tee + Elephant-Print Pants"}
]
    };

    let outfit = { person: "girl", top: "base", bottom: "base", dress: "base" };
    try {
        const saved = JSON.parse(localStorage.getItem("island-model-outfit"));
        if (saved && ["girl", "boy"].includes(saved.person)) {
            outfit.person = saved.person;
            outfit.top = saved.top || "base";
            outfit.bottom = saved.bottom || "base";
            outfit.dress = saved.dress || "base";
        }
    } catch {}

    function playUi() {
        uiOpen.currentTime = 0;
        uiOpen.play().catch(() => {});
    }

    function playChange(item) {
        normalChange.pause();
        sanrioChange.pause();
        const chosen = sanrioItems.has(item) ? sanrioChange : normalChange;
        chosen.currentTime = 0;
        chosen.play().catch(() => {});
    }

    function allForPerson() {
        return rendered[outfit.person];
    }

    function getActiveOutfit() {
        return allForPerson().find(entry => entry.top === outfit.top && entry.bottom === outfit.bottom && entry.dress === outfit.dress) || allForPerson()[0];
    }

    function simulateSelection(kind, item) {
        const next = { ...outfit };
        if (kind === "dress") {
            if (item === "base") {
                next.dress = "base";
            } else {
                next.top = "base";
                next.bottom = "base";
                next.dress = item;
            }
        } else {
            next.dress = "base";
            next[kind] = item;
        }
        return next;
    }

    function matchingOptions(kind, item, person = outfit.person) {
        return rendered[person].filter(entry => {
            if (kind === "dress") {
                return entry.dress === item;
            }
            return entry.dress === "base" && entry[kind] === item;
        });
    }

    function resolveSelection(kind, item) {
        const next = simulateSelection(kind, item);
        const pool = rendered[outfit.person];
        let matches;
        if (kind === "dress") {
            matches = pool.filter(entry => entry.dress === item);
        } else {
            matches = pool.filter(entry => entry.dress === "base" && entry[kind] === item);
        }
        if (!matches.length) return null;
        if (outfit.person === "boy") {
            const exact = matches.find(entry => entry.top === next.top && entry.bottom === next.bottom && entry.dress === next.dress);
            return exact ? {person:outfit.person, top:exact.top, bottom:exact.bottom, dress:exact.dress} : null;
        }

        let best = matches.find(entry => entry.top === next.top && entry.bottom === next.bottom && entry.dress === next.dress);
        if (!best && (kind === "dress" || outfit.dress !== "base")) best = matches[0];
        if (!best) return null;
        return { person: outfit.person, top: best.top, bottom: best.bottom, dress: best.dress };
    }

    function updateButtons() {
        const cards = [...game.querySelectorAll(".wardrobe-item")];
        cards.forEach(card => {
            const { kind, item } = card.dataset;
            if (!kind || !item) return;
            const supported = matchingOptions(kind, item).length > 0;
            card.hidden = !supported;
            const unavailable = supported && !resolveSelection(kind,item);
            card.disabled = !supported || unavailable;
            card.title = unavailable ? "This combination has no matching render yet. Change the other clothing item first." : "";
            const img = card.querySelector("img");
            if (img && ["pompom","camo","pants","denim","spider","jacket","elephant"].includes(item)) {
                img.src = outfit.person === "boy" ? "images/wardrobe/boy-icon-"+item+".webp" : optionMeta[kind][item].icon;
            }
            card.setAttribute("aria-pressed", String(outfit[kind] === item));
            if (kind === "dress" && item === "base") {
                card.hidden = false;
                card.disabled = false;
                card.setAttribute("aria-pressed", String(outfit.dress === "base"));
            }
            if ((kind === "top" || kind === "bottom") && outfit.person === "boy" && kind === "dress") {
                card.hidden = true;
            }
        });

        const dressSection = game.querySelector('[aria-label="dress"]');
        const hasRenderedDresses = rendered[outfit.person].some(entry => entry.dress !== "base");
        dressSection.hidden = !hasRenderedDresses;
        if (dressSection.previousElementSibling) dressSection.previousElementSibling.hidden = !hasRenderedDresses;
    }

    function draw(message, animate = true) {
        personSelect.value = outfit.person;
        art.dataset.person = outfit.person;
        const active = getActiveOutfit();
        Object.assign(outfit, {top:active.top,bottom:active.bottom,dress:active.dress});
        model.src = `images/wardrobe/rendered/${active.image}.webp`;
        model.alt = active.label;
        result.textContent = active.label + (message ? " · " + message : "");
        updateButtons();
        if (animate) {
            art.classList.remove("dress-pop");
            void art.offsetWidth;
            art.classList.add("dress-pop");
        }
    }

    function choose(kind, item) {
        if (kind === "dress" && item === "base") {
            outfit.dress = "base";
            const resolved = resolveSelection("top", outfit.top) || resolveSelection("bottom", outfit.bottom) || { person: outfit.person, top: "base", bottom: "base", dress: "base" };
            outfit = resolved;
            draw("Looking island-ready! ✦");
            playChange("base");
            return;
        }
        const resolved = resolveSelection(kind, item);
        if (!resolved) return;
        outfit = resolved;
        draw("Looking island-ready! ✦");
        playChange(item);
    }

    game.querySelectorAll(".wardrobe-item[data-kind]").forEach(card => {
        const meta = optionMeta[card.dataset.kind]?.[card.dataset.item];
        if (!meta) card.remove();
        else if (meta.icon && card.querySelector("img")) card.querySelector("img").src = meta.icon;
    });
    for (const [kind, items] of Object.entries(optionMeta)) {
        const group = game.querySelector('[aria-label="'+kind+'"]');
        for (const [item, meta] of Object.entries(items)) {
            if (group.querySelector('[data-item="'+item+'"]')) continue;
            const button = document.createElement('button');
            button.type='button'; button.className='wardrobe-item'; button.dataset.kind=kind; button.dataset.item=item;
            if (meta.icon) { const img=document.createElement('img'); img.src=meta.icon; img.alt=''; button.append(img); }
            const label=document.createElement('span'); label.textContent=meta.label; button.append(label); group.append(button);
        }
    }
    game.querySelectorAll(".wardrobe-item").forEach(card => {
        card.addEventListener("click", () => choose(card.dataset.kind, card.dataset.item));
    });

    personSelect.addEventListener("change", () => {
        outfit.person = personSelect.value;
        const first = rendered[outfit.person].find(e => e.id === "base-base") || rendered[outfit.person][0];
        outfit.top = first.top;
        outfit.bottom = first.bottom;
        outfit.dress = first.dress;
        draw("Choose an outfit!");
        playUi();
    });

    document.getElementById("dress-random").addEventListener("click", () => {
        const pool = allForPerson();
        const random = pool[Math.floor(Math.random() * pool.length)];
        outfit = { person: outfit.person, top: random.top, bottom: random.bottom, dress: random.dress };
        draw("Surprise outfit! ✦");
        playChange(random.dress !== "base" ? random.dress : random.top);
    });

    document.getElementById("dress-save").addEventListener("click", () => {
        try {
            localStorage.setItem("island-model-outfit", JSON.stringify(outfit));
            result.textContent = "Outfit saved! ♡";
        } catch {
            result.textContent = "Could not save outfit.";
        }
        playUi();
    });

    document.getElementById("dress-reset").addEventListener("click", () => {
        const first = rendered[outfit.person].find(e => e.id === "base-base") || rendered[outfit.person][0];
        outfit = { person: outfit.person, top: first.top, bottom: first.bottom, dress: first.dress };
        draw("Ready for a fresh look!");
        playChange("base");
    });

    if (!getActiveOutfit()) {
        const first = rendered[outfit.person].find(e => e.id === "base-base") || rendered[outfit.person][0];
        outfit = { person: outfit.person, top: first.top, bottom: first.bottom, dress: first.dress };
    }
    draw("Choose an outfit!", false);
}
initDress();
