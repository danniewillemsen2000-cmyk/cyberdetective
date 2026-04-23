export const scenarios = [
  {
    id: 1,
    org: "Odido",
    year: "2023",
    country: "Nederland",
    sector: "Telecom",
    photoUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80",
    photoTreatment: "wide",
    bannerBg: "#0D1A2A",
    accentColor: "#00D4FF",
    intro: [
      "Het is een gewone dinsdagochtend in oktober 2023. Yasmine, klantenservicemedewerker bij Odido, krijgt om 09:14 een intern bericht: \"Systemen worden tijdelijk afgesloten.\" Ze denkt aan een routineupdate. Pas uren later begrijpt ze wat er werkelijk is gebeurd.",
      "Een aanvaller heeft zich via een externe IT-leverancier toegang verschaft tot het klantbeheersysteem. Die leverancier had toegang tot alles — namen, adressen, IBAN-nummers, paspoortgegevens. Van 6,3 miljoen mensen. Meer dan een derde van de Nederlandse bevolking."
    ],
    quote: "\"Ik begreep pas wat er mis was toen ik de brief van Odido in mijn mailbox zag. Mijn paspoortgegevens. Mijn IBAN. Op straat.\" — gedupeerde klant, RTL Nieuws",
    impactStats: [
      { value: "6,3M", label: "klanten getroffen", color: "red" },
      { value: "7+", label: "soorten persoonsgegevens gestolen", color: "amber" },
      { value: "€20M+", label: "geschatte schade", color: "red" },
      { value: "AVG", label: "meldplicht Autoriteit Persoonsgegevens", color: "amber" }
    ],
    aftermath: "Odido plaatste advertenties in landelijke kranten. De Autoriteit Persoonsgegevens startte een onderzoek. Criminelen gebruikten de gelekte data direct voor nieuwe phishingcampagnes op de 6,3 miljoen gedupeerden. De externe leverancier verloor zijn contract.",
    questions: [
      {
        step: "Probleem",
        question: "Wat is de kern van wat er misging bij Odido?",
        options: [
          "De website was drie dagen offline door de aanval",
          "Een externe leverancier had onbeperkte toegang tot klantdata — 6,3 miljoen records gestolen",
          "Een medewerker verkocht klantdata bewust aan criminelen",
          "Klanten gebruikten te zwakke wachtwoorden voor hun account"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 1,
        explanation: "De aanvaller drong niet binnen via Odido zelf, maar via een externe partij met toegang tot het klantbeheersysteem. Die partij had meer toegang dan strikt noodzakelijk, en die toegang werd niet gemonitord. Jouw beveiliging is zo sterk als die van je zwakste leverancier."
      },
      {
        step: "Oorzaak",
        question: "Op welke pijler lag de diepste oorzaak van dit lek?",
        options: [
          "Mens — een phishing-mail werd geopend door een medewerker",
          "Proces — de externe leverancier had te veel toegang zonder controle (least privilege niet toegepast)",
          "Technologie — verouderde serversoftware met bekende kwetsbaarheid",
          "Technologie — geen encryptie op de klantdatabase"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 2,
        explanation: "Het 'least privilege'-principe: geef iedereen alleen toegang tot wat strikt noodzakelijk is. De leverancier had toegang tot de volledige database terwijl dat voor zijn werk niet nodig was. En die toegang werd niet gelogd of gemonitord. Een procesfout — geen technisch defect."
      },
      {
        step: "CIA-principe",
        question: "Welk CIA-principe is hier het meest direct geschonden?",
        options: [
          "Availability — klanten konden Odido niet meer bereiken",
          "Integrity — klantgegevens zijn in het systeem aangepast",
          "Confidentiality — vertrouwelijke persoonsgegevens zijn in handen van onbevoegden",
          "Alle drie even zwaar"
        ],
        correctIndex: 2,
        category: "proc",
        weight: 1,
        explanation: "Schoolvoorbeeld van een Confidentiality-schending: gegevens die uitsluitend voor Odido en de klant bedoeld waren, zijn nu in handen van criminelen. IBAN-nummers, paspoortgegevens, adressen — allemaal vertrouwelijk, allemaal gelekt."
      },
      {
        step: "Gevolgen",
        question: "Welke drie soorten schade raakten zowel Odido als haar klanten?",
        options: [
          "Alleen financieel voor Odido — boetes van de Autoriteit Persoonsgegevens",
          "Reputatierisico voor Odido, identiteitsfraude-risico voor klanten, en juridische meldplicht onder de AVG",
          "Alleen operationeel — klantenservice lag tijdelijk stil",
          "Alleen klanten hadden last — Odido zelf had weinig schade"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 1,
        explanation: "Drie schadelagen: klanten lopen jaren later nog risico op identiteitsfraude met gelekte paspoortgegevens. Odido krijgt onderzoek van de AP en reputatieschade. En onder de AVG is een lek van deze omvang direct meldplichtig — met mogelijke boetes tot 4% van de wereldwijde jaaromzet."
      },
      {
        step: "Maatregel",
        question: "Welke maatregel had dit incident het beste kunnen voorkomen of beperken?",
        options: [
          "Alle externe leveranciers verbieden toegang tot systemen",
          "Least privilege-beleid: externe partijen krijgen minimale toegang met volledige logging en alerts bij afwijkend gedrag",
          "Alle klantdata versleutelen met een onkraakbaar algoritme",
          "Een betere firewall aanschaffen"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 2,
        explanation: "Least privilege + monitoring: de leverancier had alleen toegang tot wat hij voor zijn werk nodig had. En elke toegang werd gelogd, zodat abnormaal gedrag direct een alert triggert. Dit kost weinig maar maakt het verschil tussen een klein incident en een nationaal nieuwsverhaal."
      }
    ]
  },
  {
    id: 2,
    org: "KNVB",
    year: "2023",
    country: "Nederland",
    sector: "Sport / Non-profit",
    photoUrl: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=1600&q=80",
    photoTreatment: "banner",
    bannerBg: "#0A1A0A",
    accentColor: "#4ADE80",
    intro: [
      "1 april 2023. Geen grap. De IT-afdeling van de KNVB ziet om 07:23 de eerste alarmsignalen: bestanden onbereikbaar, systemen traag. Dan verschijnt op meerdere schermen dezelfde melding: \"Your network has been hacked. All data is encrypted.\"",
      "LockBit heeft zich maanden eerder al een weg naar binnen gewerkt — niet met brute kracht, maar geduldig. Wat ze hebben: paspoorten van spelers van het Nederlands elftal, salarisoverzichten, medische dossiers van sporters. Ze dreigen alles te publiceren tenzij er betaald wordt. De KNVB betaalt uiteindelijk circa 1 miljoen euro."
    ],
    quote: "\"Er is geen enkele garantie dat de informatie waarvoor losgeld is betaald ook echt weg is. Criminelen kunnen het later alsnog misbruiken.\" — Dave Maasland, CEO ESET Nederland",
    impactStats: [
      { value: "~€1M", label: "losgeld betaald aan LockBit", color: "red" },
      { value: "300GB", label: "data bedreigd met publicatie", color: "amber" },
      { value: "5 mnd", label: "tussen aanval en publieke mededeling", color: "amber" },
      { value: "Golf", label: "nieuwe aanvallen op NL-organisaties na betaling", color: "red" }
    ],
    aftermath: "De KNVB communiceerde pas vijf maanden na de aanval publiekelijk — via advertenties in het AD en De Telegraaf. Cybersecurity-experts waren unaniem: betalen stuurt een gevaarlijk signaal. In de maanden daarna steeg het aantal ransomware-aanvallen op Nederlandse organisaties zichtbaar.",
    questions: [
      {
        step: "Probleem",
        question: "Wat maakt de KNVB-aanval anders dan een gewone systeemstoring?",
        options: [
          "Geen verschil — systemen lagen even plat en werden hersteld",
          "Criminelen stalen data én dreigden die te publiceren: double extortion. Zelfs na betaling is er geen garantie",
          "Alleen de website was tijdelijk offline",
          "Een kleine hoeveelheid data die snel kon worden gewist"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 1,
        explanation: "LockBit gebruikte double extortion: eerst data stelen, dan systemen versleutelen. Twee pressiemiddelen tegelijk. Zelfs als je betaalt voor ontsleuteling, zijn de gestolen bestanden nog steeds in handen van criminelen. De schade is mogelijk permanent."
      },
      {
        step: "Oorzaak",
        question: "Wat leert dit incident over hoe je naar oorzaken van een aanval moet kijken?",
        options: [
          "Er is altijd één duidelijke oorzaak — hier was het een phishing-mail",
          "LockBit combineert typisch meerdere zwaktes: phishing én onbeveiligde externe toegang. Alle drie pijlers kunnen tegelijk kwetsbaar zijn",
          "Het was uitsluitend een technisch VPN-probleem",
          "Het was uitsluitend menselijke fout"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 2,
        explanation: "Ransomware-organisaties scannen systematisch op zwaktes. Ze komen binnen via phishing (Mens), onbeveiligde RDP/VPN zonder MFA (Tech), of een ontbrekend toegangsbeleid (Proc). Je moet álle drie pijlers afdekken — één gat is genoeg."
      },
      {
        step: "CIA-principe",
        question: "Welke CIA-principes zijn geschonden bij de KNVB?",
        options: [
          "Alleen Availability — systemen waren vergrendeld",
          "Alleen Confidentiality — data is gestolen",
          "Zowel Confidentiality (data gestolen) als Availability (systemen vergrendeld)",
          "Integrity — data is aangepast in de systemen"
        ],
        correctIndex: 2,
        category: "tech",
        weight: 1,
        explanation: "Ransomware raakt altijd minstens twee CIA-principes: Availability (systemen vergrendeld) én Confidentiality (gevoelige data gestolen en dreigt gepubliceerd). Je kunt systemen herstellen via back-ups, maar gestolen data blijft buiten je controle."
      },
      {
        step: "Gevolgen",
        question: "Waarom was het betalen van losgeld schadelijk voor de samenleving als geheel?",
        options: [
          "Het had geen bredere impact — het was een probleem van de KNVB zelf",
          "Betalen beloont criminelen en signaleert dat NL-organisaties capituleren, wat meer aanvallen uitlokt op andere Nederlandse bedrijven",
          "Alleen de KNVB-leden waren de dupe",
          "Het losgeld ging rechtstreeks naar de Nederlandse schatkist"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 1,
        explanation: "Ransomware is een verdienmodel. Als organisaties betalen, is het lucratief. Als bekende Nederlandse organisaties betalen, is Nederland een aantrekkelijk doelwit. In de maanden na de KNVB-betaling stegen ransomware-aanvallen op Nederlandse bedrijven zichtbaar."
      },
      {
        step: "Maatregel",
        question: "Welke combinatie had de impact het sterkst beperkt?",
        options: [
          "Betere antivirussoftware en een sterker wachtwoordbeleid",
          "MFA op alle externe toegang + offline back-ups op aparte locatie + vooraf opgesteld incident response plan",
          "Alle externe toegang tot systemen permanent blokkeren",
          "Een cyberverzekering afsluiten zodat schade vergoed wordt"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 2,
        explanation: "Drie lagen: MFA zodat criminelen niet inloggen met alleen een gestolen wachtwoord. Offline back-ups zodat je herstelt zonder losgeld te betalen. En een incident response plan zodat je bij een aanval een protocol volgt, niet improviseert."
      }
    ]
  },
  {
    id: 3,
    org: "MediaMarkt",
    year: "2021",
    country: "Nederland / Europa",
    sector: "Retail / Beursgenoteerd",
    photoUrl: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=1600&q=80",
    photoTreatment: "full",
    bannerBg: "#1A0A0A",
    accentColor: "#FF4444",
    intro: [
      "Zondag 7 november 2021, 02:15 uur. Ransomware van hackersgroep Hive verspreidt zich van server naar server — duizenden computers versleuteld in minuten. Wanneer de eerste winkelmanagers maandagochtend hun systemen opstarten, is het al te laat.",
      "Op elke kassacomputer dezelfde tekst: \"Your network has been hacked.\" Het is drie weken voor Black Friday. MediaMarkt — 1.000 winkels in 13 landen — kan geen bestellingen ophalen, geen retourzendingen verwerken. De eis: 43 miljoen euro in Bitcoin. Nu."
    ],
    quote: "\"Het allerbelangrijkste zijn onze klanten. Na uitgebreid onderzoek kunnen we zeggen dat er geen klantgegevens zijn gestolen.\" — woordvoerder MediaMarkt. Maar de operationele schade was al enorm.",
    impactStats: [
      { value: "€43M", label: "losgeld geëist door Hive", color: "red" },
      { value: "3.100+", label: "servers versleuteld", color: "amber" },
      { value: "13", label: "Europese landen getroffen", color: "amber" },
      { value: "Black Friday", label: "drukste periode, winkels half plat", color: "red" }
    ],
    aftermath: "MediaMarkt heeft nooit bevestigd of losgeld is betaald. Herstelkosten liepen in de miljoenen. Aandeelhouders moesten via een verplichte beursmededeling worden geïnformeerd — de koers daalde direct. Hive werd in januari 2023 opgerold door de FBI en Europol.",
    questions: [
      {
        step: "Probleem",
        question: "Wat maakt dit incident bijzonder voor een beursgenoteerd bedrijf?",
        options: [
          "Beursgenoteerde bedrijven worden nooit aangevallen — dit was een uitzondering",
          "De aanval raakte de complete winkeloperatie én moest wettelijk worden gerapporteerd aan aandeelhouders, met directe koersdaling",
          "Puur een IT-probleem zonder zakelijke gevolgen",
          "Alleen de Nederlandse vestigingen hadden hinder"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 1,
        explanation: "Voor een beursgenoteerd bedrijf heeft een cyberaanval drie verplichtingen tegelijk: operationeel herstel, klantcommunicatie, én een beursmededeling zodra de aanval materieel is. Beleggers reageerden direct — de koers daalde. Cybersecurity is een boardroom-onderwerp, niet alleen een IT-kwestie."
      },
      {
        step: "Oorzaak",
        question: "Hoe dringt een groep als Hive een groot bedrijf als MediaMarkt binnen?",
        options: [
          "Via een kwetsbaarheid in de kassasoftware van de winkels",
          "Via phishing-mails of onbeveiligde RDP-verbindingen — Hive's bekende ingangspunten (Mens + Technologie)",
          "Uitsluitend door een insider die bewust saboteerde",
          "Via de MediaMarkt-app op klanttelefoons"
        ],
        correctIndex: 1,
        category: "mens",
        weight: 2,
        explanation: "Hive combineert twee routes: phishing (medewerker klikt op malafide link) én RDP-aanvallen (inbreken via remote desktop zonder MFA). Goed beveiligd beschermt niet als één medewerker op de verkeerde link klikt of één systeem niet is bijgewerkt."
      },
      {
        step: "CIA-principe",
        question: "Welk CIA-principe staat centraal bij deze aanval?",
        options: [
          "Confidentiality — klantdata is gestolen",
          "Integrity — productprijzen zijn door de aanvallers aangepast",
          "Availability — systemen en data waren volledig onbeschikbaar",
          "Alle drie in gelijke mate"
        ],
        correctIndex: 2,
        category: "tech",
        weight: 1,
        explanation: "MediaMarkt bevestigde dat er geen klantdata was gestolen. De systemen waren versleuteld en onbeschikbaar — duizenden servers plat. Availability was volledig gecompromitteerd. Dit is het primaire wapen van ransomware: niet stelen of aanpassen, maar blokkeren."
      },
      {
        step: "Gevolgen",
        question: "Welke drie schadetypen ervaart elk groot bedrijf bij een ransomware-aanval?",
        options: [
          "Alleen financieel door het losgeld",
          "Operationeel (processen stilgelegd), financieel (omzetverlies + herstelkosten) en reputationeel/juridisch (beursmededeling, klantvertrouwen)",
          "Alleen reputationeel — de pers schrijft erover",
          "Alleen intern — medewerkers konden tijdelijk niet werken"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 1,
        explanation: "De driehoek van schade: operationeel (winkels deels onbruikbaar, drie weken voor Black Friday), financieel (omzetverlies + herstelkosten IT), en reputationeel/juridisch (beursmededeling verplicht, aandeelhoudersdruk). Alle drie tegelijk, terwijl de klok tikt."
      },
      {
        step: "Maatregel",
        question: "Welke maatregel had de schaal van de aanval het sterkst beperkt?",
        options: [
          "Een betere antivirusoplossing op alle kassacomputers",
          "Netwerksegmentatie: systemen in aparte compartimenten zodat ransomware zich niet door het hele netwerk verspreidt, gecombineerd met offline back-ups",
          "Alle computers uitschakelen zodra er een verdacht signaal is",
          "Alle data opslaan in de cloud zodat lokale servers niet aangevallen kunnen worden"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 2,
        explanation: "Netwerksegmentatie: als systemen in aparte compartimenten zitten, kan ransomware die in één segment binnenkomt zich niet verspreiden naar de rest. Combineer met offline back-ups, en je kunt herstellen zonder losgeld te betalen — ongeacht hoe groot de aanvaller is."
      }
    ]
  },
  {
    id: 4,
    org: "NHS",
    year: "2017",
    country: "Verenigd Koninkrijk",
    sector: "Zorg / Overheid",
    photoUrl: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1600&q=80",
    photoTreatment: "full",
    bannerBg: "#0A0A1A",
    accentColor: "#C084FC",
    intro: [
      "Vrijdag 12 mei 2017, 09:30 uur. Een verpleegkundige loopt naar een computer om het dossier te openen van een patiënt die over twintig minuten geopereerd moet worden. Het scherm is zwart. Een rood kader. Blokletter: \"Oops, your files have been encrypted.\"",
      "Binnen vier uur liggen 80 ziekenhuizen plat. Chirurgen zien hun schermen bevriezen. Ambulances worden omgeleid. Patiënten die die ochtend zijn opgenomen voor spoedoperaties worden naar huis gestuurd. De ironie is vernietigend: de patch die WannaCry had gestopt was al twee maanden beschikbaar. De NHS had het nooit geïnstalleerd."
    ],
    quote: "\"Wij moesten patiënten wegsturen voor electieve operaties. Mensen die weken hadden gewacht. Dat is de menselijke prijs van een ongepatcht systeem.\" — NHS-chirurg, The Guardian",
    impactStats: [
      { value: "80+", label: "ziekenhuizen en zorginstellingen getroffen", color: "red" },
      { value: "19.000+", label: "afspraken geannuleerd", color: "amber" },
      { value: "£92M", label: "totale schade voor de NHS", color: "red" },
      { value: "2 mnd", label: "beschikbare patch die niet was geïnstalleerd", color: "amber" }
    ],
    aftermath: "Een 22-jarige Britse beveiliger ontdekte per ongeluk een kill switch in de WannaCry-code en stopte de verspreiding — maar de schade was al gedaan. Het Britse parlement startte een onderzoek. Conclusie: \"volledig vermijdbaar.\" Microsoft bracht alsnog een noodpatch uit voor Windows XP.",
    questions: [
      {
        step: "Probleem",
        question: "Wat maakt dit incident fundamenteel anders dan een aanval op een retailer?",
        options: [
          "Er is geen verschil — een cyberaanval is altijd even erg",
          "Mensenlevens kwamen direct in gevaar: operaties afgeblazen, ambulances omgeleid, urgente zorg onmogelijk gemaakt",
          "Het was minder erg omdat ziekenhuizen meer geld hebben voor herstel",
          "Alleen de administratie lag plat, zorgverlening ging gewoon door"
        ],
        correctIndex: 1,
        category: "tech",
        weight: 1,
        explanation: "Een afgeblazen operatie, een ambulance die de verkeerde kant op rijdt, een arts die het dossier van een bewusteloze patiënt niet kan openen — dat zijn geen abstracte gevolgen. Cybersecurity in de zorg is geen IT-vraagstuk. Het is een ethische verplichting."
      },
      {
        step: "Oorzaak",
        question: "Wat was de directe oorzaak van de catastrofale omvang bij de NHS?",
        options: [
          "Een medewerker klikte op een phishing-mail met WannaCry",
          "Duizenden NHS-computers draaiden op Windows XP zonder updates — een patch die het lek dichtte was al twee maanden beschikbaar maar niet geïnstalleerd",
          "Een leverancier had opzettelijk malware geïnstalleerd",
          "De NHS had bewust geen antivirussoftware aangeschaft"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 2,
        explanation: "De patch was beschikbaar op 14 maart 2017. WannaCry sloeg toe op 12 mei. Twee maanden. De NHS had duizenden systemen op Windows XP — een OS zonder beveiligingsupdates — en geen actief patchbeleid. Technologie + Proces. Volledig vermijdbaar."
      },
      {
        step: "CIA-principe",
        question: "Welk CIA-principe staat centraal, en waarom extra ernstig in de zorg?",
        options: [
          "Confidentiality — patiëntdata is gestolen door de aanvallers",
          "Integrity — medische dossiers zijn aangepast door de aanvallers",
          "Availability — systemen onbeschikbaar, waardoor zorgverlening onmogelijk werd",
          "Integrity en Confidentiality zijn even zwaar als Availability"
        ],
        correctIndex: 2,
        category: "tech",
        weight: 1,
        explanation: "Artsen konden de dossiers niet openen die ze nodig hadden voor veilige zorg. In de meeste sectoren betekent een plat systeem: gederfde omzet. In de zorg: mensen die geen zorg krijgen. Availability is in de zorg een levenskwestie."
      },
      {
        step: "Gevolgen",
        question: "Wat concludeerde het officiële Britse onderzoek na de aanval?",
        options: [
          "De aanval was onvermijdelijk — zelfs de beste beveiliging had dit niet gestopt",
          "De aanval was 'volledig vermijdbaar' met elementaire digitale hygiëne zoals het patchen van bekende kwetsbaarheden",
          "De NHS was een uitzonderlijk slecht beveiligd systeem — andere ziekenhuizen hadden geen last",
          "Het onderzoek concludeerde dat er niemand verantwoordelijk was"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 1,
        explanation: "Het parlementaire onderzoek was hard: 'volledig vermijdbaar.' £92 miljoen schade, 19.000 afspraken geannuleerd, mensenlevens op het spel — voor een beveiligingsupdate die twee maanden beschikbaar was. Basismaatregelen zijn niet optioneel."
      },
      {
        step: "Maatregel",
        question: "Welke maatregel had de NHS-aanval volledig kunnen voorkomen?",
        options: [
          "Betere firewalls en geavanceerde detectiesoftware",
          "Actief patchbeleid: bekende beveiligingsupdates worden binnen een vaste termijn op alle systemen geïnstalleerd, gecombineerd met uitfasering van verouderde software",
          "Alle systemen offline halen en alleen met papieren dossiers werken",
          "Een cyberverzekering die de schade vergoedt"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 2,
        explanation: "De simpelste maatregel is ook de krachtigste: zorg dat bekende kwetsbaarheden worden gedicht. Een actief patchbeleid met een vaste deadline voor beveiligingsupdates had WannaCry gestopt. Geen rocket science. Discipline en prioriteit."
      }
    ]
  },
  {
    id: 5,
    org: "Sony Pictures",
    year: "2014",
    country: "Verenigde Staten",
    sector: "Entertainment / Beursgenoteerd",
    photoUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&q=80",
    photoTreatment: "wide",
    bannerBg: "#1A1208",
    accentColor: "#FCD34D",
    intro: [
      "25 november 2014, maandagochtend. Medewerkers van Sony Pictures zien op hun schermen een bloedend skelet met de tekst \"Hacked By #GOP — Guardians of Peace.\" Alle bestanden weg. Computers onbruikbaar.",
      "Maar dit is pas het begin. In de weken daarna publiceert de aanvaller — later gelinkt aan Noord-Korea — 100 gigabyte intern materiaal: vijf onuitgebrachte films, de salarisadministratie van alle 6.800 medewerkers, privé-e-mails van topmanagers met kwetsende opmerkingen over acteurs, en burgerservicenummers van 47.000 medewerkers. Er is geen terugdraaien. Wat op internet staat, blijft op internet."
    ],
    quote: "\"Zelfs als we alles morgen zouden herstellen — de e-mails die zijn uitgelekt, de mensen die zijn vernederd — dat is permanent.\" — anonieme Sony-medewerker, Variety",
    impactStats: [
      { value: "100GB", label: "intern materiaal gepubliceerd op internet", color: "red" },
      { value: "47.000", label: "BSN-nummers van medewerkers gelekt", color: "amber" },
      { value: "5", label: "onuitgebrachte films gestolen en online gezet", color: "amber" },
      { value: "$35M+", label: "directe schade en herstelkosten", color: "red" }
    ],
    aftermath: "CEO Amy Pascal trad af na het uitlekken van haar privé-e-mails. Medewerkers spanden een massale rechtszaak aan. De VS legde sancties op aan Noord-Korea. Forensisch onderzoek vond intern een bestand genaamd 'Passwords.xlsx' gevuld met honderden wachtwoorden in plaintext.",
    questions: [
      {
        step: "Probleem",
        question: "Wat maakt de Sony-hack fundamenteel anders dan een ransomware-aanval?",
        options: [
          "Er is geen verschil — beide zijn cyberaanvallen met vergelijkbare schade",
          "De aanvallers publiceerden de data bewust als wapen. Technisch herstel lost niets op — gelekte privécommunicatie is permanent openbaar",
          "Sony had betere back-ups dus was herstel makkelijker",
          "De aanval was minder erg omdat het om entertainmentdata ging"
        ],
        correctIndex: 1,
        category: "mens",
        weight: 1,
        explanation: "Een versleuteld systeem herstel je. Een gelekte e-mail neem je niet meer terug. De 47.000 BSN-nummers die op het internet staan, staan er over tien jaar nog. Data die gepubliceerd is, is voor altijd gepubliceerd."
      },
      {
        step: "Oorzaak",
        question: "Welke interne kwetsbaarheid maakte de omvang van de Sony-hack mogelijk?",
        options: [
          "Sony had geen antivirussoftware op haar computers",
          "Wachtwoorden opgeslagen in bestanden als 'Passwords.xlsx', en slecht gesegmenteerde netwerken zodat een aanvaller vrijelijk kon bewegen (Mens + Proces)",
          "De aanval was zo geavanceerd dat geen enkele beveiliging het had gestopt",
          "Een externe leverancier had een backdoor geplaatst"
        ],
        correctIndex: 1,
        category: "mens",
        weight: 2,
        explanation: "Forensisch onderzoekers vonden een Word-document met de naam 'Passwords' gevuld met honderden inloggegevens. Combineer dit met een plat netwerk zonder segmentatie — een aanvaller die eenmaal binnen is, kan de complete interne structuur doorzoeken. Basale Mens + Proces fouten."
      },
      {
        step: "CIA-principe",
        question: "Welk CIA-principe domineerde de schade bij Sony?",
        options: [
          "Availability — systemen waren weken platgelegd",
          "Integrity — films werden aangepast voor publicatie",
          "Confidentiality — 100GB vertrouwelijke communicatie en persoonsdata permanent gepubliceerd",
          "Alle drie even zwaar"
        ],
        correctIndex: 2,
        category: "mens",
        weight: 1,
        explanation: "Systemen kun je herstellen. Confidentiality kun je niet herstellen als data eenmaal gepubliceerd is. 100GB vertrouwelijke communicatie, salarissen en BSN-nummers zijn permanent openbaar. Dat maakt Confidentiality hier de zwaarste en meest permanente schade."
      },
      {
        step: "Gevolgen",
        question: "Welk type gevolg raakte individuele medewerkers het hardst?",
        options: [
          "Financieel — medewerkers verloren hun bonus dat jaar",
          "Permanent privacyverlies: BSN-nummers, salarissen en medische data van 47.000 mensen zijn openbaar — iets waar zij zelf nooit voor kozen",
          "Reputationeel — medewerkers werden geassocieerd met een gehackt bedrijf",
          "Operationeel — medewerkers konden tijdelijk niet werken"
        ],
        correctIndex: 1,
        category: "mens",
        weight: 1,
        explanation: "47.000 mensen zagen hun BSN-nummer, salaris en medische gegevens online verschijnen. Dit is precies waarom de AVG en de meldplicht datalekken bestaan: individuen hebben het recht te weten wanneer hun data is uitgelekt, zodat ze zichzelf kunnen beschermen."
      },
      {
        step: "Maatregel",
        question: "Welke combinatie had de omvang van de schade het sterkst beperkt?",
        options: [
          "Betere antivirussoftware en sterker wachtwoordbeleid voor managers",
          "Encryptie van gevoelige bestanden + netwerksegmentatie + zero trust (niets intern is standaard vertrouwd)",
          "Alle interne communicatie verbieden en alleen telefonisch communiceren",
          "Een beter crisismanagement-team inhuren"
        ],
        correctIndex: 1,
        category: "mens",
        weight: 2,
        explanation: "Drie lagen: encryptie zodat gestolen bestanden onleesbaar zijn. Netwerksegmentatie zodat een aanvaller niet het hele netwerk kan doorzoeken. Zero trust zodat intern vertrouwen niet vanzelfsprekend is. Een bestand genaamd 'Passwords.xlsx' had nooit mogen bestaan."
      }
    ]
  },
  {
    id: 6,
    org: "Jaguar Land Rover",
    year: "2021",
    country: "Verenigd Koninkrijk",
    sector: "Productie / Automotive",
    photoUrl: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1600&q=80",
    photoTreatment: "banner",
    bannerBg: "#0A0A0A",
    accentColor: "#A78BFA",
    intro: [
      "Stel je voor: je werkt tien jaar bij een autoproducent. Je kent de systemen, de wachtwoorden, de mappenstructuur. Je weet precies waar de meest waardevolle bestanden staan — ontwerptekeningen voor een model dat pas over drie jaar uitkomt, broncode van rijhulpsystemen.",
      "Dan verlaat je het bedrijf. Maar niemand heeft je digitale toegang ingetrokken. In 2021 worden vertrouwelijke JLR-bestanden aangeboden op het darkweb. Het forensisch onderzoek wijst naar een voormalig IT-medewerker. Iemand die al niet meer in dienst was. Iemand wiens toegang nooit was geblokkeerd."
    ],
    quote: "\"Als jouw ontwerpen op het darkweb staan, heeft een concurrent ze misschien al. Je weet het niet. Je kunt het niet bewijzen. En je kunt het niet terugdraaien.\" — automotive security-expert, Autocar",
    impactStats: [
      { value: "Jaren", label: "R&D-investering mogelijk gecompromitteerd", color: "red" },
      { value: "Darkweb", label: "vertrouwelijke ontwerpen en broncode aangeboden", color: "amber" },
      { value: "Ex-medewerker", label: "toegang nooit ingetrokken na vertrek", color: "amber" },
      { value: "Onzichtbaar", label: "schade pas zichtbaar over jaren", color: "red" }
    ],
    aftermath: "JLR deed aangifte en implementeerde een verplichte offboarding-checklist. Toegangsrechten worden nu automatisch ingetrokken op de laatste werkdag. Het incident leidde tot branchebreed debat over IP-bescherming in de automotive sector.",
    questions: [
      {
        step: "Probleem",
        question: "Wat maakt IP-diefstal gevaarlijker dan een klantdatalek voor een productiebedrijf?",
        options: [
          "IP-diefstal is minder erg — het gaat niet om persoonsgegevens",
          "Gestolen ontwerpen vertegenwoordigen jaren R&D. Concurrenten kopiëren producten zonder ontwikkelkosten — een strategisch voordeel dat je nooit volledig terugwint",
          "Productiebedrijven verzekeren hun IP altijd, dus de schade is gedekt",
          "IP-diefstal heeft alleen gevolgen als de gestolen data direct wordt misbruikt"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 1,
        explanation: "IP-diefstal heeft strategische, onzichtbare schade. Als een concurrent jouw ontwerp heeft, weet je dat pas als zij het product lanceren — soms jaren later. De R&D-investering voor één automodel kan oplopen tot miljarden. Het concurrentievoordeel kan permanent verdwijnen."
      },
      {
        step: "Oorzaak",
        question: "Op welke pijler ligt de directe oorzaak van dit incident?",
        options: [
          "Technologie — verouderde systemen met bekende kwetsbaarheden",
          "Mens — de medewerker had slechte intenties en dat had HR moeten signaleren",
          "Proces — er was geen offboarding-procedure die toegangsrechten introk bij vertrek",
          "Alle drie in gelijke mate"
        ],
        correctIndex: 2,
        category: "proc",
        weight: 2,
        explanation: "Een zuivere procesfout. Geen geavanceerde hack, geen technisch defect. Een medewerker verlaat het bedrijf en niemand voert de stap uit: 'Trek alle digitale toegang in.' Geen kwaadaardig genie nodig. Alleen het ontbreken van een procedure die op de laatste werkdag wordt uitgevoerd."
      },
      {
        step: "CIA-principe",
        question: "Welk CIA-principe is hier geschonden?",
        options: [
          "Availability — productiesystemen lagen tijdelijk stil",
          "Integrity — ontwerptekeningen zijn aangepast in de systemen",
          "Confidentiality — vertrouwelijke bedrijfsdocumenten zijn in handen van onbevoegden",
          "Alle drie in gelijke mate"
        ],
        correctIndex: 2,
        category: "proc",
        weight: 1,
        explanation: "Confidentiality-schending: vertrouwelijke interne documenten bestemd voor intern gebruik staan nu op het darkweb. Geen systeemstopping, geen aangepaste data — alleen het vertrouwelijke karakter permanent gecompromitteerd. Maar de gevolgen zijn enorm."
      },
      {
        step: "Gevolgen",
        question: "Wat is het meest specifieke langetermijnrisico van IP-diefstal?",
        options: [
          "Een boete van de Autoriteit Persoonsgegevens",
          "Verlies van concurrentievoordeel: concurrenten ontwikkelen producten op basis van gestolen kennis zonder de R&D-kosten",
          "Alleen reputatierisico — klanten kopen minder auto's",
          "Alleen operationeel — de fabriek sluit even voor onderzoek"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 1,
        explanation: "Het gevaar: je weet niet of een concurrent jouw ontwerpen al heeft. Als het vijf jaar later zichtbaar is in een concurrerend product, is de juridische bewijslast enorm. IP-diefstal is de meest stille en meest permanente schade die een productiebedrijf kan lijden."
      },
      {
        step: "Maatregel",
        question: "Welke maatregel had dit incident direct kunnen voorkomen?",
        options: [
          "Betere antivirussoftware en een sterkere firewall",
          "Strikte offboarding-procedure: op de laatste werkdag alle toegangsrechten ingetrokken en gecontroleerd via een verplichte checklist",
          "Alle documenten printen en digitale versies verwijderen",
          "Medewerkers laten tekenen dat ze geen data meenemen bij vertrek"
        ],
        correctIndex: 1,
        category: "proc",
        weight: 2,
        explanation: "Een getekende verklaring helpt juridisch maar voorkomt het lek niet. Wat wél werkt: een verplichte offboarding-checklist op de laatste werkdag. Elke account, elk certificaat, elke VPN-toegang ingetrokken. Gecontroleerd. Gedocumenteerd. Dit kost 30 minuten en had miljoenen aan schade voorkomen."
      }
    ]
  }
]
