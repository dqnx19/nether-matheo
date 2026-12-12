import * as Vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"
import * as App from "https://web-ui.nether.click/components/js/App.js"
import * as Main from "https://web-ui.nether.click/components/js/Main.js"
import * as Footer from "https://web-ui.nether.click/components/js/Footer.js"
import * as Cards from "https://web-ui.nether.click/components/js/Cards.js"
import * as Heading from "https://web-ui.nether.click/components/js/Heading.js"
import * as Button from "https://web-ui.nether.click/components/js/Button.js"

App.useStyles();
Main.useStyles();
Footer.useStyles();
Cards.useStyles();
Heading.useStyles();
Button.useStyles();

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
            image: "img/links-icons/settings.svg",
            onclick: () => {
                showSettings();
            }
        }
    ]
})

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
            }
        ]
    })
}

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