export const incidents = {
  mens: [
    {
      headline: "Medewerker klikt op phishing-mail. Inloggegevens van drie collega's gestolen en misbruikt.",
      detail: "Een ogenschijnlijk legitieme e-mail van 'IT-support' leidde naar een nepinlogpagina. Drie accounts gecompromitteerd binnen een uur."
    },
    {
      headline: "CEO ontvangt nepfactuur die sprekend op een leverancier lijkt. €28.000 overgemaakt naar criminelen.",
      detail: "CEO-fraude: een e-mail met het exacte logo en taalgebruik van een echte leverancier, maar een ander IBAN. Niemand controleerde het telefonisch."
    },
    {
      headline: "Medewerker neemt bij vertrek klantdata mee op USB-stick. Drie maanden later duikt de data op online.",
      detail: "Geen exitgesprek over data, geen controle op USB-gebruik. De medewerker wist niet eens dat dit strafbaar was."
    },
    {
      headline: "Twee collega's delen wachtwoord met stagiair om hem te helpen. Het account wordt later misbruikt.",
      detail: "Wachtwoorden delen lijkt onschuldig maar maakt audits onmogelijk. Wie deed wat, wanneer? Niet meer te achterhalen."
    }
  ],
  proc: [
    {
      headline: "Ex-medewerker logt in op bedrijfsserver — acht maanden na zijn vertrek.",
      detail: "Geen offboarding-checklist. Zijn account stond nog actief. Hij had volledige toegang tot klantdata en financiële systemen."
    },
    {
      headline: "Externe leverancier exporteert volledige klantdatabase. Geen logging — niemand zag het.",
      detail: "De leverancier had meer toegang dan zijn werk vereiste. Least privilege was nooit geïmplementeerd. Het lek werd pas ontdekt toen data opdook op een forum."
    },
    {
      headline: "Datalek gemeld bij Autoriteit Persoonsgegevens — zes weken te laat. Boete: €175.000.",
      detail: "Onder de AVG moet een datalek binnen 72 uur worden gemeld. Het bedrijf had geen meldprocedure. Niemand wist wie verantwoordelijk was."
    },
    {
      headline: "Nieuwe medewerker krijgt dag één toegang tot alle systemen. Twee jaar later blijkt ze ook toegang te hebben tot systemen die irrelevant zijn voor haar functie.",
      detail: "Geen toegangsmatrix, geen periodieke review. Rechten stapelen zich op naarmate medewerkers langer in dienst zijn."
    }
  ],
  tech: [
    {
      headline: "Bedrijfswebsite drie dagen offline. Server draaide op software uit 2019, nooit bijgewerkt.",
      detail: "Een bekende kwetsbaarheid werd misbruikt die al 18 maanden gepatcht had kunnen zijn. Omzetverlies: geschat €40.000."
    },
    {
      headline: "Ransomware verspreidt zich in vier uur door het hele netwerk. Geen back-up beschikbaar.",
      detail: "Geen netwerksegmentatie, geen offline back-ups. Het bedrijf moest kiezen: betalen of opnieuw beginnen. Ze begonnen opnieuw. Het kostte vier maanden."
    },
    {
      headline: "Hackers komen binnen via RDP-verbinding zonder MFA. Eén gestolen wachtwoord was genoeg.",
      detail: "Remote Desktop Protocol zonder multi-factor authenticatie is een open deur. Het wachtwoord was buitgemaakt via een eerder datalek bij een andere dienst."
    },
    {
      headline: "Verouderd kassasysteem bevat bekende kwetsbaarheid. Klantbetalingen onderschept gedurende zes weken.",
      detail: "De leverancier van het kassasysteem had een patch uitgebracht. De update was nooit geïnstalleerd omdat 'het systeem toch werkte'."
    }
  ]
}

export const casusTips = {
  mens: "Controleer in jouw praktijkcasus: worden medewerkers getraind op phishing? Is er een clear desk policy? Weet iedereen wat te doen bij een verdachte e-mail?",
  proc: "Controleer in jouw praktijkcasus: bestaat er een offboarding-checklist? Heeft elke externe partij minimale toegang? Is er een meldprocedure voor datalekken (AVG)?",
  tech: "Controleer in jouw praktijkcasus: wanneer zijn systemen voor het laatst bijgewerkt? Zijn er offline back-ups? Is MFA ingeschakeld op alle externe toegang?"
}
