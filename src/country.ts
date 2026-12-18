export class  Country {
    flag: string;
    name: string;
    alpha3: string;
    code: string;
    nativeName: string;
    population: number;
    region: string;
    sub_region: string;
    capitals: string;
    top_level_domain: string;
    currencies: string;
    languages: string;
    border_countries: string;

    constructor(flag: string, name:string, alpha3: string, code:string, nativeName: string, population:number, region:string, sub_region:string, capitals:string, top_level_domain:string, currencies:string, languages:string, border_countries:string){
        this.flag = flag,
        this.name = name,
        this.alpha3 = alpha3;
        this.code = code,
        this.nativeName = nativeName;
        this.population = population,
        this.region = region;
        this.sub_region = sub_region
        this.capitals = capitals
        this.top_level_domain = top_level_domain,
        this.currencies = currencies,
        this.languages = languages,
        this.border_countries = border_countries; 
    }

    displayCountry(country:Country): void{
        if(!country){
            throw new Error("Country doesnot exist")
        }
        else{
            console.log(`${country.flag}, ${country.name},  ${country.code},  ${country.population}, , ${country.region}, ${country.capitals}`);
        }
    }
}