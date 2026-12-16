export class  Country {
    flag: string;
    name: string;
    code: string;
    population: number;
    region: string;
    capital: string;

    constructor(flag: string, name:string, code:string, population:number, region:string, capital:string){
        this.flag = flag,
        this.name = name,
        this.code = code,
        this.population = population,
        this.region = region;
        this.capital =capital
    }

    displayCountry(country:Country): void{
        if(!country){
            throw new Error("Country doesnot exist")
        }
        else{
            console.log(`${country.flag}, ${country.name},  ${country.population}, , ${country.region}, ${country.capital}`);
        }
    }
}