export interface Icountry {
  id: number;
  name: string;
  population: number;
  region: string;
}

export class Country implements Icountry {
  constructor(
    public id: number,
    public name: string,
    public population: number,
    public region: string
  ) {
  }
}
