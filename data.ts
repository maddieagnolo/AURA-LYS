import { Behandeling, BehandelingType } from "./types";

const behandelingen: Behandeling[] = [
  {
    id: 1,
    behandeling: BehandelingType.PEDICURE,
    naam: "ROSE QUARTZ",
    prijs: 45,
    duur: 45,
    beschrijving:
      "ontsmetten, knippen, vijlen, nagelriem, eelt, likdoorn, reinigen schimmelnagel, kloven, voetrème",
  },
  {
    id: 2,
    behandeling: BehandelingType.PEDICURE,
    naam: "CROWN CHAKRA",
    prijs: 105,
    duur: 90,
    beschrijving:
      "Voetonderzoek, ROSE QUARTZ behandeling, scrub, masker, voet-en onderbeenmassage",
  },
  {
    id: 3,
    behandeling: BehandelingType.PEDICURE,
    naam: "AURA LYS 11:11",
    prijs: 120,
    duur: 90,
    beschrijving:
      "Voetonderzoek, ROSE QUARTZ behandeling, masker, paraffine wax, voet-en onderbeenmassage",
  },
  {
    id: 4,
    behandeling: BehandelingType.PEDICURE,
    naam: "SELF LOVE",
    prijs: 15,
    duur: 0,
    beschrijving: "",
  },
  {
    id: 5,
    behandeling: BehandelingType.MASSAGE,
    naam: "MUNTU",
    prijs: 70,
    duur: 60,
    beschrijving: "Ontspanningsmassage",
  },

  {
    id: 6,
    behandeling: BehandelingType.LYMFEDRAINAGE,
    naam: "ANKH UDJA SENEB",
    prijs: 55,
    duur: 45,
    beschrijving:
      "oedeemtherapie voor: sterker immuunsysteem, cellulitis, vochtophopingen, koude handen en voeten, reuma, migraine, MS, bloedcirculatie problemen, spierpijn, minder stress,...",
  },
];
