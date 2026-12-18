import { Country } from "./country.js";
import allCountries from "../rest-countries-api-with-color-theme-switcher-master/data.json" with { type: "json" };

//const fallbackCountries: Country[] = allCountries as unknown as Country[];

export async function fetchCountry(): Promise<any> {
  try {
    const response1 = await fetch(
      "https://api.restcountries.com/countries/v5?limit=100&pretty=1",
      {
        headers: {
          Authorization: "Bearer rc_live_e8163521bd9b4fb898249cf8f76927d6",
        },
      },
    );
    const response2 = await fetch(
      "https://api.restcountries.com/countries/v5?limit=100&offset=100",
      {
        headers: {
          Authorization: "Bearer rc_live_e8163521bd9b4fb898249cf8f76927d6",
        },
      },
    );
    const response3 = await fetch(
      "https://api.restcountries.com/countries/v5?limit=54&offset=200",
      {
        headers: {
          Authorization: "Bearer rc_live_e8163521bd9b4fb898249cf8f76927d6",
        },
      },
    );

    if (!response1.ok) {
      throw new Error(`HTTP error! Status: ${response1.status}`);
    }
    if (!response2.ok) {
      throw new Error(`HTTP error! Status: ${response1.status}`);
    }
    if (!response3.ok) {
      throw new Error(`HTTP error! Status: ${response1.status}`);
    }

    const list1 = await response1.json();
    const list2 = await response2.json();
    const list3 = await response3.json();
    const result = [
      ...(list1.data?.objects ?? []),
      ...(list2.data?.objects ?? []),
      ...(list3.data?.objects ?? []),
    ];

    const countries: Country[] = [];

    for (let i = 0; i < result.length; i++) {
      const item = result[i];
      const tlds = item.tlds ? item.tlds.join(", ") : "N/A";
      const borders = item.borders ? item.borders.join(", ") : "None";

      let currencyText = "";
      if (item.currencies) {
        for (let j = 0; j < item.currencies.length; j++) {
          if (j > 0) {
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

      let nativeName = "";
      if (item.names?.native) {
        const keys = Object.keys(item.names.native);
        for (let j = 0; j < keys.length; j++) {
          const code = keys[j];
          if (!code) continue;
          if (code === "eng" && keys.length > 1) continue;

          const entry = item.names.native[code];
          const value = entry?.common ?? entry?.official ?? "";
          if (!value) continue;

          if (nativeName !== "") nativeName += ", ";
          nativeName += value;
        }
      }

      const country = new Country(
        item.flag?.url_svg ?? "",
        item.names?.common ?? "",
        item.codes?.alpha_3 ?? "",
        item.codes?.alpha_2 ?? "",
        nativeName || item.names?.common || "N/A",
        item.population ?? 0,
        item.region ?? "",
        item.subregion ?? item.sub_region ?? "N/A",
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