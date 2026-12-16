import { Country } from "./country.js";
import allCountries from "../rest-countries-api-with-color-theme-switcher-master/data.json" with { type: "json" };
//const fallbackCountries: Country[] = allCountries as unknown as Country[];

export async function fetchCountry(): Promise<any> {
  try {
    const response = await fetch(
      'https://api.restcountries.com/countries/v5?limit=100&pretty=1',
      {
        headers: {
          Authorization: "Bearer rc_live_e8163521bd9b4fb898249cf8f76927d6",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();
    const countries: Country[] = [];
    

    for (let i = 0; i < result.data.objects.length; i++) {
      const item = result.data.objects[i];
      const tlds = item.tlds ? item.tlds.join(", ") : "N/A";
      const borders = item.borders ? item.borders.join(", ") : "None";
      
      let currencyText = "";
      if (item.currencies) {
        for (let j = 0; j < item.currencies.length; j++) {
          if (j > 0){
            currencyText += ", ";
          } 
            currencyText += item.currencies[j]?.name ?? "";
        }
      }

      let languageText = "";
      if (item.languages) {
        for (let j = 0; j < item.languages.length; j++) {
          if (j > 0) languageText += ", ";
          languageText += item.languages[j]?.name ?? "";
        }
      }
      
      const country = new Country(
        item.flag?.url_svg ?? "",
        item.names?.common ?? "",
        item.codes?.alpha_3 ?? "",
        item.population ?? 0,
        item.region ?? "",
        item.sub_region ?? "",
        item.capitals?.[0]?.name ?? "N/A",
        tlds || "N/A",
        currencyText || "N/A",
        languageText || "N/A",
        borders || "None",
      );
      countries.push(country);
    }
    return countries;
  } 
  catch (error) {
    console.error("Fetch failed:", error);
  }
}