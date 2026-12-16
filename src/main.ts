//Imports
import { toggleFunction } from "./toggle.js";
//import { fetchCountry } from "./fetchCountries.js";
import { fetchCountry } from "./fetchCountries.js";
import { Country } from "./country.js";
import { renderCountry } from "./renderCountry.js";

//accessing the DOM objects
const tButton = document.querySelector<HTMLButtonElement>(".lightMode");
const countryCard = document.querySelector<HTMLElement>(".cardList");
const filterByRegion = document.querySelector<HTMLInputElement>("#filterByRegion");

//Mode eventListener
if (tButton) {
  tButton.addEventListener("click", (): void => {
    toggleFunction();
  });
}

//Fetching and populating the country cards
async function displayCountry(): Promise<void>{
  // alert("fetch function");
try{  
    let countryList: Country[] = await fetchCountry();
    console.log(countryList);
    for (let i = 0; i < countryList.length; i++) {
      const country = countryList[i];
      if (!country) continue;
      let cCC = renderCountry(country);
      countryCard?.append(cCC);
    }
  }
  catch(error){
    console.error("Error1", error);
  }
}

displayCountry();

// if(filterByRegion){
//   filterByRegion.addEventListener("change", (): void => {
//     for (let i = 0; i < countryList.length; i++) {
//       const country = countryList[i];
//       if (!country) continue;
//       if(country.region === filterByRegion.value){
//         let cCC = renderCountry(country);
