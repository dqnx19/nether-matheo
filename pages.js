import * as Vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"
import katex from "https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.mjs";

import * as App from "https://resolvedui.nether.click/components/js/App.js"
import * as Header from "https://resolvedui.nether.click/components/js/Header.js"
import * as Main from "https://resolvedui.nether.click/components/js/Main.js"
import * as Footer from "https://resolvedui.nether.click/components/js/Footer.js"
import * as Cards from "https://resolvedui.nether.click/components/js/Cards.js"
import * as Heading from "https://resolvedui.nether.click/components/js/Heading.js"
import * as Button from "https://resolvedui.nether.click/components/js/Button.js"
import * as DetailsPanel from "https://resolvedui.nether.click/components/js/DetailsPanel.js"
import * as Text from "https://resolvedui.nether.click/components/js/Text.js"
import * as Popup from "https://resolvedui.nether.click/components/js/Popup.js"

App.useStyles();
Header.useStyles();
Main.useStyles();
Footer.useStyles();
Cards.useStyles();
Heading.useStyles();
Button.useStyles();
DetailsPanel.useStyles();
Text.useStyles();
Popup.useStyles();

const getSettings = () => {
    return JSON.parse(localStorage.getItem("settings"));
}

const updateSettings = (property, value) => {
    const settings = getSettings();

    settings[property] = value;
    localStorage.setItem("settings", JSON.stringify(settings));
}

if (getSettings() === null) {
    const defaultSettings = {
        theme: "light"
    };

    localStorage.setItem("settings", JSON.stringify(defaultSettings));
}

App.create({
    theme: getSettings().theme,
    language: "en",
    font: "fredoka"
});

Header.create({
    logo: "img/icons/favicon.svg"
});

Main.create();

Footer.create({
    screens: [
        {
            image: "img/links-icons/home.svg",
            onclick: () => {
                showHome();
            }
        },
        {
            image: "img/links-icons/exercises.svg",
            onclick: () => {
                showExercises();
            }
        },
        {
            image: "img/links-icons/settings.svg",
            onclick: () => {
                showSettings();
            }
        }
    ]
})

import { setAppDrawerContent } from "https://nether.click/js/import-app-drawer.js"
setAppDrawerContent();

function showHome() {
    Vorxel.scrollUp();
    Vorxel.setTitle({ title: "Nether Matheo" });
    Vorxel.setHTML({ selector: "main", content: "" });

    Cards.create({
        parent: "main",
        cards: [
            {
                image: "img/links-icons/settings.svg",
                onclick: () => { showSettings() },
                heading: "Settings"
            },
            {
                image: "img/links-icons/exercises.svg",
                onclick: () => { showExercises() },
                heading: "Exercises"
            }
        ]
    })
}

async function showExercises() {
    Vorxel.scrollUp();
    Vorxel.setTitle({ title: "Exercises - Nether Matheo" });
    Vorxel.setHTML({ selector: "main", content: "" });

    const getExercise = async () => {
        const exercises = await fetch("exercises/exercises.json").then(data => data.json());

        const themeMin = 1;
        const themeMax = exercises.length;
        const randomThemeNumber = Math.floor(Math.random() * (themeMax - themeMin + 1)) + themeMin;
        const randomTheme = exercises[randomThemeNumber - 1];

        const exerciseMin = 1;
        const exerciseMax = randomTheme.exercises_count;
        const randomExerciseNumber = Math.floor(Math.random() * (exerciseMax - exerciseMin + 1)) + exerciseMin;
        const randomExercise = await fetch(`exercises/${randomTheme.id}/${randomTheme.id}-${randomExerciseNumber}.json`).then(data => data.json());

        return {
            theme: randomTheme,
            exercise_number: randomExerciseNumber,
            exercise: randomExercise
        }
    }

    const exercise = await getExercise();

    DetailsPanel.create({
        parent: "main",
        details: [
            {
                image: "img/exercise-detail/theme.svg",
                text: exercise.theme.name
            },
            {
                image: "img/exercise-detail/task-number.svg",
                text: exercise.exercise_number
            }
        ]
    })

    Button.create({
        parent: "main",
        text: "Next exercise",
        onclick: () => {
            showExercises();
        }
    });

    const html = exercise.exercise.task.map(object => {
        return katex.renderToString(object, {
            throwOnError: false,
            displayMode: true,
            output: "html"
        });
    }).join("<br>");

    document.querySelector("main").insertAdjacentHTML("beforeend", html);
    
    Text.create({
        parent: "main",
        objects: [
            {
                type: "link",
                text: "(" + exercise.exercise.source + ")",
                href: exercise.exercise.source
            }
        ]
    })

    Button.create({
        parent: "main",
        text: "Show Solution",
        onclick: () => {
            const html = exercise.exercise.solution.map(object => {
                return katex.renderToString(object, {
                    throwOnError: false,
                    displayMode: true,
                    output: "html"
                });
            }).join("<br>");

            Popup.create({
                addCloseButton: true,
                innerHTML: html
            })
        }
    })
};

function showSettings() {
    Vorxel.scrollUp();
    Vorxel.setTitle({ title: "Settings - Nether Matheo" });
    Vorxel.setHTML({ selector: "main", content: "" });

    Heading.create({
        parent: "main",
        level: "1",
        content: "Settings"
    });

    Heading.create({
        parent: "main",
        level: "3",
        content: "Theme"
    });

    Button.create({
        onclick: () => {
            App.setTheme({
                theme: "light",
            })

            updateSettings("theme", "light");
        },
        text: "Light",
        parent: "main"
    });

    Button.create({
        onclick: () => {
            App.setTheme({
                theme: "dark",
            })

            updateSettings("theme", "dark")
        },
        text: "Dark",
        parent: "main"
    });
}

showHome();