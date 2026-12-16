//Imports
import { toggleFunction } from "./toggle.js";
import { fetchCountry } from "./fetchCountries.js";
import { Country } from "./country.js";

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

function renderCountry(): void{
  //alert(`${countryList.length}`);
  for (let i = 0; i < countryList.length; i++) {
    const country = countryList[i];
    if (!country) continue;

    const cCard = document.createElement("div");
    cCard.className = "cards";

    const cImg = document.createElement("img");
    cImg.src = "";
    cImg.alt= `${country.name} flag`;

    const cInfo = document.createElement("div");
    cInfo.className = "info";

    const cN = document.createElement("h3");
    cN.className = "CountryName";
    cN.textContent = country.name;

    const cTP = document.createElement("p");
    cTP.className = "pop";
    cTP.textContent = "Population: ";
    const cP = document.createElement("span");
    cP.className = "population";
    cP.textContent = country.population.toLocaleString();
    cTP.append(cP);

    const cTR = document.createElement("p");
    cTR.className = "reg";
    cTR.textContent = "\nRegion: ";
    const cR = document.createElement("span");
    cR.className = "region"
    cR.textContent = country.region;
    cTR.append(cR);

    const cTC = document.createElement("p");
    cTC.className = "cap";
    cTC.textContent = "Capital: ";
    const cC = document.createElement("span");
    cC.className = "capital";
    cC.textContent = country.capital;
    cTC.append(cC)

    cInfo.append(cN, cTP, cTR, cTC);
    cCard.append(cImg, cInfo);
    countryCard?.append(cCard);
  }
}

renderCountry();