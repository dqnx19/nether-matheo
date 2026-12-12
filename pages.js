import * as Vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"
import * as App from "https://web-ui.nether.click/components/js/App.js"
import * as Main from "https://web-ui.nether.click/components/js/Main.js"
import * as Footer from "https://web-ui.nether.click/components/js/Footer.js"

App.useStyles();
Main.useStyles();
Footer.useStyles();

App.create({
    theme: "light",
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
        }
    ]
})

function showHome() {
    Vorxel.scrollUp();
    Vorxel.setTitle("Nether Matheo");
    Vorxel.setHTML({ selector: "main", content: ""});
}