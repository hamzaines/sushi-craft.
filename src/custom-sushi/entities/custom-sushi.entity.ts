import { Theme } from "../enums/theme.enum.js";

export class CustomSushi {
    id: string;
    userId: string;
    sushiTypeId: string;
    nomPersonnalise: string;
    theme: Theme;
    prixTotal: number;
    ingredientIds: string;
    hasAllergen: boolean;
    createdAt: Date;
  

  
}
