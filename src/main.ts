import './styles/styles.scss'
import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/checkbox/checkbox.js';



async function loadMainPage() {
    const homePage = document.getElementById("memory-home");
    if (homePage) {
       homePage.innerHTML = await fetchHtmlAsText("/src/templates/memory-home.html"); 
    }
   
}

async function fetchHtmlAsText(url: string) {
    const response = await fetch(url);
    return await response.text();
}

loadMainPage();