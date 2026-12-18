import type { Country } from "./country.js";

export function renderCountry(country: Country, onSelect?: (country: Country) => void ): HTMLDivElement {
  const cCard = document.createElement("div");
  cCard.className = "cards";

  if (onSelect) {
    cCard.addEventListener("click", (): void => {
    onSelect(country);
    });
  }

  const cImg = document.createElement("img");
  cImg.className = "flag";
  cImg.src = country.flag;
  cImg.alt = `${country.name} flag`;

  const cInfo = document.createElement("div");
  cInfo.className = "info";

  const cN = document.createElement("p");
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
  cTR.textContent = "Region: ";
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

export function displayCountryData(country: Country | null | undefined, query = "",   countryList: Country[] = []) {
  const individualPage = document.createElement("div");
  individualPage.className = "individualPage";

  const backButton = document.createElement("button");
  backButton.className = "backButton";
  backButton.textContent = "\u21A9 Back"

  const entireCard = document.createElement("div");
  entireCard.className = "entireCard";

  if (!country) {
    entireCard.classList.add("notFound");

    const message = document.createElement("p");
    message.className = "cOName";
    message.textContent = query
      ? `No country found for "${query}".`
      : "No country found.";

    entireCard.append(message);
    individualPage.append(backButton, entireCard);
    return individualPage;
  }

  const cOneImg = document.createElement("img");
  cOneImg.className = "oneFlag";
  cOneImg.src = country.flag;
  cOneImg.alt = `${country.name} flag`;

  const cInfoCard = document.createElement("div");
  cInfoCard.className = "countryInfoCard";

  const coName = document.createElement("p");
  coName.className = "cOName";
  coName.textContent = country.name;

  const cTextCard = document.createElement("div");
  cTextCard.className = "cTextCard";

  const FHalf = document.createElement("div");
  FHalf.className = "FHalf";

  const cNName = document.createElement("p");
  cNName.className = "cNName";
  cNName.textContent = "Native Name: ";
  cNName.style.fontWeight = "bold";
  const cSNName = document.createElement("span");
  cSNName.className = "cNname";
  cSNName.textContent = country.nativeName || "N/A";
  cSNName.style.fontWeight = "normal";
  cNName.append(cSNName);

  const cPopul = document.createElement("p");
  cPopul.className = "cPopul";
  cPopul.textContent = "Population: ";
  cPopul.style.fontWeight = "bold";
  const cSPopul = document.createElement("span");
  cSPopul.className = "cPopulation";
  cSPopul.textContent = country.population.toLocaleString();
  cSPopul.style.fontWeight = "normal";
  cPopul.append(cSPopul);

  const cReg = document.createElement("p");
  cReg.className = "cReg";
  cReg.textContent = "Region: ";
  cReg.style.fontWeight = "bold";
  const cSR = document.createElement("span");
  cSR.className = "region";
  cSR.textContent = country.region;
  cSR.style.fontWeight = "normal";
  cReg.append(cSR);

  const cSB = document.createElement("p");
  cSB.className = "cSB";
  cSB.textContent = "Sub-Region: ";
  cSB.style.fontWeight = "bold";
  const cSSB = document.createElement("span");
  cSSB.className = "region";
  cSSB.textContent = country.sub_region || "N/A"
  cSSB.style.fontWeight = "normal";
  cSB.append(cSSB);

  const cCapi = document.createElement("p");
  cCapi.className = "cCapi";
  cCapi.textContent = "Capital: ";
  cCapi.style.fontWeight = "bold";
  const cSCapi = document.createElement("span");
  cSCapi.textContent = country.capitals || "N/A";
  cSCapi.style.fontWeight = "normal";
  cCapi.append(cSCapi);

  const SHalf = document.createElement("div");
  SHalf.className = "SHalf";

  const cTLDn = document.createElement("p");
  cTLDn.className = "top_level_domain";
  cTLDn.textContent = "Top level domain: ";
  cTLDn.style.fontWeight = "bold";
  const cSTLDn = document.createElement("span");
  cSTLDn.className = "cSTLDn";
  cSTLDn.textContent = country.top_level_domain;
  cSTLDn.style.fontWeight = "normal";
  cTLDn.append(cSTLDn);

  const cCur = document.createElement("p");
  cCur.className = "cCur";
  cCur.textContent = "Currency: ";
  cCur.style.fontWeight = "bold";
  const cSCur = document.createElement("span");
  cSCur.className = "cSCur";
  cSCur.textContent = country.currencies;
  cSCur.style.fontWeight = "normal";
  cCur.append(cSCur);

  const cLang = document.createElement("p");
  cLang.className = "cLang";
  cLang.textContent = "Languages: ";
  cLang.style.fontWeight = "bold";
  const cSLang = document.createElement("span");
  cSLang.className = "cSLang";
  cSLang.textContent = country.languages;
  cSLang.style.fontWeight = "normal";
  cLang.append(cSLang);

  const cBorderDiv = document.createElement("div");
  cBorderDiv.className = "cBorderDiv";

  const cB = document.createElement("p");
  cB.className = "borderLabel";
  cB.textContent = "Borders: ";

  const borderList = document.createElement("div");
  borderList.className = "borderList";

  const rawBorders = country.border_countries || "None";
  if (rawBorders === "None") {
    const noneTag = document.createElement("span");
    noneTag.className = "noBorder";
    noneTag.textContent = "None";
    borderList.append(noneTag);
  } 
  else {
    const codes = rawBorders.split(",");
    for (let i = 0; i < codes.length; i++) {
      const code = codes[i]?.trim();
      if (!code) continue;

      let borderName = code;
      for (let j = 0; j < countryList.length; j++) {
        const item = countryList[j];
        if (item && item.alpha3.toUpperCase() === code.toUpperCase()) {
          borderName = item.name;
          break;
        }
      }
      const borderButton = document.createElement("button");
      borderButton.type = "button";
      borderButton.className = "borderButton";
      borderButton.dataset.borderCode = code;
      borderButton.textContent = code;
      borderList.append(borderButton);
    }
  }

  FHalf.append(cNName, cPopul, cReg, cSB, cCapi);
  SHalf.append(cTLDn, cCur, cLang);
  cTextCard.append(FHalf, SHalf);
  cBorderDiv.append(cB, borderList);
  cInfoCard.append(coName, cTextCard, cBorderDiv);
  entireCard.append(cOneImg, cInfoCard);
  individualPage.append(backButton, entireCard);

  return individualPage;
}