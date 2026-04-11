export enum BehandelingType {
  PEDICURE = "PEDICURE",
  MASSAGE = "MASSAGE",
  LYMFEDRAINAGE = "LYMFEDRAINAGE",
}

export interface Behandeling {
  id: number;
  behandeling: BehandelingType;
  naam: string;
  prijs: number;
  duur: number;
  beschrijving: string;
}
