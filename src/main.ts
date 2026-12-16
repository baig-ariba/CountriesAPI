//Imports
import { toggleFunction } from "./toggle.js";
import { fetchCountry } from "./fetchCountries.js";
import { Country } from "./country.js";
import { renderCountry } from "./renderCountry.js";

//accessing the DOM objects
const tButton = document.querySelector<HTMLButtonElement>(".lightMode");
const countryCard = document.querySelector<HTMLElement>(".cardList");

//Mode eventListener
if (tButton) {
  tButton.addEventListener("click", (): void => {
    toggleFunction();
  });
}

//Fetching and populating the country cards
let countryList: Country[] = await fetchCountry();

function displayCountry(): void{
  for (let i = 0; i < countryList.length; i++) {
    const country = countryList[i];
    if (!country) continue;
    let cCC = renderCountry(country);
    countryCard?.append(cCC);
  }
}

displayCountry();