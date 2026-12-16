import { Country } from "./country.js";
import allCountries from "../rest-countries-api-with-color-theme-switcher-master/data.json" with { type: "json" };
//const fallbackCountries: Country[] = allCountries as unknown as Country[];

export async function fetchCountry() : Promise<any>{
    try {
        const response = await fetch(
            "https://api.restcountries.com/countries/v5?limit=25",
            {
                headers: {
                    Authorization: "Bearer rc_live_e8163521bd9b4fb898249cf8f76927d6",
                },
            },
        );

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }    
        //alert("fetchFunction1");
        const result = await response.json();
        console.log(result);
        return result.data.objects;
    } 
    catch (error) {
        // alert("error");
        console.error("Fetch failed:", error);
        //console.log(allCountries);
        // return [];
        // return fallbackCountries;
    }
}

fetchCountry();