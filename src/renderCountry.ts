import type { Country } from "./country.js";

export function renderCountry(country: Country){
    const cCard = document.createElement("div");
    cCard.className = "cards";

    const cImg = document.createElement("img");
    cImg.className = "flag";
    cImg.src = country.flag;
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
    cC.textContent = country.capitals || "N/A";
    cTC.append(cC)

    cInfo.append(cN, cTP, cTR, cTC);
    cCard.append(cImg, cInfo);

    return cCard;
}