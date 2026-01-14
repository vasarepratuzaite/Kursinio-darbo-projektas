/* ===================== KLAUSIMAI ===================== */
const questions = [
      { q: "Kas yra REXX?", answers: ["A) Operacinė sistema", "B) Programavimo kalba", "C) Tekstų redaktorius"], correct: 1 },
        { q: "Kodėl REXX laikomas lengvai suprantamu?", answers: ["A) Naudoja prasmingus anglų kalbos žodžius", "B) Reikalauja išankstinio kodo kompiliavimo", "C) Yra sudėtingesnis nei kitos kalbos"], correct: 0 },
        { q: "Kokioje aplinkoje gali būti vykdomi REXX skriptai?", answers: ["A) Tik Windows operacinėje sistemoje", "B) Tik Linux sistemose", "C) TSO/E ir MVS aplinkose"], correct: 2 },
        { q: "Kokia yra pagrindinė REXX funkcija TSO/E aplinkoje?", answers: ["A) Kompiuterinių žaidimų kūrimas", "B) Naudotojų sąsajos dizainas", "C) Automatinis komandų vykdymas"], correct: 2 },
        { q: "Kokia yra viena iš pagrindinių REXX savybių?", answers: ["A) Privalomas kodo formatavimas", "B) Laisvas kodavimo formatas", "C) Reikia iš anksto apibrėžti kintamuosius"], correct: 1 },
        { q: "Kaip REXX padeda aptikti klaidas programoje?", answers: ["A) Automatiškai jas ištaiso", "B) Rodo klaidų pranešimus ir turi TRACE komandą", "C) Nekontroliuoja klaidų"], correct: 1 },
        { q: "Kokios komandos naudojamos REXX kalboje?", answers: ["A) PULL, SAY, IF… THEN… ELSE…", "B) SELECT, INSERT, UPDATE", "C) PRINT, SCAN, EXPORT"], correct: 0 },
        { q: "Kuo REXX skiriasi nuo žemesnio lygio programavimo kalbų?", answers: ["A) Naudoja žmogiškai suprantamus žodžius", "B) Reikalauja sudėtingų operacijų su atmintimi", "C) Yra parašytas tik dvejetainiu kodu"], correct: 0 },
        { q: "Kam skirtos REXX įmontuotos funkcijos?", answers: ["A) Tik grafikai piešti", "B) Tekstų apdorojimui, formatavimui ir skaičiavimams", "C) Tik duomenų bazėms valdyti"], correct: 1 },
        { q: "Kaip REXX gali iškviesti UNIX sistemų paslaugas?", answers: ["A) Naudojant syscall komandas", "B) Per grafinę naudotojo sąsają", "C) Nenaudojant jokių papildomų komandų"], correct: 0 },
        { q: "Kas yra REXX exec?", answers: ["A) Duomenų bazė", "B) Programavimo kalbos kompiliatorius", "C) REXX programos vykdomasis failas"], correct: 2 },
        { q: "Koks pagrindinis PDS naudojimo privalumas REXX aplinkoje?", answers: ["A) Leidžia saugoti kelis exec failus viename rinkinyje", "B) Automatiškai vykdo programas", "C) Kompiliuoja REXX exec"], correct: 0 },
        { q: "Kaip pradėti REXX programą, kad būtų užtikrintas suderinamumas su CLIST?", answers: ["A) Pradėti nuo komandų sekos", "B) Pradėti nuo komentarų, kuriuose yra žodis „REXX“", "C) Nurodyti exec pavadinimą"], correct: 1 },
        { q: "Kokia REXX komanda naudojama vartotojo įvesties gavimui?", answers: ["A) INPUT", "B) GET", "C) PULL"], correct: 2 },
        { q: "Kaip REXX programoje galima išvesti tekstą ekrane?", answers: ["A) OUTPUT", "B) SAY", "C) PRINT"], correct: 1 },
        { q: "Kaip teisingai užrašyti komentarą REXX kalboje?", answers: ["A) // komentaras", "B) Nėra teisingo atsakymo", "C) # komentaras"], correct: 1 },
        { q: "Kaip REXX nurodo kintamojo priskyrimą?", answers: ["A) SET", "B) =", "C) VAR"], correct: 1 },
        { q: "Kokia yra REXX programų vykdymo aplinka z/OS?", answers: ["A) Windows", "B) Linux", "C) TSO/E"], correct: 2 },
        { q: "Kaip REXX leidžia tęsti komandą kitoje eilutėje?", answers: ["A) Su kableliu (,)", "B) Su tašku (.)", "C) Su kabliataškiu (;)"], correct: 0 },
        { q: "Kokia komanda leidžia nutraukti REXX programos vykdymą?", answers: ["A) STOP", "B) QUIT", "C) EXIT"], correct: 2 },
        { q: "Kaip apsaugoti tekstą nuo automatinio vertimo į didžiąsias raides REXX kalboje?", answers: ["A) Naudojant kabutes", "B) Naudojant kablelį", "C) Naudojant tašką"], correct: 0 },
        { q: "Kokia komanda skirta ciklui atlikti REXX kalboje?", answers: ["A) LOOP", "B) REPEAT", "C) DO"], correct: 2 },
        { q: "Kaip galima vykdyti REXX exec z/OS sistemoje?", answers: ["A) Tik rankiniu būdu", "B) Naudojant EXEC komandą", "C) Tik automatiškai"], correct: 1 },
        { q: "Koks simbolis naudojamas kintamųjų reikšmėms sujungti be tarpų?", answers: ["A) ;", "B) ||", "C) ,"], correct: 1 },
        { q: "Koks yra REXX kodo pabaigos žymėjimas?", answers: ["A) STOP", "B) END", "C) CLOSE"], correct: 1 },
        { q: "Kaip perduoti argumentus REXX exec?", answers: ["A) Naudojant ARG komandą", "B) Naudojant INPUT", "C) Naudojant SET"], correct: 0 },
        { q: "Kas yra SIGNAL komanda REXX kalboje?", answers: ["A) Vykdo pakartotines operacijas", "B) Pereina į nurodytą žymą", "C) Nutraukia programą"], correct: 1 },
        { q: "Kokie yra penki REXX komandų tipai?", answers: ["A) Duomenų, funkcijų, klaidų, vykdymo, nutraukimo", "B) Raktiniai žodžiai, priskyrimai, etiketės, null, komandos", "C) Sąlyginiai, ciklai, vykdomieji, apdorojimo, nutraukimo"], correct: 1 },
        { q: "Kas yra TSO/E aplinka?", answers: ["A) Teksto redaktorius", "B) Komandinės eilutės aplinka z/OS", "C) Programavimo kalbos interpretatorius"], correct: 1 },
        { q: "Kas yra ISPF?", answers: ["A) Integruota sistema programų valdymui", "B) Komandų eilutė", "C) Duomenų bazė"], correct: 0 },
        { q: "Kokia komanda leidžia paskirti duomenų rinkinį REXX programai?", answers: ["A) LINK", "B) ALLOCATE", "C) OPEN"], correct: 1 },
        { q: "Kas yra SYSEXEC?", answers: ["A) Komandos vykdymo aplinka", "B) Sistemos failas REXX exec saugojimui", "C) Operacinė sistema"], correct: 1 },
        { q: "Kaip REXX vykdo sąlygines išraiškas?", answers: ["A) IF...THEN...ELSE", "B) SWITCH", "C) CASE"], correct: 0 },
        { q: "Koks yra TSO/E naudojamas komandos žymėjimas?", answers: ["A) /", "B) \\", "C) READY"], correct: 2 },
        { q: "Kaip galima išvengti papildomo tarpo tarp dviejų sujungiamų eilučių?", answers: ["A) Naudojant kablelį", "B) Naudojant dvigubą brūkšnį (||)", "C) Naudojant kabliataškį"], correct: 1 },
        { q: "Kas nutinka, jei REXX programa susiduria su klaida?", answers: ["A) Vykdymas sustoja ir pateikiamas klaidos pranešimas", "B) Programa automatiškai pataiso klaidą", "C) Programa tęsiasi be klaidos"], correct: 0 },
        { q: "Kokia komanda naudojama REXX programai vykdyti ISPF aplinkoje?", answers: ["A) RUN", "B) EXEC", "C) START"], correct: 1 },
        { q: "Kaip REXX nurodo duomenų perdavimą tarp exec ir vartotojo?", answers: ["A) PERMIT", "B) PULL ir ARG", "C) SEND"], correct: 1 },
        { q: "Kokia komanda naudojama REXX ciklo užbaigimui?", answers: ["A) LOOP", "B) END", "C) STOP"], correct: 1 },
        { q: "Kaip nurodyti kintamąjį REXX kalboje?", answers: ["A) Pradėti su $ simboliu", "B) Naudoti tiesioginį priskyrimą (=)", "C) Naudoti VAR raktinį žodį"], correct: 1 },
        { q: "Kaip teisingai išvesti tekstą su kintamuoju?", answers: ["A) SAY 'Kintamasis yra' kintamasis", "B) PRINT kintamasis", "C) OUTPUT (kintamasis)"], correct: 0 },
        { q: "Kaip REXX galima įtraukti komentarą keliose eilutėse?", answers: ["A) Naudoti // kiekvienoje eilutėje", "B) Nėra teisingo atsakymo", "C) Naudoti # simbolį"], correct: 1 },
        { q: "Kokia komanda leidžia vykdyti išorinę komandą REXX kalboje?", answers: ["A) EXEC", "B) ADDRESS", "C) RUN"], correct: 1 },
        { q: "Koks simbolis naudojamas kelias komandas įrašyti vienoje eilutėje?", answers: ["A) , (kablelis)", "B) ; (kabliataškis)", "C) : (dvitaškis)"], correct: 1 },
        { q: "Kaip REXX tikrina sąlygas?", answers: ["A) IF...THEN...ELSE", "B) CASE...WHEN", "C) CHECK...DO"], correct: 0 },
        { q: "Kaip REXX galima priskirti reikšmę iš vartotojo įvesties?", answers: ["A) INPUT", "B) PULL", "C) READ"], correct: 1 },
        { q: "Kas yra kintamasis REXX kalboje?", answers: ["A) Fiksuotas duomenų tipas", "B) Vieta, kur saugoma reikšmė, kurią galima keisti vykdymo metu", "C) Komandinės eilutės argumentas"], correct: 1 },
        { q: "Ką daro EXIT komanda REXX kalboje?", answers: ["A) Perkrauna sistemą", "B) Sustabdo vykdymą ir išeina iš programos", "C) Nutraukia esamą ciklą"], correct: 1 },
        { q: "Kas yra kintamasis programavimo kalboje?", answers: ["A) Nekintamas duomenų blokas", "B) Laikinas duomenų saugojimo vienetas", "C) Failo pavadinimas"], correct: 1 },
        { q: "Kas yra operacinė sistema?", answers: ["A) Kompiuterio techninė įranga", "B) Programinė įranga, valdanti kompiuterio išteklius", "C) Interneto paslauga"], correct: 1 },
        { q: "Kokia yra pagrindinė duomenų bazės paskirtis?", answers: ["A) Atvaizduoti grafikus", "B) Saugojimo ir duomenų paieška", "C) Programų diegimas"], correct: 1 },
        { q: "Kas yra algoritmas?", answers: ["A) Programinės įrangos komponentas", "B) Žingsnių seka problemai spręsti", "C) Kompiuterio klaida"], correct: 1 },
        { q: "Kas yra interneto protokolas (IP)?", answers: ["A) Tinklo mazgo identifikatorius", "B) Programavimo kalba", "C) Duomenų bazės užklausa"], correct: 0 },
        { q: "Kas yra API (Application Programming Interface)?", answers: ["A) Grafikos atvaizdavimo priemonė", "B) Sąsaja tarp skirtingų programų", "C) Interneto naršyklė"], correct: 1 },
        { q: "Kokia yra pagrindinė RAM atminties funkcija?", answers: ["A) Duomenų saugojimas ilgalaikėje atmintyje", "B) Laikinas duomenų saugojimas darbo metu", "C) Programų diegimas"], correct: 1 },
        { q: "Kas yra JSON?", answers: ["A) Programavimo kalba", "B) Duomenų mainų formatas", "C) Operacinė sistema"], correct: 1 },
        { q: "Kas yra šifravimas?", answers: ["A) Duomenų suspaudimas", "B) Duomenų apsauga, juos užkoduojant", "C) Duomenų archyvavimas"], correct: 1 },
        { q: "Kokia komanda naudojama failo kopijavimui „Linux“ sistemoje?", answers: ["A) copy", "B) cp", "C) mv"], correct: 1 },
        { q: "Kas yra TSO/E aplinka?", answers: ["A) Grafinė vartotojo sąsaja", "B) Interaktyvi komandinės eilutės aplinka z/OS sistemoje", "C) Duomenų bazės valdymo sistema"], correct: 1 },
        { q: "Kas yra PDS (Partitioned Data Set)?", answers: ["A) Katalogas, kuriame saugomi keli failai", "B) Atsarginės kopijos duomenų saugykla", "C) Virtualios mašinos vaizdo failas"], correct: 0 },
        { q: "Kokia komanda naudojama duomenų rinkinio (dataset) sukūrimui TSO/E aplinkoje?", answers: ["A) CREATE", "B) ALLOCATE", "C) DEFINE"], correct: 1 },
        { q: "Koks yra pagrindinis ISPF (Interactive System Productivity Facility) tikslas?", answers: ["A) Duomenų bazės valdymas", "B) Programų kūrimas ir redagavimas", "C) Tinklo valdymas"], correct: 1 },
        { q: "Kas yra SYSPROC failas?", answers: ["A) Sistemos registro kopija", "B) Failas, kuriame saugomi REXX ir CLIST exec", "C) Sistemos konfigūracijos duomenų rinkinys"], correct: 1 },
        { q: "Kaip vadinama komanda, naudojama vykdyti nekompiliuotus exec failus TSO/E aplinkoje?", answers: ["A) EXEC", "B) RUN", "C) START"], correct: 0 },
        { q: "Kaip vadinama komanda, kuri tikrina ir parodo sistemos laiką TSO/E aplinkoje?", answers: ["A) TIME", "B) CLOCK", "C) DATE"], correct: 0 },
        { q: "Kas nutinka, kai TSO/E komanda vykdoma su klaida?", answers: ["A) Komanda ignoruojama", "B) Vykdymas tęsiamas su numatytosiomis reikšmėmis", "C) Rodo klaidos pranešimą ir sustabdo vykdymą"], correct: 2 },
        { q: "Kokia paskirtis yra SYSEXEC faile?", answers: ["A) Saugo tik CLIST komandas", "B) Saugo tik REXX exec", "C) Saugo vartotojo duomenų bazes"], correct: 1 },
        { q: "Kokia yra pagrindinė ISPF funkcija?", answers: ["A) Programinės įrangos kūrimas ir palaikymas", "B) Tinklo konfigūracija", "C) Duomenų archyvavimas"], correct: 0 },
        { q: "Kokia pagrindinė mainframe funkcija?", answers: ["A) Žaidimų našumas", "B) Tekstų redagavimas", "C) Duomenų apdorojimas įmonėms ir vyriausybėms", "D) Vaizdo redagavimas"], correct: 2 },
        { q: "Kiek laiko naudojami mainframe kompiuteriai?", answers: ["A) 20 metų", "B) Daugiau nei 50 metų", "C) Nuo 2000-ųjų", "D) Mažiau nei 10 metų"], correct: 1 },
        { q: "Kuri pramonės šaka stipriai priklauso nuo mainframe kompiuterių kasdieniams veiksmams?", answers: ["A) Žemės ūkis", "B) Statyba", "C) Finansai", "D) Švietimas"], correct: 2 },
        { q: "Kokia paveldima programavimo kalba vis dar naudojama mainframe kompiuteriuose?", answers: ["A) Python", "B) Ruby", "C) COBOL", "D) JavaScript"], correct: 2 },
        { q: "Koks kompiuteris skirtas sudėtingiems moksliniams skaičiavimams?", answers: ["A) Superkompiuteris", "B) Mainframe", "C) Nešiojamas kompiuteris", "D) Serveris"], correct: 0 },
        { q: "Kokią vartotojo sąsają pirmieji mainframe kompiuteriai naudojo?", answers: ["A) Jutiklinis ekranas", "B) Grafinė vartotojo sąsaja", "C) Žali ekranai (green screen)", "D) Balso komandos"], correct: 2 },
        { q: "Kurios programavimo kalbos vis dar aktyviai naudojamos mainframe aplinkoje?", answers: ["A) Java ir Swift", "B) COBOL ir Fortran", "C) JavaScript ir Python", "D) Rust ir Go"], correct: 1 },
        { q: "Kuo mainframe kompiuteriai skiriasi nuo asmeninių kompiuterių (PC)?", answers: ["A) Kaina", "B) Dizainas", "C) Duomenų apdorojimo pajėgumai", "D) Ekrano dydis"], correct: 2 },
        { q: "Kiek transakcijų mainframe kompiuteriai gali apdoroti per dieną?", answers: ["A) Kelios dešimtys", "B) Kelios tūkstančiai", "C) Kelios milijonai", "D) Kelios milijardai"], correct: 2 },
        { q: "Kokia yra mainframe kompiuterio kaina?", answers: ["A) Iki 1000 USD", "B) 10 000–50 000 USD", "C) Virš milijono dolerių", "D) Nemokama su atviro kodo"], correct: 2 },
        { q: "Mainframe kompiuteriai laikomi kokia kompiuterine architektūra?", answers: ["A) Išskirstyta", "B) Centralizuota", "C) Lygiagretusis", "D) Debesų pagrindu"], correct: 1 },
        { q: "Koks apdorojimo modelis tradiciškai naudojamas mainframe kompiuteriuose?", answers: ["A) Lygiagretus", "B) Realaus laiko", "C) Partinis", "D) Srautinio"], correct: 2 },
        { q: "Ką rodo nuolatinis COBOL naudojimas?", answers: ["A) Tai madinga", "B) Tai ekonomiška", "C) Tai palaiko žaidimus", "D) Tai gerina baterijos veikimo laiką"], correct: 1 },
        { q: "Kodėl mainframe kompiuteriai dažnai yra atskiriami arba paslėpti?", answers: ["A) Jie yra triukšmingi", "B) Jie apdoroja jautrius duomenis", "C) Jie reikalauja tiesioginių saulės spindulių", "D) Jie kai kuriose vietose yra neteisėti"], correct: 1 },
        { q: "Kaip vartotojo sąsajos mainframe kompiuteriuose yra evoliucionavusios?", answers: ["A) Nuo klaviatūrų prie balso", "B) Nuo interneto prie teksto", "C) Nuo žalių ekranų prie internetinių programų", "D) Nuo mobiliųjų telefonų prie popieriaus"], correct: 2 },
        { q: "Kuris atributas geriausiai apibūdina mainframe patikimumą?", answers: ["A) Trumpas tarnavimo laikas", "B) Aukštos priežiūros sąnaudos", "C) Ilgalaikė stabilumas", "D) Mažai atminties"], correct: 2 },
        { q: "Kokia šiuolaikinė funkcija dabar yra dažna mainframe kompiuteriuose?", answers: ["A) Papildyta realybė", "B) Integracija su internetinėmis programomis", "C) Jutikliniai ekranai", "D) Tik mobilusis prieinamumas"], correct: 1 },
        { q: "Ką leidžia senoms programoms vis dar veikti mainframe kompiuteriuose?", answers: ["A) Savaitiniai atnaujinimai", "B) Paveldimos palaikymo architektūros", "C) Dažnos perkrovos", "D) Debesų emuliacija"], correct: 1 },
        { q: "Kokius duomenis dažniausiai apdoroja mainframe kompiuteriai?", answers: ["A) Oro prognozių simuliacijos", "B) Asmeniniai ir finansiniai įrašai", "C) Socialinių medijų įrašai", "D) Muzikos failai"], correct: 1 },
        { q: "Kuris iš šių apibrėžia mainframe tikslą šiuolaikiniame pasaulyje?", answers: ["A) Pakeisti išmaniuosius telefonus", "B) Hostinti asmeninius tinklaraščius", "C) Palaikyti verslui kritinę infrastruktūrą", "D) Redaguoti nuotraukas ir vaizdo įrašus"], correct: 2 },
        { q: "Kokia pagrindinė mainframe funkcija?", answers: ["A) Žaidimų našumas", "B) Tekstų redagavimas", "C) Duomenų apdorojimas įmonėms ir vyriausybėms", "D) Vaizdo redagavimas"], correct: 2 },
        { q: "Kiek laiko naudojami mainframe kompiuteriai?", answers: ["A) 20 metų", "B) Daugiau nei 50 metų", "C) Nuo 2000-ųjų", "D) Mažiau nei 10 metų"], correct: 1 },
        { q: "Kuri pramonės šaka stipriai priklauso nuo mainframe kompiuterių kasdieniams veiksmams?", answers: ["A) Žemės ūkis", "B) Statyba", "C) Finansai", "D) Švietimas"], correct: 2 },
        { q: "Kokia paveldima programavimo kalba vis dar naudojama mainframe kompiuteriuose?", answers: ["A) Python", "B) Ruby", "C) COBOL", "D) JavaScript"], correct: 2 },
        { q: "Koks kompiuteris skirtas sudėtingiems moksliniams skaičiavimams?", answers: ["A) Superkompiuteris", "B) Mainframe", "C) Nešiojamas kompiuteris", "D) Serveris"], correct: 0 },
        { q: "Kokią vartotojo sąsają pirmieji mainframe kompiuteriai naudojo?", answers: ["A) Jutiklinis ekranas", "B) Grafinė vartotojo sąsaja", "C) Žali ekranai (green screen)", "D) Balso komandos"], correct: 2 },
        { q: "Kurios programavimo kalbos vis dar aktyviai naudojamos mainframe aplinkoje?", answers: ["A) Java ir Swift", "B) COBOL ir Fortran", "C) JavaScript ir Python", "D) Rust ir Go"], correct: 1 },
        { q: "Kuo mainframe kompiuteriai skiriasi nuo asmeninių kompiuterių (PC)?", answers: ["A) Kaina", "B) Dizainas", "C) Duomenų apdorojimo pajėgumai", "D) Ekrano dydis"], correct: 2 },
        { q: "Kiek transakcijų mainframe kompiuteriai gali apdoroti per dieną?", answers: ["A) Kelios dešimtys", "B) Kelios tūkstančiai", "C) Kelios milijonai", "D) Kelios milijardai"], correct: 2 },
        { q: "Kokia yra mainframe kompiuterio kaina?", answers: ["A) Iki 1000 USD", "B) 10 000–50 000 USD", "C) Virš milijono dolerių", "D) Nemokama su atviro kodo"], correct: 2 },
        { q: "Mainframe kompiuteriai laikomi kokia kompiuterine architektūra?", answers: ["A) Išskirstyta", "B) Centralizuota", "C) Lygiagretusis", "D) Debesų pagrindu"], correct: 1 },
        { q: "Koks apdorojimo modelis tradiciškai naudojamas mainframe kompiuteriuose?", answers: ["A) Lygiagretus", "B) Realaus laiko", "C) Partinis", "D) Srautinio"], correct: 2 },
        { q: "Ką rodo nuolatinis COBOL naudojimas?", answers: ["A) Tai madinga", "B) Tai ekonomiška", "C) Tai palaiko žaidimus", "D) Tai gerina baterijos veikimo laiką"], correct: 1 },
        { q: "Kodėl mainframe kompiuteriai dažnai yra atskiriami arba paslėpti?", answers: ["A) Jie yra triukšmingi", "B) Jie apdoroja jautrius duomenis", "C) Jie reikalauja tiesioginių saulės spindulių", "D) Jie kai kuriose vietose yra neteisėti"], correct: 1 },
        { q: "Kaip vartotojo sąsajos mainframe kompiuteriuose yra evoliucionavusios?", answers: ["A) Nuo klaviatūrų prie balso", "B) Nuo interneto prie teksto", "C) Nuo žalių ekranų prie internetinių programų", "D) Nuo mobiliųjų telefonų prie popieriaus"], correct: 2 },
        { q: "Kuris atributas geriausiai apibūdina mainframe patikimumą?", answers: ["A) Trumpas tarnavimo laikas", "B) Aukštos priežiūros sąnaudos", "C) Ilgalaikė stabilumas", "D) Mažai atminties"], correct: 2 },
        { q: "Kokia šiuolaikinė funkcija dabar yra dažna mainframe kompiuteriuose?", answers: ["A) Papildyta realybė", "B) Integracija su internetinėmis programomis", "C) Jutikliniai ekranai", "D) Tik mobilusis prieinamumas"], correct: 1 },
        { q: "Ką leidžia senoms programoms vis dar veikti mainframe kompiuteriuose?", answers: ["A) Savaitiniai atnaujinimai", "B) Paveldimos palaikymo architektūros", "C) Dažnos perkrovos", "D) Debesų emuliacija"], correct: 1 },
        { q: "Kokius duomenis dažniausiai apdoroja mainframe kompiuteriai?", answers: ["A) Oro prognozių simuliacijos", "B) Asmeniniai ir finansiniai įrašai", "C) Socialinių medijų įrašai", "D) Muzikos failai"], correct: 1 },
        { q: "Kuris iš šių apibrėžia mainframe tikslą šiuolaikiniame pasaulyje?", answers: ["A) Pakeisti išmaniuosius telefonus", "B) Hostinti asmeninius tinklaraščius", "C) Palaikyti verslui kritinę infrastruktūrą", "D) Redaguoti nuotraukas ir vaizdo įrašus"], correct: 2 },
        { q: "Ką leido atlikti „Dual Address Space“ funkcija IBM mainframe‘uose?", answers: ["A) Šifruoti visus adresų vietas", "B) Leidžia vienai programai valdyti I/O įrenginius", "C) Leidžia programoms skaityti kitas atminties vietas, jei jos yra įgaliotos", "D) Leisti naudoti kelis CPU lygiagrečiai"], correct: 2 },
        { q: "Kuri sistema buvo sukurta užduočių tvarkymui?", answers: ["A) DL/1", "B) G2", "C) TSO", "D) DB2"], correct: 1 },
        { q: "Kam naudojama TSO?", answers: ["A) Atminties valdymui", "B) Aparatūros diagnostikai", "C) Laiko dalijimosi prieigai vartotojams", "D) Partijų apdorojimui"], correct: 2 },
        { q: "Kuri sistema išsivystė iš DL/1?", answers: ["A) KICKS", "B) DB2", "C) IMS", "D) TSO"], correct: 2 },
        { q: "Kokio tipo transakcijoms CICS iš pradžių buvo sukurta?", answers: ["A) Duomenų bazės indeksavimui", "B) Terminalo pagrindu veikiančioms transakcijoms", "C) Partijų užduotims", "D) Operacinės sistemos branduolio operacijoms"], correct: 1 },
        { q: "Kada IBM pristatė 31 bitų adresavimą?", answers: ["A) 1974 m.", "B) 1981–1982 m.", "C) 1985 m.", "D) 1990 m."], correct: 1 },
        { q: "Kiek atminties leidžia 31 bitų adresavimas?", answers: ["A) 16 MB", "B) 1 GB", "C) 2 GB", "D) 4 GB"], correct: 2 },
        { q: "Kurie IBM mainframe modeliai pristatė 31 bitų adresavimą?", answers: ["A) System/360", "B) IBM 3033", "C) IBM 3081/3083/3084", "D) zSeries"], correct: 2 },
        { q: "Ką reiškia MVS/XA?", answers: ["A) Papildomas priegas", "B) Išplėstinė architektūra", "C) X tipo programavimo kalba", "D) Ekstremalios programos"], correct: 1 },
        { q: "Koks buvo pagrindinis patobulinimas, atsiradęs su MVS/XA?", answers: ["A) Grafinė vartotojo sąsaja", "B) Supaprastinta konfigūracija", "C) Skalavimo architektūra I/O", "D) Interneto jungtis"], correct: 2 },
        { q: "Ką leido Enterprise System Architecture (ESA)?", answers: ["A) 3D atvaizdavimą", "B) Skaityti atmintį virš 2 GB", "C) Realiojo laiko kalbos apdorojimą", "D) Panaikinti senąsias programas"], correct: 1 },
        { q: "Kodėl po 31 bitų sistemų buvo reikalinga ESA?", answers: ["A) Nes 31 bitų sistema tapo pasenusi", "B) Kad būtų galima įdiegti dirbtinio intelekto apdorojimą", "C) Dėl to, kad atminties poreikiai viršijo 2 GB", "D) Žaidimų darbo krūviams"], correct: 2 },
        { q: "Kas yra „data space“ ESA architektūroje?", answers: ["A) Disko skaidinys", "B) Atminties sritis, kuri nėra tiesiogiai pasiekiama programų", "C) Saugumo smėlio dėžė", "D) Išorinis įrenginio tvarkyklė"], correct: 1 },
        { q: "Kada IBM pristatė REXX mainframe‘uose?", answers: ["A) 1975 m.", "B) 1981 m.", "C) 1988 m.", "D) 1994 m."], correct: 2 },
        { q: "Kam pirmiausia naudojamas REXX?", answers: ["A) Grafinės vartotojo sąsajos kūrimui", "B) Mašininio mokymosi programoms", "C) Programavimui ir automatizavimui", "D) Tinklo maršrutizavimui"], correct: 2 },
        { q: "Ką siekė suteikti IBM SAA (Systems Application Architecture)?", answers: ["A) Debesijos paslaugas", "B) Saugaus saugojimo paslaugas", "C) Standartizuotą programų elgesį", "D) Failų kompresiją"], correct: 2 },
        { q: "Kuris klavišų derinys buvo standartizuotas pagal IBM SAA?", answers: ["A) Ctrl+C uždaryti", "B) Alt+Tab pereiti", "C) F3 grįžti", "D) Esc išeiti iš viso ekrano"], correct: 2 },
        { q: "Koks buvo pagrindinis patobulinimas su OS/390 1992 m.?", answers: ["A) Java palaikymas", "B) Atvirojo kodo integracija", "C) UNIX suderinamumas", "D) Virtualizacija"], correct: 2 },
        { q: "Kodėl IBM pridėjo UNIX sistemų paslaugas į OS/390?", answers: ["A) Dėl naršyklių tendencijų", "B) Dėl grėsmės iš mini ir UNIX sistemų", "C) Kad palaikytų debesijos kompiuteriją", "D) Kad įgalintų mobilias įrenginius"], correct: 1 },
        { q: "Kuri funkcija buvo įtraukta į OS/390?", answers: ["A) Mikroservisai ir konteineriai", "B) SSH ir Telnet prieiga", "C) HTML atvaizdavimas", "D) GPU spartinimas"], correct: 1 },
        { q: "Kada IBM pristatė 64 bitų galimybę mainframe‘uose?", answers: ["A) 1995 m.", "B) 2000 m.", "C) 2005 m.", "D) 2010 m."], correct: 1 },
        { q: "Ką leidžia 64 bitų architektūra IBM mainframe‘uose?", answers: ["A) Geresnes spalvas", "B) Suderinamumą su mobiliosiomis programėlėmis", "C) Atmintį terabaitų diapazone", "D) Didelius diskų dydžius"], correct: 2 },
        { q: "Kiek atminties dažnai turi šiuolaikiniai IBM mainframe‘ai?", answers: ["A) 4–8 GB", "B) 16–32 GB", "C) 60–84 TB", "D) 100 MB"], correct: 2 },
        { q: "Kokia yra naujausia versija IBM mainframe OS (pagal šią informaciją)?", answers: ["A) OS/390 2.5", "B) MVS/XA 4.2", "C) z/OS 3.1", "D) SVS 2.0"], correct: 2 },
        { q: "Kiek metų atgal yra suderinama z/OS?", answers: ["A) 10 metų", "B) 25 metai", "C) Apie 60 metų", "D) Nėra suderinama atgal"], correct: 2 },
        { q: "Kokia buvo viena pagrindinių ankstyvųjų pagrindinių kompiuterių funkcijų apdorojant duomenis?", answers: ["A) Duomenų apdorojimas realiuoju laiku", "B) Interaktyvios vartotojo sąsajos", "C) Paketinis (batch) apdorojimas", "D) Duomenų saugojimas debesijoje"], correct: 2 },
        { q: "Kokia yra TSO (Time Sharing Option) paskirtis pagrindiniuose kompiuteriuose?", answers: ["A) Ji rūpinasi interneto saugumu", "B) Ji leidžia vartotojams prisijungti prie pagrindinio kompiuterio ir dirbti", "C) Ji stebi sistemos veikimą", "D) Ji apdoroja duomenis išorinėse sistemose"], correct: 1 },
        { q: "Kokios programavimo kalbos daugiausiai buvo naudojamos pagrindiniuose kompiuteriuose ankstyvuoju laikotarpiu?", answers: ["A) Python ir Java", "B) COBOL ir PL/1", "C) JavaScript ir HTML", "D) C ir Ruby"], correct: 1 },
        { q: "Kokia yra pagrindinė JCL (Job Control Language) paskirtis pagrindiniuose kompiuteriuose?", answers: ["A) Valdyti atminties paskirstymą", "B) Valdyti įvesties/išvesties įrenginius", "C) Apibrėžti ir valdyti paketinius (batch) darbus", "D) Atlikti vartotojo autentifikaciją"], correct: 2 },
        { q: "Kokia yra pagrindinė DF SMS (Data Facility Storage Management System) funkcija?", answers: ["A) Valdyti tinklo ryšius", "B) Valdyti duomenų saugojimą ir apdorojimą diskuose bei juostose", "C) Optimizuoti grafines vartotojo sąsajas", "D) Kurti operacinės sistemos atsargines kopijas"], correct: 1 },
        { q: "Kuris iš šių atvejų yra dažnas pagrindinių kompiuterių panaudojimas bankininkystėje?", answers: ["A) Bankinės operacijos realiuoju laiku", "B) Kasnaktinis dienos operacijų paketinis apdorojimas", "C) Mobilios bankininkystės paslaugų teikimas", "D) Klientų duomenų transliacija"], correct: 1 },
        { q: "Koks svarbus pokytis įvyko, kai pagrindiniai kompiuteriai pradėjo apdoroti kelias darbo apkrovas vienu metu?", answers: ["A) Sumažėjo saugumo rizika", "B) Padidėjo apdorojimo greitis", "C) Išaugo energijos sąnaudos", "D) Patobulėjo vartotojo sąsajos"], correct: 1 },
        { q: "Kuris pagrindinio kompiuterio (mainframe) sistemos komponentas buvo sukurtas siekiant pagerinti naudotojo sąveiką su meniu ir procesais?", answers: ["A) ISPF (Interaktyvi sistemų produktyvumo priemonė)", "B) UNIX aplinka (shell)", "C) REXX", "D) JavaScript"], correct: 0 },
        { q: "Koks yra pagrindinis iššūkis, susijęs su programavimu su senomis sistemomis?", answers: ["A) Sunku pritaikyti prie mobiliųjų technologijų", "B) Trūksta žmonių, turinčių įgūdžių prižiūrėti senas sistemas", "C) Nuolatinis poreikis atnaujinti techninę įrangą", "D) Suderinamumo problemos su naujesnėmis operacinėmis sistemomis"], correct: 1 },
        { q: "Kada Java ir HTML pradėta apdoroti pagrindiniuose kompiuteriuose?", answers: ["A) 1985", "B) 1990", "C) 2000", "D) 2010"], correct: 2 },
        { q: "Kokia yra pagrindinė mašininės kalbos funkcija pagrindiniuose kompiuteriuose?", answers: ["A) Leisti aukšto lygio kalboms veikti sistemoje", "B) Užtikrinti operacinės sistemos vartotojo sąsają", "C) Tiesiogiai valdyti kompiuterio aparatinę įrangą", "D) Versti kitų programavimo kalbų kodą"], correct: 2 },
        { q: "Kuo skiriasi aukšto lygio kalbos nuo neprocedūrinių kalbų?", answers: ["A) Neprocedūrinės kalbos reikalauja kompiliavimo", "B) Aukšto lygio kalbos yra sudėtingesnės už neprocedūrines", "C) Neprocedūrinės kalbos nereikalauja kompiliavimo į mašininį kodą", "D) Aukšto lygio kalbos yra skirtos tik konkrečioms sistemoms"], correct: 2 },
        { q: "Kokios programavimo kalbos paprastai būdavo kompiliuojamos į mašininę kalbą verslo ir moksliniais tikslais?", answers: ["A) SQL ir HTML", "B) COBOL ir Fortran", "C) Python ir Ruby", "D) C ir Java"], correct: 1 },
        { q: "Koks yra operacinės sistemos vaidmuo mašininės kalbos atžvilgiu?", answers: ["A) Ji tiesiogiai verčia mašininę kalbą į aukšto lygio kodą", "B) Ji valdo atmintį ir saugyklą, bet nesąveikauja su mašininiu kodu", "C) Ji laikinai perduoda procesoriaus valdymą mašininei kalbai, bet prižiūri, kad būtų laikomasi taisyklių", "D) Ji paverčia mašininį kodą į žmogui suprantamą tekstą"], correct: 2 },
        { q: "Ką programavimo kontekste reiškia terminas „aukšto lygio programavimo kalbos“?", answers: ["A) Kalbos, kurios yra tiesiogiai kompiliuojamos į mašininį kodą", "B) Kalbos, sukurtos interaktyvioms naudotojo sąsajoms", "C) Kalbos, artimesnės žmogaus kalbai ir lengviau suprantamos programuotojams", "D) Kalbos, kurios veikia tik pagrindiniuose kompiuteriuose (mainframe)"], correct: 2 },
        { q: "Koks yra programos kompiliavimo tikslas aukšto lygio programavimo kalbų kontekste?", answers: ["A) Paversti kodą forma, kurią supranta operacinė sistema", "B) Optimizuoti programos veikimą pagrindiniame kompiuteryje", "C) Suskaidyti programą į pagrindines instrukcijas, kurias gali vykdyti mašina", "D) Pagerinti naudotojo sąveiką su programa"], correct: 2 },
        { q: "Kas iš šių teiginių yra teisingas apie mašininės kalbos vaidmenį ankstyvose pagrindinių kompiuterių sistemose?", answers: ["A) Ji buvo naudojama naudotojui matomose programose", "B) Ji leido procesoriui tiesiogiai bendrauti su aukšto lygio kalbomis", "C) Ji buvo tiesiogiai suprantama operacinei sistemai aparatūros valdymui", "D) Ji buvo naudojama tik duomenų apdorojimui ir saugojimui"], correct: 2 },
        { q: "Koks buvo vienas iš pagrindinių patobulinimų, leidusių IBM 360 tipo pagrindiniams kompiuteriams vykdyti kelias užduotis vienu metu?", answers: ["A) Grafinių naudotojo sąsajų įdiegimas", "B) Tiesioginės prieigos atminties įrenginių naudojimas", "C) Vienos užduoties vykdymas per paketines užduotis (batch jobs)", "D) Skirtis tarp duomenų apdorojimo ir saugojimo"], correct: 3 },
    { q: "Kas yra JCL z/OS aplinkoje?", answers: ["A) Grafikos aprašymo formatas", "B) Duomenų bazės užklausų kalba", "C) Užduočių (batch job) aprašymo kalba", "D) Tinklo maršrutizavimo protokolas"], correct: 2 },
    { q: "Kokia yra CICS paskirtis mainframe aplinkoje?", answers: ["A) Failų suspaudimo įrankis", "B) Tekstų redaktorius", "C) Operacinės sistemos branduolys", "D) Transakcijų apdorojimo monitorius"], correct: 3 },
    { q: "Ką reiškia IPL mainframe kontekste?", answers: ["A) Vartotojo prisijungimo protokolas", "B) Pradinis sistemos pakrovimas (boot)", "C) Disko šifravimo metodas", "D) Virtualios atminties algoritmas"], correct: 1 },
    { q: "Kam dažniausiai naudojamas RACF?", answers: ["A) Vaizdo renderinimas", "B) Kompiliatoriaus optimizacija", "C) Prieigos kontrolė ir autentifikacija", "D) Grafų paieška"], correct: 2 },
    { q: "Kas yra LPAR?", answers: ["A) SQL indeksas", "B) Loginis skaidinys viename mainframe serveryje", "C) Failų sistema", "D) Atminties registras"], correct: 1 },
    { q: "Kokia yra IMS reikšmė istoriniame mainframe kontekste?", answers: ["A) GPU tvarkyklė", "B) Tekstų procesorius", "C) Hierarchinė DB ir transakcijų sistema", "D) Debesijos platforma"], correct: 2 },
    { q: "Kam naudojamas VSAM?", answers: ["A) Paketų filtravimui ugniasienėje", "B) Virtualizacijai konteineriuose", "C) Vektorių grafikai", "D) Duomenų rinkinių (dataset) organizavimui ir prieigai"], correct: 3 },
    { q: "Kas yra JES2/JES3?", answers: ["A) Tinklo protokolai", "B) Batch darbų vykdymo (Job Entry) posistemės", "C) Failų šifravimo bibliotekos", "D) Garso posistemės tvarkyklės"], correct: 1 },
    { q: "Ką reiškia 3270 mainframe aplinkoje?", answers: ["A) Procesoriaus instrukcijų rinkinys", "B) Duomenų bazių variklis", "C) Terminalų / ekranų standartas (IBM 3270)", "D) Programavimo kalba"], correct: 2 },
    { q: "Kokį vaidmenį atlieka SMP/E?", answers: ["A) SQL užklausų optimizacija", "B) Vaizdo plokštės spartinimas", "C) Tinklo adresų vertimas", "D) Programinės įrangos palaikymas ir atnaujinimai (servicing)"], correct: 3 },
    { q: "Kas yra VTAM?", answers: ["A) Failų archyvas", "B) Tinklinių ryšių posistemė (SNA/telekom.)", "C) Kompiliatorius", "D) Disko defragmentavimo įrankis"], correct: 1 },
    { q: "Kas būdinga mainframe darbo krūviams?", answers: ["A) Tik grafikos renderinimas", "B) Trumpalaikiai mobilūs žaidimai", "C) Vienkartiniai skriptai naršyklėje", "D) Didelis patikimumas ir transakcijų apdorojimas"], correct: 3 },
    { q: "Kuo skiriasi 'batch' ir 'online' apdorojimas?", answers: ["A) Batch: tik šifravimas; Online: tik kompresija", "B) Batch: tik RAM; Online: tik diskas", "C) Batch: užduotys vykdomos paketais; Online: interaktyvios transakcijos", "D) Batch: tik GUI; Online: tik failai"], correct: 2 },
    { q: "Kas yra dataset z/OS sistemoje?", answers: ["A) Tik interneto puslapis", "B) Tik SQL lentelė", "C) Sisteminio saugojimo objektas (failo analogas)", "D) Tik registras CPU"], correct: 2 },
    { q: "Kam dažnai naudojamas DB2 mainframe aplinkoje?", answers: ["A) 2D grafikai", "B) Tekstų formatavimas", "C) Garso kodavimas", "D) Relacinei duomenų bazei ir SQL"], correct: 3 },
    { q: "Kas dažniausiai užtikrina transakcijų vientisumą (ACID) mainframe DB sistemoje?", answers: ["A) Duomenų bazių valdymo sistema", "B) DNS serveris", "C) Tekstų redaktorius", "D) Spartinančioji atmintis (cache)"], correct: 0 },
    { q: "Ką reiškia 'z/Architecture'?", answers: ["A) IBM mainframe procesorių architektūra", "B) Programavimo kalbos standartas", "C) Linux distribucija", "D) Naršyklės variklis"], correct: 0 },
    { q: "Koks yra 'green screen' pavadinimo šaltinis?", answers: ["A) Žalias duomenų formatas", "B) Istoriniai terminalai su monochrominiais ekranais", "C) Žalias PCB sluoksnis", "D) Žalias šifravimo raktas"], correct: 1 },
    { q: "Kokia SNA reikšmė istoriniame kontekste?", answers: ["A) CPU registras", "B) IBM tinklo architektūra (Systems Network Architecture)", "C) Failų sistema", "D) SQL standartas"], correct: 1 },
    { q: "Kas yra JCL z/OS aplinkoje?", answers: ["A) Grafikos aprašymo formatas", "B) Duomenų bazės užklausų kalba", "C) Užduočių (batch job) aprašymo kalba", "D) Tinklo maršrutizavimo protokolas"], correct: 2 },
    { q: "Kokia yra CICS paskirtis mainframe aplinkoje?", answers: ["A) Failų suspaudimo įrankis", "B) Tekstų redaktorius", "C) Operacinės sistemos branduolys", "D) Transakcijų apdorojimo monitorius"], correct: 3 },
    { q: "Ką reiškia IPL mainframe kontekste?", answers: ["A) Vartotojo prisijungimo protokolas", "B) Pradinis sistemos pakrovimas (boot)", "C) Disko šifravimo metodas", "D) Virtualios atminties algoritmas"], correct: 1 },
    { q: "Kam dažniausiai naudojamas RACF?", answers: ["A) Vaizdo renderinimas", "B) Kompiliatoriaus optimizacija", "C) Prieigos kontrolė ir autentifikacija", "D) Grafų paieška"], correct: 2 },
    { q: "Kas yra LPAR?", answers: ["A) SQL indeksas", "B) Loginis skaidinys viename mainframe serveryje", "C) Failų sistema", "D) Atminties registras"], correct: 1 },
    { q: "Kokia yra IMS reikšmė istoriniame mainframe kontekste?", answers: ["A) GPU tvarkyklė", "B) Tekstų procesorius", "C) Hierarchinė DB ir transakcijų sistema", "D) Debesijos platforma"], correct: 2 },
    { q: "Kam naudojamas VSAM?", answers: ["A) Paketų filtravimui ugniasienėje", "B) Virtualizacijai konteineriuose", "C) Vektorių grafikai", "D) Duomenų rinkinių (dataset) organizavimui ir prieigai"], correct: 3 },
    { q: "Kas yra JES2/JES3?", answers: ["A) Tinklo protokolai", "B) Batch darbų vykdymo (Job Entry) posistemės", "C) Failų šifravimo bibliotekos", "D) Garso posistemės tvarkyklės"], correct: 1 },
    { q: "Ką reiškia 3270 mainframe aplinkoje?", answers: ["A) Procesoriaus instrukcijų rinkinys", "B) Duomenų bazių variklis", "C) Terminalų / ekranų standartas (IBM 3270)", "D) Programavimo kalba"], correct: 2 },
    { q: "Kokį vaidmenį atlieka SMP/E?", answers: ["A) SQL užklausų optimizacija", "B) Vaizdo plokštės spartinimas", "C) Tinklo adresų vertimas", "D) Programinės įrangos palaikymas ir atnaujinimai (servicing)"], correct: 3 },
    { q: "Kas yra VTAM?", answers: ["A) Failų archyvas", "B) Tinklinių ryšių posistemė (SNA/telekom.)", "C) Kompiliatorius", "D) Disko defragmentavimo įrankis"], correct: 1 },
    { q: "Kas būdinga mainframe darbo krūviams?", answers: ["A) Tik grafikos renderinimas", "B) Trumpalaikiai mobilūs žaidimai", "C) Vienkartiniai skriptai naršyklėje", "D) Didelis patikimumas ir transakcijų apdorojimas"], correct: 3 },
    { q: "Kuo skiriasi 'batch' ir 'online' apdorojimas?", answers: ["A) Batch: tik šifravimas; Online: tik kompresija", "B) Batch: tik RAM; Online: tik diskas", "C) Batch: užduotys vykdomos paketais; Online: interaktyvios transakcijos", "D) Batch: tik GUI; Online: tik failai"], correct: 2 },
    { q: "Kas yra dataset z/OS sistemoje?", answers: ["A) Tik interneto puslapis", "B) Tik SQL lentelė", "C) Sisteminio saugojimo objektas (failo analogas)", "D) Tik registras CPU"], correct: 2 },
    { q: "Kam dažnai naudojamas DB2 mainframe aplinkoje?", answers: ["A) 2D grafikai", "B) Tekstų formatavimas", "C) Garso kodavimas", "D) Relacinei duomenų bazei ir SQL"], correct: 3 },
    { q: "Kas dažniausiai užtikrina transakcijų vientisumą (ACID) mainframe DB sistemoje?", answers: ["A) Duomenų bazių valdymo sistema", "B) DNS serveris", "C) Tekstų redaktorius", "D) Spartinančioji atmintis (cache)"], correct: 0 },
    { q: "Ką reiškia 'z/Architecture'?", answers: ["A) IBM mainframe procesorių architektūra", "B) Programavimo kalbos standartas", "C) Linux distribucija", "D) Naršyklės variklis"], correct: 0 },
    { q: "Koks yra 'green screen' pavadinimo šaltinis?", answers: ["A) Žalias duomenų formatas", "B) Istoriniai terminalai su monochrominiais ekranais", "C) Žalias PCB sluoksnis", "D) Žalias šifravimo raktas"], correct: 1 },
    { q: "Kokia SNA reikšmė istoriniame kontekste?", answers: ["A) CPU registras", "B) IBM tinklo architektūra (Systems Network Architecture)", "C) Failų sistema", "D) SQL standartas"], correct: 1 }, 
    { q: "Kada 'while' ciklo sąlyga tikrinama?", answers: ["A) Tik pirmą kartą", "B) Niekada netikrinama", "C) Prieš kiekvieną iteraciją", "D) Tik po ciklo"], correct: 2 },
    { q: "Kam naudojamas 'switch'?", answers: ["A) Rekursijai", "B) Pasirinkimui pagal reikšmę (šakotam vykdymui)", "C) Atminties išvalymui", "D) Failų suspaudimui"], correct: 1 },
    { q: "Kas yra inkapsuliacija?", answers: ["A) Tik funkcijų rekursija", "B) Duomenų dubliavimas", "C) Tik duomenų bazių normalizacija", "D) Duomenų ir metodų slėpimas už aiškios sąsajos"], correct: 3 },
    { q: "Kas yra polimorfizmas?", answers: ["A) Tik statinės konstantos", "B) Tas pats interfeisas – skirtingas elgesys skirtingiems tipams", "C) Vienintelis paveldėjimas", "D) Kodo kompresija"], correct: 1 },
    { q: "Kas yra paveldėjimas?", answers: ["A) Kodo interpretavimas", "B) Nauja klasė perima kitos klasės savybes/metodus", "C) Duomenų šifravimas", "D) Tinklo maršrutizavimas"], correct: 1 },
    { q: "Kas yra abstrakti klasė?", answers: ["A) Klasė, kurios negalima tiesiogiai instancijuoti (dažnai turi abstrakčių metodų)", "B) Klasė be metodų", "C) Klasė, kuri veikia tik naršyklėje", "D) Klasė tik su globaliais kintamaisiais"], correct: 0 },
    { q: "Ką reiškia SOLID 'S'?", answers: ["A) Vieno ciklo principas", "B) Vienos atsakomybės principas (Single Responsibility)", "C) Vieno serverio principas", "D) Vieno paveldėjimo principas"], correct: 1 },
    { q: "Kas yra interfeisas?", answers: ["A) Duomenų bazė", "B) Sutartis (metodų rinkinys) be konkrečios realizacijos", "C) Operacinės sistemos branduolys", "D) Failų sistema"], correct: 1 },
    { q: "Kuo skiriasi kompozicija nuo paveldėjimo?", answers: ["A) Paveldėjimas neturi metodų", "B) Kompozicija reiškia globalius kintamuosius", "C) Kompozicija: turi-a; Paveldėjimas: yra-a", "D) Kompozicija visada lėtesnė"], correct: 2 },
    { q: "Kas yra 'override'?", answers: ["A) Kompiliatoriaus klaida", "B) Failo pervadinimas", "C) Metodo perrašymas iš bazinės klasės", "D) Metodo ištrynimas"], correct: 2 },
    { q: "Kas yra 'encapsulation breach'?", answers: ["A) Kai programa naudoja ciklą", "B) Kai išorinė dalis tiesiogiai manipuliuoja vidine būsena", "C) Kai naudojamas TCP", "D) Kai naudojamas hash"], correct: 1 },
    { q: "Kas yra interfeisas?", answers: ["A) Operacinės sistemos branduolys", "B) Failų sistema", "C) Duomenų bazė", "D) Sutartis (metodų rinkinys) be konkrečios realizacijos"], correct: 3 },
    { q: "Kuo skiriasi kompozicija nuo paveldėjimo?", answers: ["A) Kompozicija reiškia globalius kintamuosius", "B) Kompozicija visada lėtesnė", "C) Kompozicija: turi-a; Paveldėjimas: yra-a", "D) Paveldėjimas neturi metodų"], correct: 2 },
    { q: "Kas yra 'override'?", answers: ["A) Metodo perrašymas iš bazinės klasės", "B) Metodo ištrynimas", "C) Kompiliatoriaus klaida", "D) Failo pervadinimas"], correct: 0 },
    { q: "Kas yra 'encapsulation breach'?", answers: ["A) Kai programa naudoja ciklą", "B) Kai naudojamas TCP", "C) Kai išorinė dalis tiesiogiai manipuliuoja vidine būsena", "D) Kai naudojamas hash"], correct: 2 },
    { q: "Kas yra interfeisas?", answers: ["A) Failų sistema", "B) Duomenų bazė", "C) Operacinės sistemos branduolys", "D) Sutartis (metodų rinkinys) be konkrečios realizacijos"], correct: 3 },
    { q: "Kuo skiriasi kompozicija nuo paveldėjimo?", answers: ["A) Paveldėjimas neturi metodų", "B) Kompozicija: turi-a; Paveldėjimas: yra-a", "C) Kompozicija reiškia globalius kintamuosius", "D) Kompozicija visada lėtesnė"], correct: 1 },
    { q: "Kas yra 'override'?", answers: ["A) Metodo ištrynimas", "B) Metodo perrašymas iš bazinės klasės", "C) Kompiliatoriaus klaida", "D) Failo pervadinimas"], correct: 1 },
    { q: "Kas yra 'encapsulation breach'?", answers: ["A) Kai išorinė dalis tiesiogiai manipuliuoja vidine būsena", "B) Kai programa naudoja ciklą", "C) Kai naudojamas hash", "D) Kai naudojamas TCP"], correct: 0 },
    { q: "Kas yra interfeisas?", answers: ["A) Duomenų bazė", "B) Operacinės sistemos branduolys", "C) Failų sistema", "D) Sutartis (metodų rinkinys) be konkrečios realizacijos"], correct: 3 },
    { q: "Kuo skiriasi kompozicija nuo paveldėjimo?", answers: ["A) Kompozicija visada lėtesnė", "B) Kompozicija: turi-a; Paveldėjimas: yra-a", "C) Paveldėjimas neturi metodų", "D) Kompozicija reiškia globalius kintamuosius"], correct: 1 },
    { q: "Kas yra 'override'?", answers: ["A) Kompiliatoriaus klaida", "B) Metodo ištrynimas", "C) Metodo perrašymas iš bazinės klasės", "D) Failo pervadinimas"], correct: 2 },
    { q: "Kas yra 'encapsulation breach'?", answers: ["A) Kai naudojamas TCP", "B) Kai programa naudoja ciklą", "C) Kai išorinė dalis tiesiogiai manipuliuoja vidine būsena", "D) Kai naudojamas hash"], correct: 2 },
    { q: "Kas yra interfeisas?", answers: ["A) Failų sistema", "B) Sutartis (metodų rinkinys) be konkrečios realizacijos", "C) Duomenų bazė", "D) Operacinės sistemos branduolys"], correct: 1 },
    { q: "Kuo skiriasi kompozicija nuo paveldėjimo?", answers: ["A) Kompozicija reiškia globalius kintamuosius", "B) Paveldėjimas neturi metodų", "C) Kompozicija: turi-a; Paveldėjimas: yra-a", "D) Kompozicija visada lėtesnė"], correct: 2 },
    { q: "Kas yra 'override'?", answers: ["A) Kompiliatoriaus klaida", "B) Metodo ištrynimas", "C) Failo pervadinimas", "D) Metodo perrašymas iš bazinės klasės"], correct: 3 },
    { q: "Kas yra 'encapsulation breach'?", answers: ["A) Kai išorinė dalis tiesiogiai manipuliuoja vidine būsena", "B) Kai naudojamas TCP", "C) Kai naudojamas hash", "D) Kai programa naudoja ciklą"], correct: 0 },
    { q: "Kas yra interfeisas?", answers: ["A) Duomenų bazė", "B) Operacinės sistemos branduolys", "C) Sutartis (metodų rinkinys) be konkrečios realizacijos", "D) Failų sistema"], correct: 2 },
    { q: "Kuo skiriasi kompozicija nuo paveldėjimo?", answers: ["A) Kompozicija visada lėtesnė", "B) Paveldėjimas neturi metodų", "C) Kompozicija reiškia globalius kintamuosius", "D) Kompozicija: turi-a; Paveldėjimas: yra-a"], correct: 3 },
    { q: "Kas yra 'override'?", answers: ["A) Kompiliatoriaus klaida", "B) Metodo perrašymas iš bazinės klasės", "C) Failo pervadinimas", "D) Metodo ištrynimas"], correct: 1 },
    { q: "Kas yra 'encapsulation breach'?", answers: ["A) Kai naudojamas hash", "B) Kai naudojamas TCP", "C) Kai išorinė dalis tiesiogiai manipuliuoja vidine būsena", "D) Kai programa naudoja ciklą"], correct: 2 },
    { q: "Kas būdinga grynoms (pure) funkcijoms Haskell'e?", answers: ["A) Visada naudoja I/O", "B) Neturi šalutinių efektų ir visada grąžina tą patį rezultatą tiems patiems įvestims", "C) Visada grąžina void", "D) Visada keičia globalią būseną"], correct: 1 },
    { q: "Kas yra tingus (lazy) įvertinimas?", answers: ["A) Išraiškos skaičiuojamos tik kai jų reikia", "B) Kintamieji privalo būti mutable", "C) Viskas skaičiuojama iš anksto", "D) Kodas vykdomas tik paraleliai"], correct: 0 },
    { q: "Kas yra 'type inference' Haskell'e?", answers: ["A) Tipai rašomi tik komentaruose", "B) Tipai visada dynamic", "C) Kompiliatorius išveda tipą automatiškai", "D) Tipai nenaudojami"], correct: 2 },
    { q: "Kam dažniausiai naudojama monada IO?", answers: ["A) Šalutinių efektų (įvesties/išvesties) valdymui", "B) Grafų paieškai", "C) SQL indeksams", "D) RAM adresavimui"], correct: 0 },
    { q: "Kas yra 'pattern matching'?", answers: ["A) Tinklo adresų vertimas", "B) Struktūrinis duomenų išskaidymas pagal šabloną", "C) Failų kopijavimas", "D) Duomenų šifravimas"], correct: 1 },
    { q: "Kas yra 'Maybe' tipas?", answers: ["A) Tik sveikųjų skaičių tipas", "B) I/O kanalo tipas", "C) Visada turintis 2 reikšmes", "D) Tipas, reprezentuojantis reikšmę arba jos nebuvimą"], correct: 3 },
    { q: "Ką reiškia 'referential transparency'?", answers: ["A) Kodas visada lėtesnis", "B) Visos funkcijos yra rekursinės", "C) Kintamieji visada globalūs", "D) Išraišką galima pakeisti jos reikšme nekeičiat programos elgesio"], correct: 3 },
    { q: "Kas yra 'fold' (pvz., foldl/foldr)?", answers: ["A) Failo skaitymas", "B) Sąrašo redukcija iki vienos reikšmės taikant funkciją", "C) Tinklo paketų filtravimas", "D) Sąrašo rūšiavimas"], correct: 1 },
    { q: "Kas yra 'currying'?", answers: ["A) Duomenų bazės normalizacija", "B) Kodo kompresija", "C) Argumentų pašalinimas", "D) Funkcija su keliais argumentais paverčiama funkcijų grandine po vieną argumentą"], correct: 3 },
    { q: "Kas yra 'Maybe' tipas?", answers: ["A) Visada turintis 2 reikšmes", "B) I/O kanalo tipas", "C) Tik sveikųjų skaičių tipas", "D) Tipas, reprezentuojantis reikšmę arba jos nebuvimą"], correct: 3 },
    { q: "Ką reiškia 'referential transparency'?", answers: ["A) Visos funkcijos yra rekursinės", "B) Kintamieji visada globalūs", "C) Išraišką galima pakeisti jos reikšme nekeičiat programos elgesio", "D) Kodas visada lėtesnis"], correct: 2 },
    { q: "Kas yra 'fold' (pvz., foldl/foldr)?", answers: ["A) Failo skaitymas", "B) Sąrašo rūšiavimas", "C) Tinklo paketų filtravimas", "D) Sąrašo redukcija iki vienos reikšmės taikant funkciją"], correct: 3 },
    { q: "Kas yra 'currying'?", answers: ["A) Kodo kompresija", "B) Argumentų pašalinimas", "C) Duomenų bazės normalizacija", "D) Funkcija su keliais argumentais paverčiama funkcijų grandine po vieną argumentą"], correct: 3 },
    { q: "Kas yra 'Maybe' tipas?", answers: ["A) Visada turintis 2 reikšmes", "B) Tipas, reprezentuojantis reikšmę arba jos nebuvimą", "C) I/O kanalo tipas", "D) Tik sveikųjų skaičių tipas"], correct: 1 },
    { q: "Ką reiškia 'referential transparency'?", answers: ["A) Išraišką galima pakeisti jos reikšme nekeičiat programos elgesio", "B) Kintamieji visada globalūs", "C) Kodas visada lėtesnis", "D) Visos funkcijos yra rekursinės"], correct: 0 },
    { q: "Kas yra 'fold' (pvz., foldl/foldr)?", answers: ["A) Sąrašo redukcija iki vienos reikšmės taikant funkciją", "B) Tinklo paketų filtravimas", "C) Failo skaitymas", "D) Sąrašo rūšiavimas"], correct: 0 },
    { q: "Kas yra 'currying'?", answers: ["A) Kodo kompresija", "B) Funkcija su keliais argumentais paverčiama funkcijų grandine po vieną argumentą", "C) Duomenų bazės normalizacija", "D) Argumentų pašalinimas"], correct: 1 },
    { q: "Kas yra 'Maybe' tipas?", answers: ["A) Tik sveikųjų skaičių tipas", "B) Visada turintis 2 reikšmes", "C) Tipas, reprezentuojantis reikšmę arba jos nebuvimą", "D) I/O kanalo tipas"], correct: 2 },
    { q: "Ką reiškia 'referential transparency'?", answers: ["A) Visos funkcijos yra rekursinės", "B) Išraišką galima pakeisti jos reikšme nekeičiat programos elgesio", "C) Kodas visada lėtesnis", "D) Kintamieji visada globalūs"], correct: 1 },
    { q: "Kas yra 'fold' (pvz., foldl/foldr)?", answers: ["A) Failo skaitymas", "B) Sąrašo redukcija iki vienos reikšmės taikant funkciją", "C) Tinklo paketų filtravimas", "D) Sąrašo rūšiavimas"], correct: 1 },
    { q: "Kas yra 'currying'?", answers: ["A) Funkcija su keliais argumentais paverčiama funkcijų grandine po vieną argumentą", "B) Duomenų bazės normalizacija", "C) Kodo kompresija", "D) Argumentų pašalinimas"], correct: 0 },
    { q: "Kas yra 'Maybe' tipas?", answers: ["A) Tik sveikųjų skaičių tipas", "B) Visada turintis 2 reikšmes", "C) I/O kanalo tipas", "D) Tipas, reprezentuojantis reikšmę arba jos nebuvimą"], correct: 3 },
    { q: "Ką reiškia 'referential transparency'?", answers: ["A) Visos funkcijos yra rekursinės", "B) Išraišką galima pakeisti jos reikšme nekeičiat programos elgesio", "C) Kintamieji visada globalūs", "D) Kodas visada lėtesnis"], correct: 1 },
    { q: "Kas yra 'fold' (pvz., foldl/foldr)?", answers: ["A) Sąrašo rūšiavimas", "B) Failo skaitymas", "C) Sąrašo redukcija iki vienos reikšmės taikant funkciją", "D) Tinklo paketų filtravimas"], correct: 2 },
    { q: "Kas yra 'currying'?", answers: ["A) Kodo kompresija", "B) Funkcija su keliais argumentais paverčiama funkcijų grandine po vieną argumentą", "C) Argumentų pašalinimas", "D) Duomenų bazės normalizacija"], correct: 1 },
    { q: "Kas yra 'Maybe' tipas?", answers: ["A) Tik sveikųjų skaičių tipas", "B) I/O kanalo tipas", "C) Tipas, reprezentuojantis reikšmę arba jos nebuvimą", "D) Visada turintis 2 reikšmes"], correct: 2 },
    { q: "Ką reiškia 'referential transparency'?", answers: ["A) Išraišką galima pakeisti jos reikšme nekeičiat programos elgesio", "B) Visos funkcijos yra rekursinės", "C) Kodas visada lėtesnis", "D) Kintamieji visada globalūs"], correct: 0 },
    { q: "Kas yra 'fold' (pvz., foldl/foldr)?", answers: ["A) Sąrašo redukcija iki vienos reikšmės taikant funkciją", "B) Failo skaitymas", "C) Tinklo paketų filtravimas", "D) Sąrašo rūšiavimas"], correct: 0 },
    { q: "Kas yra 'currying'?", answers: ["A) Duomenų bazės normalizacija", "B) Argumentų pašalinimas", "C) Kodo kompresija", "D) Funkcija su keliais argumentais paverčiama funkcijų grandine po vieną argumentą"], correct: 3 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[0,3],[2,2]].", answers: ["A) -4", "B) -7", "C) -5", "D) -6"], correct: 3 },
    { q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(4, -3), w=(-3, -1).", answers: ["A) -11", "B) -8", "C) -6", "D) -9"], correct: 3 },
    { q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(-4, -2), w=(0, -2).", answers: ["A) 4", "B) 5", "C) 2", "D) 7"], correct: 0 },
    { q: "Tegu A=[[-2,1],[1,1]], B=[[0,2],[-1,-3]]. Kokia (1,1) elemento reikšmė sandaugoje A·B?", answers: ["A) 1", "B) 4", "C) -1", "D) -2"], correct: 2 },
    { q: "Tegu A=[[-3,-1],[-3,2]], B=[[-3,3],[-1,-3]]. Kokia (1,1) elemento reikšmė sandaugoje A·B?", answers: ["A) 9", "B) 15", "C) 10", "D) 12"], correct: 2 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[2,-5],[0,3]].", answers: ["A) 5", "B) 6", "C) 7", "D) 8"], correct: 1 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[3,-2],[-4,-3]].", answers: ["A) -16", "B) -15", "C) -17", "D) -18"], correct: 2 },
    { q: "Kokia tiesės lygtis (y=mx+b) eina per tašką (2,-1) ir turi nuolydį m=2?", answers: ["A) y = 2x + -5", "B) y = 2x - -5", "C) y = -3x", "D) y = -5x + 2"], correct: 0 },
    { q: "Kokia tiesės lygtis (y=mx+b) eina per tašką (-1,3) ir turi nuolydį m=2?", answers: ["A) y = 2x - 5", "B) y = 7x", "C) y = 5x + 2", "D) y = 2x + 5"], correct: 3 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[-5,3],[3,-2]].", answers: ["A) 0", "B) 2", "C) 1", "D) 3"], correct: 2 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[5,5],[1,5]].", answers: ["A) 20", "B) 21", "C) 19", "D) 22"], correct: 0 },
    { q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(-1, -1), w=(1, -1).", answers: ["A) 0", "B) -2", "C) 3", "D) 1"], correct: 0 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[-3,-5],[-4,5]].", answers: ["A) -33", "B) -35", "C) -34", "D) -36"], correct: 1 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[-4,5],[1,3]].", answers: ["A) -16", "B) -17", "C) -15", "D) -18"], correct: 1 },
    { q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(-4, 3), w=(-2, -2).", answers: ["A) 5", "B) 2", "C) 3", "D) 0"], correct: 1 },
    { q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(1, 1), w=(4, 1).", answers: ["A) 3", "B) 8", "C) 5", "D) 6"], correct: 2 },
    { q: "Kokia tiesės lygtis (y=mx+b) eina per tašką (-2,-3) ir turi nuolydį m=1?", answers: ["A) y = 0x", "B) y = 1x + -1", "C) y = -1x + 1", "D) y = 1x - -1"], correct: 1 },
    { q: "Tegu A=[[-1,1],[2,-2]], B=[[-2,1],[3,-3]]. Kokia (1,1) elemento reikšmė sandaugoje A·B?", answers: ["A) 4", "B) 10", "C) 7", "D) 5"], correct: 3 },
    { q: "Kokia tiesės lygtis (y=mx+b) eina per tašką (1,-3) ir turi nuolydį m=2?", answers: ["A) y = 2x - -5", "B) y = -5x + 2", "C) y = 2x + -5", "D) y = -3x"], correct: 2 },
    { q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(-1, -3), w=(4, -2).", answers: ["A) 2", "B) 0", "C) 3", "D) 5"], correct: 0 },
    { q: "Kokia tiesės lygtis (y=mx+b) eina per tašką (2,1) ir turi nuolydį m=2?", answers: ["A) y = 2x - -3", "B) y = -1x", "C) y = 2x + -3", "D) y = -3x + 2"], correct: 2 },
    { q: "Kokia tiesės lygtis (y=mx+b) eina per tašką (3,1) ir turi nuolydį m=4?", answers: ["A) y = -11x + 4", "B) y = -7x", "C) y = 4x - -11", "D) y = 4x + -11"], correct: 3 },
    { q: "Apskaičiuok 2x2 matricos determinanto reikšmę: [[-5,-5],[-3,5]].", answers: ["A) -38", "B) -39", "C) -40", "D) -41"], correct: 2 },
    { q: "Tegu A=[[1,-3],[2,-3]], B=[[2,1],[2,-2]]. Kokia (1,1) elemento reikšmė sandaugoje A·B?", answers: ["A) -5", "B) -4", "C) -2", "D) 1"], correct: 1 },
    { q: "Tegu A=[[3,-3],[2,1]], B=[[1,-3],[2,1]]. Kokia (1,1) elemento reikšmė sandaugoje A·B?", answers: ["A) 2", "B) -1", "C) -4", "D) -3"], correct: 3 },
{ q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(-3, 0), w=(-1, -1).", answers: ["A) 3", "B) 6", "C) 1", "D) 4"], correct: 0 },
{ q: "Tegu A=[[3,0],[-3,0]], B=[[2,-1],[3,-3]]. Kokia (1,1) elemento reikšmė sandaugoje A·B?", answers: ["A) 11", "B) 5", "C) 6", "D) 8"], correct: 2 },
{ q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(0, 0), w=(-2, -4).", answers: ["A) -2", "B) 1", "C) 0", "D) 3"], correct: 2 },
{ q: "Apskaičiuok skaliarinę sandaugą v·w, kai v=(-3, -1), w=(3, 0).", answers: ["A) -9", "B) -6", "C) -8", "D) -11"], correct: 0 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = (x+1) + -2", "B) y = 1x^2 + 1x + -2", "C) y = 1(x-1)^2 + -2", "D) x = 1(y-1)^2 + -2"], correct: 2 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x--1)^2 + (y-0)^2 = 1", "B) (x--1)^2 - (y-0)^2 = 1", "C) (x+-1)^2 + (y+0)^2 = 1", "D) (x--1) + (y-0) = 1"], correct: 0 },
{ q: "Koks atstumo kvadratas tarp taškų (-2,-4) ir (4,-4)?", answers: ["A) 36", "B) 40", "C) 34", "D) 37"], correct: 0 },
{ q: "Koks kampas tarp v=(-2, 1) ir w=(3, 2) pagal skaliarinės sandaugos ženklą?", answers: ["A) Visada 0°", "B) Aštrus (<90°)", "C) Bukasis (>90°)", "D) Status (90°)"], correct: 2 },
{ q: "Koks atstumo kvadratas tarp taškų (2,2) ir (1,-5)?", answers: ["A) 48", "B) 54", "C) 50", "D) 51"], correct: 2 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = 2(x--1)^2 + 2", "B) x = 2(y--1)^2 + 2", "C) y = (x+-1) + 2", "D) y = 2x^2 + -1x + 2"], correct: 0 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = (x+-3) + 3", "B) y = 2x^2 + -3x + 3", "C) y = 2(x--3)^2 + 3", "D) x = 2(y--3)^2 + 3"], correct: 2 },
{ q: "Koks kampas tarp v=(3, 0) ir w=(-3, -2) pagal skaliarinės sandaugos ženklą?", answers: ["A) Visada 0°", "B) Aštrus (<90°)", "C) Status (90°)", "D) Bukasis (>90°)"], correct: 3 },
{ q: "Koks kampas tarp v=(-1, -3) ir w=(0, 0) pagal skaliarinės sandaugos ženklą?", answers: ["A) Neapibrėžtas", "B) Bukasis (>90°)", "C) Aštrus (<90°)", "D) Status (90°)"], correct: 3 },
{ q: "Koks kampas tarp v=(3, -3) ir w=(-1, -3) pagal skaliarinės sandaugos ženklą?", answers: ["A) Visada 180°", "B) Status (90°)", "C) Bukasis (>90°)", "D) Aštrus (<90°)"], correct: 3 },
{ q: "Koks atstumo kvadratas tarp taškų (-2,-1) ir (1,3)?", answers: ["A) 29", "B) 26", "C) 25", "D) 23"], correct: 2 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = 1x^2 + 3x + 3", "B) y = 1(x-3)^2 + 3", "C) x = 1(y-3)^2 + 3", "D) y = (x+3) + 3"], correct: 1 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x+-3)^2 + (y+2)^2 = 16", "B) (x--3)^2 + (y-2)^2 = 16", "C) (x--3)^2 - (y-2)^2 = 16", "D) (x--3) + (y-2) = 4"], correct: 1 },
{ q: "Koks kampas tarp v=(0, -3) ir w=(1, -2) pagal skaliarinės sandaugos ženklą?", answers: ["A) Aštrus (<90°)", "B) Bukasis (>90°)", "C) Visada 180°", "D) Status (90°)"], correct: 0 },
{ q: "Koks kampas tarp v=(-1, -1) ir w=(-1, 2) pagal skaliarinės sandaugos ženklą?", answers: ["A) Visada 0°", "B) Bukasis (>90°)", "C) Aštrus (<90°)", "D) Status (90°)"], correct: 1 },
{ q: "Koks kampas tarp v=(0, 1) ir w=(2, 0) pagal skaliarinės sandaugos ženklą?", answers: ["A) Aštrus (<90°)", "B) Bukasis (>90°)", "C) Neapibrėžtas", "D) Status (90°)"], correct: 3 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x--2)^2 + (y-1)^2 = 16", "B) (x--2)^2 - (y-1)^2 = 16", "C) (x--2) + (y-1) = 4", "D) (x+-2)^2 + (y+1)^2 = 16"], correct: 0 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = (x+-2) + 1", "B) x = 2(y--2)^2 + 1", "C) y = 2(x--2)^2 + 1", "D) y = 2x^2 + -2x + 1"], correct: 2 },
{ q: "Koks atstumo kvadratas tarp taškų (0,3) ir (-4,0)?", answers: ["A) 25", "B) 23", "C) 29", "D) 26"], correct: 0 },
{ q: "Koks atstumo kvadratas tarp taškų (-5,1) ir (1,1)?", answers: ["A) 36", "B) 34", "C) 40", "D) 37"], correct: 0 },
{ q: "Koks kampas tarp v=(3, -3) ir w=(0, -1) pagal skaliarinės sandaugos ženklą?", answers: ["A) Status (90°)", "B) Visada 180°", "C) Aštrus (<90°)", "D) Bukasis (>90°)"], correct: 2 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x--1)^2 + (y--2)^2 = 16", "B) (x+-1)^2 + (y+-2)^2 = 16", "C) (x--1)^2 - (y--2)^2 = 16", "D) (x--1) + (y--2) = 4"], correct: 0 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = 2x^2 + 3x + 3", "B) x = 2(y-3)^2 + 3", "C) y = (x+3) + 3", "D) y = 2(x-3)^2 + 3"], correct: 3 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) y = -1(x-3)^2 + 3", "B) y = -1x^2 + 3x + 3", "C) x = -1(y-3)^2 + 3", "D) y = (x+3) + 3"], correct: 0 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x--3)^2 - (y-0)^2 = 25", "B) (x--3)^2 + (y-0)^2 = 25", "C) (x+-3)^2 + (y+0)^2 = 25", "D) (x--3) + (y-0) = 5"], correct: 1 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x--2) + (y--2) = 2", "B) (x+-2)^2 + (y+-2)^2 = 4", "C) (x--2)^2 - (y--2)^2 = 4", "D) (x--2)^2 + (y--2)^2 = 4"], correct: 3 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x+1)^2 + (y+3)^2 = 1", "B) (x-1)^2 - (y-3)^2 = 1", "C) (x-1) + (y-3) = 1", "D) (x-1)^2 + (y-3)^2 = 1"], correct: 3 },
{ q: "Kokia apskritimo su centru (h,k) ir spinduliu r standartinė lygtis?", answers: ["A) (x-2)^2 + (y-2)^2 = 9", "B) (x-2) + (y-2) = 3", "C) (x-2)^2 - (y-2)^2 = 9", "D) (x+2)^2 + (y+2)^2 = 9"], correct: 0 },
{ q: "Kokia parabolės viršūnės forma?", answers: ["A) x = -1(y-3)^2 + -3", "B) y = -1x^2 + 3x + -3", "C) y = (x+3) + -3", "D) y = -1(x-3)^2 + -3"], correct: 3 },
{ q: "Tegu A=[2, 3, 4], B=[1, 5, 7]. Koks A ∩ B?", answers: ["A) [1, 5, 7]", "B) [1, 2, 3, 4, 5, 7]", "C) [2, 3, 4]", "D) []"], correct: 3 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik simetriškas", "B) Kai yra refleksyvus, simetriškas ir tranzityvus", "C) Kai yra tik cikliškas", "D) Kai yra tik antisimetriškas"], correct: 1 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik cikliškas", "B) Kai yra refleksyvus, simetriškas ir tranzityvus", "C) Kai yra tik antisimetriškas", "D) Kai yra tik simetriškas"], correct: 1 },
{ q: "Kokia liekana r, kai 62 dalijama iš 7?", answers: ["A) 0", "B) 1", "C) 5", "D) 6"], correct: 3 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik antisimetriškas", "B) Kai yra tik simetriškas", "C) Kai yra refleksyvus, simetriškas ir tranzityvus", "D) Kai yra tik cikliškas"], correct: 2 },
{ q: "Tegu A=[3, 4, 6], B=[1, 2, 4]. Koks A ∩ B?", answers: ["A) [4]", "B) [1, 2, 3, 4, 6]", "C) [1, 2]", "D) [3, 6]"], correct: 0 },
{ q: "Jei p=False, q=True, kokia yra implikacijos p→q reikšmė?", answers: ["A) Neapibrėžta", "B) Priklauso nuo r", "C) False", "D) True"], correct: 3 },
{ q: "Tegu A=[2, 3, 4], B=[2, 6, 7]. Koks A ∩ B?", answers: ["A) [3, 4]", "B) [2, 3, 4, 6, 7]", "C) [2]", "D) [6, 7]"], correct: 2 },
{ q: "Jei p=True, q=False, kokia yra implikacijos p→q reikšmė?", answers: ["A) Neapibrėžta", "B) Priklauso nuo r", "C) False", "D) True"], correct: 2 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik simetriškas", "B) Kai yra tik cikliškas", "C) Kai yra tik antisimetriškas", "D) Kai yra refleksyvus, simetriškas ir tranzityvus"], correct: 3 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik cikliškas", "B) Kai yra tik antisimetriškas", "C) Kai yra refleksyvus, simetriškas ir tranzityvus", "D) Kai yra tik simetriškas"], correct: 2 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik antisimetriškas", "B) Kai yra tik simetriškas", "C) Kai yra tik cikliškas", "D) Kai yra refleksyvus, simetriškas ir tranzityvus"], correct: 3 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik simetriškas", "B) Kai yra refleksyvus, simetriškas ir tranzityvus", "C) Kai yra tik cikliškas", "D) Kai yra tik antisimetriškas"], correct: 1 },
{ q: "Kokia liekana r, kai 31 dalijama iš 8?", answers: ["A) 1", "B) 6", "C) 7", "D) 0"], correct: 2 },
{ q: "Kokia liekana r, kai 49 dalijama iš 9?", answers: ["A) 4", "B) 3", "C) 5", "D) 6"], correct: 0 },
{ q: "Tegu A=[1, 6, 7], B=[1, 3, 7]. Koks A ∩ B?", answers: ["A) [1, 3, 6, 7]", "B) [6]", "C) [1, 7]", "D) [3]"], correct: 2 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik cikliškas", "B) Kai yra refleksyvus, simetriškas ir tranzityvus", "C) Kai yra tik simetriškas", "D) Kai yra tik antisimetriškas"], correct: 1 },
{ q: "Kokia liekana r, kai 70 dalijama iš 6?", answers: ["A) 4", "B) 5", "C) 3", "D) 0"], correct: 0 },
{ q: "Tegu A=[3, 4, 7], B=[1, 4, 6]. Koks A ∩ B?", answers: ["A) [4]", "B) [1, 6]", "C) [3, 7]", "D) [1, 3, 4, 6, 7]"], correct: 0 },
{ q: "Kokia liekana r, kai 58 dalijama iš 3?", answers: ["A) 2", "B) 0", "C) 1", "D) 0"], correct: 2 },
{ q: "Jei p=True, q=True, kokia yra implikacijos p→q reikšmė?", answers: ["A) True", "B) Priklauso nuo r", "C) False", "D) Neapibrėžta"], correct: 0 },
{ q: "Jei p=True, q=False, kokia yra implikacijos p→q reikšmė?", answers: ["A) False", "B) Priklauso nuo r", "C) True", "D) Neapibrėžta"], correct: 0 },
{ q: "Kokia liekana r, kai 86 dalijama iš 4?", answers: ["A) 3", "B) 0", "C) 1", "D) 2"], correct: 3 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra refleksyvus, simetriškas ir tranzityvus", "B) Kai yra tik antisimetriškas", "C) Kai yra tik simetriškas", "D) Kai yra tik cikliškas"], correct: 0 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik antisimetriškas", "B) Kai yra refleksyvus, simetriškas ir tranzityvus", "C) Kai yra tik cikliškas", "D) Kai yra tik simetriškas"], correct: 1 },
{ q: "Kokia liekana r, kai 48 dalijama iš 5?", answers: ["A) 3", "B) 0", "C) 2", "D) 4"], correct: 0 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik simetriškas", "B) Kai yra tik cikliškas", "C) Kai yra tik antisimetriškas", "D) Kai yra refleksyvus, simetriškas ir tranzityvus"], correct: 3 },
{ q: "Kada aibės santykis R ⊆ AxA yra ekvivalentiškumo santykis?", answers: ["A) Kai yra tik antisimetriškas", "B) Kai yra refleksyvus, simetriškas ir tranzityvus", "C) Kai yra tik cikliškas", "D) Kai yra tik simetriškas"], correct: 1 },
{ q: "Kokia liekana r, kai 71 dalijama iš 11?", answers: ["A) 4", "B) 6", "C) 5", "D) 7"], correct: 2 },
{ q: "Rask išvestinę: f(x) = 1x^4.", answers: ["A) f'(x) = 1x^3", "B) f'(x) = 4x^0", "C) f'(x) = 4x^4", "D) f'(x) = 4x^3"], correct: 3 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 4x dx.", answers: ["A) 4x^2 + C", "B) 4ln|x| + C", "C) 2.0x^2 + C", "D) 4x + C"], correct: 2 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) sin(x)", "B) cos(x)", "C) -cos(x)", "D) -sin(x)"], correct: 1 },
{ q: "Rask išvestinę: f(x) = 3x^4.", answers: ["A) f'(x) = 12x^3", "B) f'(x) = 3x^3", "C) f'(x) = 12x^4", "D) f'(x) = 4x^2"], correct: 0 },
{ q: "Apskaičiuok ribą: lim_→0 (sin(5x)/x).", answers: ["A) Neegzistuoja", "B) 6", "C) 5", "D) 0"], correct: 2 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) -sin(x)", "B) sin(x)", "C) cos(x)", "D) -cos(x)"], correct: 2 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) -cos(x)", "B) cos(x)", "C) -sin(x)", "D) sin(x)"], correct: 1 },
{ q: "Apskaičiuok ribą: lim_→0 (sin(2x)/x).", answers: ["A) 0", "B) 2", "C) 3", "D) Neegzistuoja"], correct: 1 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) -sin(x)", "B) -cos(x)", "C) sin(x)", "D) cos(x)"], correct: 3 },
{ q: "Rask išvestinę: f(x) = 1x^2.", answers: ["A) f'(x) = 2x^0", "B) f'(x) = 1x^1", "C) f'(x) = 2x^1", "D) f'(x) = 2x^2"], correct: 2 },
{ q: "Apskaičiuok ribą: lim_→0 (sin(1x)/x).", answers: ["A) 2", "B) Neegzistuoja", "C) 1", "D) 0"], correct: 2 },
{ q: "Rask išvestinę: f(x) = 2x^6.", answers: ["A) f'(x) = 6x^1", "B) f'(x) = 12x^6", "C) f'(x) = 12x^5", "D) f'(x) = 2x^5"], correct: 2 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) cos(x)", "B) -cos(x)", "C) sin(x)", "D) -sin(x)"], correct: 0 },
{ q: "Rask išvestinę: f(x) = 1x^6.", answers: ["A) f'(x) = 1x^5", "B) f'(x) = 6x^6", "C) f'(x) = 6x^5", "D) f'(x) = 6x^0"], correct: 2 },
{ q: "Apskaičiuok ribą: lim_→0 (sin(6x)/x).", answers: ["A) Neegzistuoja", "B) 0", "C) 6", "D) 7"], correct: 2 },
{ q: "Apskaičiuok ribą: lim_→0 (sin(1x)/x).", answers: ["A) 0", "B) Neegzistuoja", "C) 1", "D) 2"], correct: 2 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 6x dx.", answers: ["A) 6x + C", "B) 6x^2 + C", "C) 3.0x^2 + C", "D) 6ln|x| + C"], correct: 2 },
{ q: "Rask išvestinę: f(x) = 2x^2.", answers: ["A) f'(x) = 4x^1", "B) f'(x) = 2x^1", "C) f'(x) = 2x^1", "D) f'(x) = 4x^2"], correct: 0 },
{ q: "Rask išvestinę: f(x) = 4x^2.", answers: ["A) f'(x) = 4x^1", "B) f'(x) = 8x^1", "C) f'(x) = 2x^3", "D) f'(x) = 8x^2"], correct: 1 },
{ q: "Rask išvestinę: f(x) = 2x^5.", answers: ["A) f'(x) = 10x^4", "B) f'(x) = 10x^5", "C) f'(x) = 2x^4", "D) f'(x) = 5x^1"], correct: 0 },
{ q: "Apskaičiuok ribą: lim_→0 (sin(7x)/x).", answers: ["A) Neegzistuoja", "B) 0", "C) 8", "D) 7"], correct: 3 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 4x dx.", answers: ["A) 4ln|x| + C", "B) 4x + C", "C) 4x^2 + C", "D) 2.0x^2 + C"], correct: 3 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 6x dx.", answers: ["A) 6x^2 + C", "B) 6ln|x| + C", "C) 3.0x^2 + C", "D) 6x + C"], correct: 2 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 2x dx.", answers: ["A) 2x^2 + C", "B) 2ln|x| + C", "C) 1.0x^2 + C", "D) 2x + C"], correct: 2 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 5x dx.", answers: ["A) 5x + C", "B) 2.5x^2 + C", "C) 5x^2 + C", "D) 5ln|x| + C"], correct: 1 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) -cos(x)", "B) sin(x)", "C) -sin(x)", "D) cos(x)"], correct: 3 },
{ q: "Apskaičiuok neapibrėžtinį integralą ∫ 1x dx.", answers: ["A) 1x^2 + C", "B) 0.5x^2 + C", "C) 1x + C", "D) 1ln|x| + C"], correct: 1 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) -sin(x)", "B) cos(x)", "C) -cos(x)", "D) sin(x)"], correct: 1 },
{ q: "Kokia yra sin(x) išvestinė?", answers: ["A) sin(x)", "B) -cos(x)", "C) -sin(x)", "D) cos(x)"], correct: 3 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = kx + C", "B) y = C e^{kx}", "C) y = C ln x", "D) y = Cx^k"], correct: 1 },
{ q: "Apskaičiuok ∫ x e^x dx.", answers: ["A) x e^x + C", "B) x e^x - e^x + C", "C) e^x + C", "D) x^2 e^x + C"], correct: 1 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = Cx^k", "B) y = C ln x", "C) y = kx + C", "D) y = C e^{kx}"], correct: 3 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) 1/(1+r)", "B) 1/(1-r)", "C) r/(1-r)", "D) 1-r"], correct: 1 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = C ln x", "B) y = C e^{kx}", "C) y = kx + C", "D) y = Cx^k"], correct: 1 },
{ q: "Apskaičiuok ∫ x e^x dx.", answers: ["A) e^x + C", "B) x e^x - e^x + C", "C) x e^x + C", "D) x^2 e^x + C"], correct: 1 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = Cx^k", "B) y = C ln x", "C) y = C e^{kx}", "D) y = kx + C"], correct: 2 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) 1-r", "B) r/(1-r)", "C) 1/(1-r)", "D) 1/(1+r)"], correct: 2 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 1x^2 + 4y.", answers: ["A) 2x", "B) 1x", "C) 4", "D) 8y"], correct: 0 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = Cx^k", "B) y = C e^{kx}", "C) y = C ln x", "D) y = kx + C"], correct: 1 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = C e^{kx}", "B) y = Cx^k", "C) y = kx + C", "D) y = C ln x"], correct: 0 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = Cx^k", "B) y = kx + C", "C) y = C e^{kx}", "D) y = C ln x"], correct: 2 },
{ q: "Apskaičiuok ∫ x e^x dx.", answers: ["A) x e^x + C", "B) x e^x - e^x + C", "C) e^x + C", "D) x^2 e^x + C"], correct: 1 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = kx + C", "B) y = Cx^k", "C) y = C e^{kx}", "D) y = C ln x"], correct: 2 },
{ q: "Kokia yra bendroji lygties y' = ky sprendinio forma?", answers: ["A) y = Cx^k", "B) y = kx + C", "C) y = C ln x", "D) y = C e^{kx}"], correct: 3 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 4x^2 + 3y.", answers: ["A) 3", "B) 6y", "C) 4x", "D) 8x"], correct: 3 },
{ q: "Apskaičiuok ∫ x e^x dx.", answers: ["A) x e^x + C", "B) x^2 e^x + C", "C) x e^x - e^x + C", "D) e^x + C"], correct: 2 },
{ q: "Apskaičiuok ∫ x e^x dx.", answers: ["A) x^2 e^x + C", "B) e^x + C", "C) x e^x + C", "D) x e^x - e^x + C"], correct: 3 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) 1/(1+r)", "B) r/(1-r)", "C) 1-r", "D) 1/(1-r)"], correct: 3 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) 1/(1-r)", "B) r/(1-r)", "C) 1-r", "D) 1/(1+r)"], correct: 0 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) r/(1-r)", "B) 1-r", "C) 1/(1-r)", "D) 1/(1+r)"], correct: 2 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 2x^2 + 3y.", answers: ["A) 6y", "B) 4x", "C) 2x", "D) 3"], correct: 1 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 5x^2 + 4y.", answers: ["A) 10x", "B) 8y", "C) 4", "D) 5x"], correct: 0 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) 1-r", "B) 1/(1-r)", "C) 1/(1+r)", "D) r/(1-r)"], correct: 1 },
{ q: "Kokia yra geometrinės eilutės suma Σ_{k=0..∞} r^k, kai |r|<1?", answers: ["A) r/(1-r)", "B) 1/(1-r)", "C) 1-r", "D) 1/(1+r)"], correct: 1 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 3x^2 + 4y.", answers: ["A) 4", "B) 6x", "C) 8y", "D) 3x"], correct: 1 },
{ q: "Apskaičiuok ∫ x e^x dx.", answers: ["A) x^2 e^x + C", "B) x e^x - e^x + C", "C) e^x + C", "D) x e^x + C"], correct: 1 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 5x^2 + 4y.", answers: ["A) 10x", "B) 8y", "C) 5x", "D) 4"], correct: 0 },
{ q: "Rask ∂/∂x funkcijai f(x,y)= 5x^2 + 2y.", answers: ["A) 4y", "B) 10x", "C) 5x", "D) 2"], correct: 1 },
{ q: "Kokia duomenų struktūra realizuoja LIFO principą?", answers: ["A) Eilė (queue)", "B) Medis (tree)", "C) Stekas (stack)", "D) Grafas (graph)"], correct: 2 },
{ q: "Kokia duomenų struktūra realizuoja FIFO principą?", answers: ["A) Hash lentelė", "B) Heap", "C) Stekas (stack)", "D) Eilė (queue)"], correct: 3 },
{ q: "Koks yra tipinis binarinės paieškos sudėtingumas?", answers: ["A) O(log n)", "B) O(n)", "C) O(1)", "D) O(n log n)"], correct: 0 },
{ q: "Ką daro hash lentelė?", answers: ["A) Visada išrūšiuoja masyvą", "B) Visada veikia be kolizijų", "C) Visada saugo tik sveikuosius", "D) Raktą susieja su reikšme naudojant maišos funkciją"], correct: 3 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Tėvas ≥ vaikai", "B) Visada subalansuotas kaip AVL", "C) Visada be dublikatų", "D) Tėvas ≤ vaikai"], correct: 0 },
{ q: "Kas yra amortizuotas sudėtingumas?", answers: ["A) Didžiausia vienos operacijos kaina", "B) Atminties sunaudojimas", "C) Vidutinis kaina per operacijų seką", "D) Tikslus laikas nanosekundėmis"], correct: 2 },
{ q: "Kas yra amortizuotas sudėtingumas?", answers: ["A) Atminties sunaudojimas", "B) Vidutinis kaina per operacijų seką", "C) Tikslus laikas nanosekundėmis", "D) Didžiausia vienos operacijos kaina"], correct: 1 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Visi vaikai turi po 3 vaikus", "B) Kairėje didesni, dešinėje mažesni", "C) Visos viršūnės turi vienodą laipsnį", "D) Kairėje mažesni, dešinėje didesni (pagal raktą)"], correct: 3 },
{ q: "Kuo BFS skiriasi nuo DFS?", answers: ["A) BFS veikia tik medžiuose", "B) BFS visada greitesnis už DFS", "C) DFS naudoja tik heap", "D) BFS naudoja eilę ir eina lygiais, DFS gilinasi rekursyviai/stack"], correct: 3 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Tėvas ≥ vaikai", "B) Tėvas ≤ vaikai", "C) Visada subalansuotas kaip AVL", "D) Visada be dublikatų"], correct: 0 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Tėvas ≥ vaikai", "B) Visada subalansuotas kaip AVL", "C) Visada be dublikatų", "D) Tėvas ≤ vaikai"], correct: 0 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Visada be dublikatų", "B) Visada subalansuotas kaip AVL", "C) Tėvas ≥ vaikai", "D) Tėvas ≤ vaikai"], correct: 2 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Tėvas ≤ vaikai", "B) Visada subalansuotas kaip AVL", "C) Tėvas ≥ vaikai", "D) Visada be dublikatų"], correct: 2 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Tėvas ≥ vaikai", "B) Visada be dublikatų", "C) Tėvas ≤ vaikai", "D) Visada subalansuotas kaip AVL"], correct: 0 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Visos viršūnės turi vienodą laipsnį", "B) Kairėje didesni, dešinėje mažesni", "C) Visi vaikai turi po 3 vaikus", "D) Kairėje mažesni, dešinėje didesni (pagal raktą)"], correct: 3 },
{ q: "Kas yra amortizuotas sudėtingumas?", answers: ["A) Didžiausia vienos operacijos kaina", "B) Tikslus laikas nanosekundėmis", "C) Vidutinis kaina per operacijų seką", "D) Atminties sunaudojimas"], correct: 2 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje didesni, dešinėje mažesni", "B) Visi vaikai turi po 3 vaikus", "C) Visos viršūnės turi vienodą laipsnį", "D) Kairėje mažesni, dešinėje didesni (pagal raktą)"], correct: 3 },
{ q: "Kas yra amortizuotas sudėtingumas?", answers: ["A) Atminties sunaudojimas", "B) Tikslus laikas nanosekundėmis", "C) Vidutinis kaina per operacijų seką", "D) Didžiausia vienos operacijos kaina"], correct: 2 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje didesni, dešinėje mažesni", "B) Visi vaikai turi po 3 vaikus", "C) Visos viršūnės turi vienodą laipsnį", "D) Kairėje mažesni, dešinėje didesni (pagal raktą)"], correct: 3 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Visada subalansuotas kaip AVL", "B) Tėvas ≤ vaikai", "C) Tėvas ≥ vaikai", "D) Visada be dublikatų"], correct: 2 },
{ q: "Kas yra (max) heap savybė?", answers: ["A) Visada be dublikatų", "B) Tėvas ≤ vaikai", "C) Tėvas ≥ vaikai", "D) Visada subalansuotas kaip AVL"], correct: 2 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje didesni, dešinėje mažesni", "B) Kairėje mažesni, dešinėje didesni (pagal raktą)", "C) Visi vaikai turi po 3 vaikus", "D) Visos viršūnės turi vienodą laipsnį"], correct: 1 },
{ q: "Kas yra amortizuotas sudėtingumas?", answers: ["A) Vidutinis kaina per operacijų seką", "B) Didžiausia vienos operacijos kaina", "C) Tikslus laikas nanosekundėmis", "D) Atminties sunaudojimas"], correct: 0 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje didesni, dešinėje mažesni", "B) Visi vaikai turi po 3 vaikus", "C) Kairėje mažesni, dešinėje didesni (pagal raktą)", "D) Visos viršūnės turi vienodą laipsnį"], correct: 2 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje didesni, dešinėje mažesni", "B) Visos viršūnės turi vienodą laipsnį", "C) Kairėje mažesni, dešinėje didesni (pagal raktą)", "D) Visi vaikai turi po 3 vaikus"], correct: 2 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje mažesni, dešinėje didesni (pagal raktą)", "B) Kairėje didesni, dešinėje mažesni", "C) Visos viršūnės turi vienodą laipsnį", "D) Visi vaikai turi po 3 vaikus"], correct: 0 },
{ q: "Kokia yra binarinio paieškos medžio (BST) savybė?", answers: ["A) Kairėje mažesni, dešinėje didesni (pagal raktą)", "B) Kairėje didesni, dešinėje mažesni", "C) Visos viršūnės turi vienodą laipsnį", "D) Visi vaikai turi po 3 vaikus"], correct: 0 },
{ q: "Kuo BFS skiriasi nuo DFS?", answers: ["A) BFS visada greitesnis už DFS", "B) BFS naudoja eilę ir eina lygiais, DFS gilinasi rekursyviai/stack", "C) BFS veikia tik medžiuose", "D) DFS naudoja tik heap"], correct: 1 },
{ q: "Kiek yra kombinacijų C(9,2)?", answers: ["A) 35", "B) 36", "C) 38", "D) 37"], correct: 1 },
{ q: "Kiek yra permutacijų iš 5 skirtingų elementų?", answers: ["A) 119", "B) 24", "C) 120", "D) 125"], correct: 2 },
{ q: "Kodėl Blast algoritmas yra efektyvesnis nei FASTA?", answers: ["A) efektyvesnis, nes veikia greičiau su sudėtingomis užklausomis", "B) Trumpesis", "C) Tiksliau įvertina panašumą, nes naudoja globaliaus palyginimus", "D) Visi atsakymai teisingi"], correct: 0 },
{ q: "Kiek briaunų turi medis su 5 viršūnių?", answers: ["A) 3", "B) 10", "C) 5", "D) 4"], correct: 3 },
{ q: "Kas yra transkripcija bioinformatikoje?", answers: ["A) Kodavimas iš DNR į RNR", "B) Kodavimas iš RNR į DNR", "C) Aminorūščių pakeitimo matricos dalis", "D) Sekos etropijos dalis"], correct: 0 },
{ q: "Kiek yra permutacijų iš 5 skirtingų elementų?", answers: ["A) 24", "B) 125", "C) 119", "D) 120"], correct: 3 },
{ q: "Kiek yra kombinacijų C(9,2)?", answers: ["A) 37", "B) 38", "C) 36", "D) 35"], correct: 2 },
{ q: "Kiek yra kombinacijų C(5,2)?", answers: ["A) 11", "B) 12", "C) 9", "D) 10"], correct: 3 },
{ q: "Kiek yra kombinacijų C(5,4)?", answers: ["A) 6", "B) 7", "C) 5", "D) 4"], correct: 2 },
{ q: "Kiek briaunų turi medis su 6 viršūnių?", answers: ["A) 12", "B) 4", "C) 5", "D) 6"], correct: 2 },
{ q: "Kiek yra kombinacijų C(5,2)?", answers: ["A) 12", "B) 11", "C) 9", "D) 10"], correct: 3 },
{ q: "Kiek briaunų turi medis su 6 viršūnių?", answers: ["A) 12", "B) 4", "C) 5", "D) 6"], correct: 2 },
{ q: "Kas yra transliacija bioinformatikoje?", answers: ["A) Ribosomos skaito iRNR kodonus", "B) Ribosomos skaito iRNR dikodonus", "C) Ribosomos skaito uRNR kodonus", "D) Ribosomos skaito uRNR dikodonus"], correct: 0 },
{ q: "Genų paieškos metodų klasė?", answers: ["A) Homologija paremti", "B) Ab initio metodai", "C) Abc initio metodai", "D) A ir B atsakymai teisingi"], correct: 3 },
{ q: "Į ką grupuojami genai siekiant išsspręsti bioinformatikos uždavinį", answers: ["A) Į operonus", "B) Į oponus", "C) Į dikodonus", "D) Į kodonus"], correct: 0 },
{ q: "Kas yra Thumb zone?", answers: ["A) Ekrano sritis, kurią vartotojas gali pasiekti nykščiu", "B) Ekrano sritis, kurią vartotojas negali pasiekti nykščiu", "C) Nėra teisingo atsakymo"], correct: 0 },
{ q: "Kiek briaunų turi medis su 5 viršūnių?", answers: ["A) 5", "B) 4", "C) 3", "D) 10"], correct: 1 },
{ q: "Heuristinio metodo tikslas (HCI)?", answers: ["A) Rasti bendras sąsajos problemas", "B) Įvertinti naudotojo užduoties atlikimo lengvumą", "C) Įvertinti naudotojo užduoties atlikimo sunkumą", "D) teisingo atsakymo nėra"], correct: 0 },
{ q: "Kiek yra permutacijų iš 4 skirtingų elementų?", answers: ["A) 23", "B) 6", "C) 24", "D) 28"], correct: 2 },
{ q: "Kiek yra kombinacijų C(9,2)?", answers: ["A) 37", "B) 38", "C) 36", "D) 35"], correct: 2 },
{ q: "Kuris teiginys apie virtualią mašiną yra neteisingas?", answers: ["A) Fiziškai neegzistuoja", "B) Panašu į RM", "C) Gali valdyti vartotojo programas", "D) VM sąvoka nenaudojama mašinos galimybėms apibrėžti"], correct: 3 },
{ q: "Kiek yra permutacijų iš 7 skirtingų elementų?", answers: ["A) 5040", "B) 720", "C) 5039", "D) 5047"], correct: 0 },
{ q: "Kiek yra permutacijų iš 6 skirtingų elementų?", answers: ["A) 719", "B) 720", "C) 726", "D) 120"], correct: 1 },
{ q: "Kiek briaunų turi medis su 7 viršūnių?", answers: ["A) 7", "B) 14", "C) 5", "D) 6"], correct: 3 },
{ q: "Kiek briaunų turi medis su 6 viršūnių?", answers: ["A) 12", "B) 5", "C) 6", "D) 4"], correct: 1 },
{ q: "Kiek briaunų turi medis su 11 viršūnių?", answers: ["A) 9", "B) 22", "C) 11", "D) 10"], correct: 3 },
{ q: "Kam reikalingas kanalų registras", answers: ["A) Nes skirtas atminčiai", "B) Ne jo neveiktų flag'as", "C) Abu atsakymai teisingi", "D) Abu atsakymai neteisingi"], correct: 0 },
{ q: "Kiek briaunų turi medis su 7 viršūnių?", answers: ["A) 7", "B) 6", "C) 5", "D) 14"], correct: 1 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra dvitį", "B) Kai grafas yra aciklinis kryptinis (DAG)", "C) Kai grafas yra pilnas", "D) Kai grafas turi neigiamų briaunų"], correct: 1 },
{ q: "Kaip atpažinti dvitį (bipartite) grafą?", answers: ["A) Grafas neturi jokių ciklų", "B) Grafas neturi nelyginio ilgio ciklų", "C) Grafas visada yra medis", "D) Grafas turi lygiai 2 viršūnes"], correct: 1 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra dvitį", "B) Kai grafas turi neigiamų briaunų", "C) Kai grafas yra aciklinis kryptinis (DAG)", "D) Kai grafas yra pilnas"], correct: 2 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas turi neigiamų briaunų", "B) Kai grafas yra aciklinis kryptinis (DAG)", "C) Kai grafas yra dvitį", "D) Kai grafas yra pilnas"], correct: 1 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Topologinę rikiuotę", "B) Minimalų dengiantį medį (MST)", "C) Trumpiausią kelią tarp dviejų viršūnių", "D) Didžiausią srautą"], correct: 1 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Topologinę rikiuotę", "B) Minimalų dengiantį medį (MST)", "C) Trumpiausią kelią tarp dviejų viršūnių", "D) Didžiausią srautą"], correct: 1 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Minimalų dengiantį medį (MST)", "B) Topologinę rikiuotę", "C) Didžiausią srautą", "D) Trumpiausią kelią tarp dviejų viršūnių"], correct: 0 },
{ q: "Kaip atpažinti dvitį (bipartite) grafą?", answers: ["A) Grafas turi lygiai 2 viršūnes", "B) Grafas visada yra medis", "C) Grafas neturi nelyginio ilgio ciklų", "D) Grafas neturi jokių ciklų"], correct: 2 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Trumpiausią kelią tarp dviejų viršūnių", "B) Minimalų dengiantį medį (MST)", "C) Topologinę rikiuotę", "D) Didžiausią srautą"], correct: 1 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Didžiausią srautą", "B) Trumpiausią kelią tarp dviejų viršūnių", "C) Topologinę rikiuotę", "D) Minimalų dengiantį medį (MST)"], correct: 3 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Minimalų dengiantį medį (MST)", "B) Didžiausią srautą", "C) Topologinę rikiuotę", "D) Trumpiausią kelią tarp dviejų viršūnių"], correct: 0 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas turi neigiamų briaunų", "B) Kai grafas yra dvitį", "C) Kai grafas yra aciklinis kryptinis (DAG)", "D) Kai grafas yra pilnas"], correct: 2 },
{ q: "Kada galima taikyti Dijkstros algoritmą?", answers: ["A) Tik kai grafas medis", "B) Kai yra neigiami ciklai", "C) Kai briaunų svoriai yra neigiamių neturintys (≥0)", "D) Tik kai grafas pilnas"], correct: 2 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra pilnas", "B) Kai grafas turi neigiamų briaunų", "C) Kai grafas yra dvitį", "D) Kai grafas yra aciklinis kryptinis (DAG)"], correct: 3 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra aciklinis kryptinis (DAG)", "B) Kai grafas yra dvitį", "C) Kai grafas yra pilnas", "D) Kai grafas turi neigiamų briaunų"], correct: 0 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra pilnas", "B) Kai grafas turi neigiamų briaunų", "C) Kai grafas yra dvitį", "D) Kai grafas yra aciklinis kryptinis (DAG)"], correct: 3 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas turi neigiamų briaunų", "B) Kai grafas yra dvitį", "C) Kai grafas yra pilnas", "D) Kai grafas yra aciklinis kryptinis (DAG)"], correct: 3 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas turi neigiamų briaunų", "B) Kai grafas yra pilnas", "C) Kai grafas yra aciklinis kryptinis (DAG)", "D) Kai grafas yra dvitį"], correct: 2 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Topologinę rikiuotę", "B) Didžiausią srautą", "C) Trumpiausią kelią tarp dviejų viršūnių", "D) Minimalų dengiantį medį (MST)"], correct: 3 },
{ q: "Kaip atpažinti bipartite grafą?", answers: ["A) Grafas neturi jokių ciklų", "B) Grafas neturi nelyginio ilgio ciklų", "C) Grafas visada yra medis", "D) Grafas turi lygiai 2 viršūnes"], correct: 1 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra pilnas", "B) Kai grafas yra aciklinis kryptinis (DAG)", "C) Kai grafas yra dvitį", "D) Kai grafas turi neigiamų briaunų"], correct: 1 },
{ q: "Kaip atpažinti bipartite grafą?", answers: ["A) Grafas neturi nelyginio ilgio ciklų", "B) Grafas turi lygiai 2 viršūnes", "C) Grafas neturi jokių ciklų", "D) Grafas visada yra medis"], correct: 0 },
{ q: "Kada galima taikyti Dijkstros algoritmą?", answers: ["A) Kai yra neigiami ciklai", "B) Kai briaunų svoriai yra neigiamių neturintys (≥0)", "C) Tik kai grafas pilnas", "D) Tik kai grafas medis"], correct: 1 },
{ q: "Kaip atpažinti bipartite grafą?", answers: ["A) Grafas visada yra medis", "B) Grafas turi lygiai 2 viršūnes", "C) Grafas neturi jokių ciklų", "D) Grafas neturi nelyginio ilgio ciklų"], correct: 3 },
{ q: "Kada galima taikyti Dijkstros algoritmą?", answers: ["A) Tik kai grafas pilnas", "B) Tik kai grafas medis", "C) Kai yra neigiami ciklai", "D) Kai briaunų svoriai yra neigiamių neturintys (≥0)"], correct: 3 },
{ q: "Ką randa Kruskal/Prim algoritmai?", answers: ["A) Minimalų dengiantį medį (MST)", "B) Topologinę rikiuotę", "C) Didžiausią srautą", "D) Trumpiausią kelią tarp dviejų viršūnių"], correct: 0 },
{ q: "Kada galima taikyti Dijkstros algoritmą?", answers: ["A) Kai yra neigiami ciklai", "B) Kai briaunų svoriai yra neigiamių neturintys (≥0)", "C) Tik kai grafas pilnas", "D) Tik kai grafas medis"], correct: 1 },
{ q: "Kada egzistuoja topologinė rikiuotė?", answers: ["A) Kai grafas yra dvitį", "B) Kai grafas turi neigiamų briaunų", "C) Kai grafas yra pilnas", "D) Kai grafas yra aciklinis kryptinis (DAG)"], correct: 3 },
{ q: "Kas yra Tiuringo mašina?", answers: ["A) Abstraktus skaičiavimo modelis su juosta ir būsenomis", "B) Šifravimo raktas", "C) Duomenų bazės modelis", "D) CPU kešo algoritmas"], correct: 0 },
{ q: "Kas yra neapsprendžiamumas (undecidability)?", answers: ["A) Kai duomenys per dideli RAM", "B) Kai nėra algoritmo, kuris visais atvejais teisingai nuspręstų problemą", "C) Kai programa turi bugų", "D) Kai algoritmas lėtas"], correct: 1 },
{ q: "Ką teigia Halting problem?", answers: ["A) Visos programos sustoja", "B) Neįmanoma bendrai nuspręsti, ar programa sustos", "C) Nė viena programa nesustoja", "D) Sustojimą lemia tik OS"], correct: 1 },
{ q: "Kas yra redukcija (A ≤ B)?", answers: ["A) A ir B yra tas pats", "B) Problemos A suvedimas į B taip, kad B sprendimas duotų A sprendimą", "C) Atminties sumažinimas", "D) B suvedimas į A tik be prasmės"], correct: 1 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Formali sistema funkcijoms ir skaičiavimui aprašyti", "B) Duomenų bazės indeksas", "C) Rūšiavimo algoritmas", "D) Tinklo protokolas"], correct: 0 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Rekursija su begaliniu ciklu", "B) Tik objektų paveldėjimas", "C) Rekursijos forma su garantuotu užbaigimu", "D) Tik atsitiktinis skaičiavimas"], correct: 2 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Visi grafai dvitiai", "B) Kompiuteriai visada lygiagretūs", "C) Visi algoritmai yra O(1)", "D) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis"], correct: 3 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Formali sistema funkcijoms ir skaičiavimui aprašyti", "B) Rūšiavimo algoritmas", "C) Duomenų bazės indeksas", "D) Tinklo protokolas"], correct: 0 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Tik objektų paveldėjimas", "B) Rekursija su begaliniu ciklu", "C) Tik atsitiktinis skaičiavimas", "D) Rekursijos forma su garantuotu užbaigimu"], correct: 3 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Visi algoritmai yra O(1)", "B) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "C) Kompiuteriai visada lygiagretūs", "D) Visi grafai dvitiai"], correct: 1 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Tinklo protokolas", "B) Formali sistema funkcijoms ir skaičiavimui aprašyti", "C) Rūšiavimo algoritmas", "D) Duomenų bazės indeksas"], correct: 1 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Tik atsitiktinis skaičiavimas", "B) Tik objektų paveldėjimas", "C) Rekursijos forma su garantuotu užbaigimu", "D) Rekursija su begaliniu ciklu"], correct: 2 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Kompiuteriai visada lygiagretūs", "B) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "C) Visi grafai dvitiai", "D) Visi algoritmai yra O(1)"], correct: 1 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Formali sistema funkcijoms ir skaičiavimui aprašyti", "B) Tinklo protokolas", "C) Duomenų bazės indeksas", "D) Rūšiavimo algoritmas"], correct: 0 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Tik objektų paveldėjimas", "B) Rekursijos forma su garantuotu užbaigimu", "C) Rekursija su begaliniu ciklu", "D) Tik atsitiktinis skaičiavimas"], correct: 1 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Kompiuteriai visada lygiagretūs", "B) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "C) Visi algoritmai yra O(1)", "D) Visi grafai dvitiai"], correct: 1 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Formali sistema funkcijoms ir skaičiavimui aprašyti", "B) Rūšiavimo algoritmas", "C) Duomenų bazės indeksas", "D) Tinklo protokolas"], correct: 0 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Tik atsitiktinis skaičiavimas", "B) Rekursijos forma su garantuotu užbaigimu", "C) Rekursija su begaliniu ciklu", "D) Tik objektų paveldėjimas"], correct: 1 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Kompiuteriai visada lygiagretūs", "B) Visi algoritmai yra O(1)", "C) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "D) Visi grafai dvitiai"], correct: 2 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Duomenų bazės indeksas", "B) Rūšiavimo algoritmas", "C) Formali sistema funkcijoms ir skaičiavimui aprašyti", "D) Tinklo protokolas"], correct: 2 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Rekursijos forma su garantuotu užbaigimu", "B) Tik atsitiktinis skaičiavimas", "C) Rekursija su begaliniu ciklu", "D) Tik objektų paveldėjimas"], correct: 0 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Visi algoritmai yra O(1)", "B) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "C) Kompiuteriai visada lygiagretūs", "D) Visi grafai dvitiai"], correct: 1 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Duomenų bazės indeksas", "B) Rūšiavimo algoritmas", "C) Formali sistema funkcijoms ir skaičiavimui aprašyti", "D) Tinklo protokolas"], correct: 2 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Rekursija su begaliniu ciklu", "B) Tik objektų paveldėjimas", "C) Rekursijos forma su garantuotu užbaigimu", "D) Tik atsitiktinis skaičiavimas"], correct: 2 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Visi grafai dvitiai", "B) Visi algoritmai yra O(1)", "C) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "D) Kompiuteriai visada lygiagretūs"], correct: 2 },
{ q: "Kas yra lambda skaičiavimas?", answers: ["A) Rūšiavimo algoritmas", "B) Duomenų bazės indeksas", "C) Tinklo protokolas", "D) Formali sistema funkcijoms ir skaičiavimui aprašyti"], correct: 3 },
{ q: "Kas yra primityvi rekursija?", answers: ["A) Tik objektų paveldėjimas", "B) Tik atsitiktinis skaičiavimas", "C) Rekursijos forma su garantuotu užbaigimu", "D) Rekursija su begaliniu ciklu"], correct: 2 },
{ q: "Ką reiškia 'Church–Turing tezė'?", answers: ["A) Visi algoritmai yra O(1)", "B) Intuityviai skaičiuojamos funkcijos sutampa su Tiuringo mašinos skaičiuojamomis", "C) Visi grafai dvitiai", "D) Kompiuteriai visada lygiagretūs"], correct: 1 },
{ q: "Pagal Master teoremą, T(n)=2T(n/2)+n yra:", answers: ["A) O(n)", "B) O(n^2)", "C) O(n log n)", "D) O(log n)"], correct: 2 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai naudojamas šifravimas", "B) Kai nėra ciklų", "C) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "D) Kai grafas dvitį"], correct: 2 },
{ q: "Pagal Master teoremą, T(n)=2T(n/2)+n yra:", answers: ["A) O(n^2)", "B) O(log n)", "C) O(n)", "D) O(n log n)"], correct: 3 },
{ q: "Pagal Master teoremą, T(n)=2T(n/2)+n yra:", answers: ["A) O(log n)", "B) O(n log n)", "C) O(n)", "D) O(n^2)"], correct: 1 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Tikslus laikas sekundėmis", "B) Augimo tvarka proporcinga n log n dideliems n", "C) Visada greičiau už O(n)", "D) Tik atminties sunaudojimas"], correct: 1 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Tik atminties sunaudojimas", "B) Augimo tvarka proporcinga n log n dideliems n", "C) Tikslus laikas sekundėmis", "D) Visada greičiau už O(n)"], correct: 1 },
{ q: "Pagal Master teoremą, T(n)=2T(n/2)+n yra:", answers: ["A) O(n)", "B) O(n log n)", "C) O(log n)", "D) O(n^2)"], correct: 1 },
{ q: "Koks yra informacinis apatinis rėžis palyginiminiu rūšiavimu?", answers: ["A) Ω(log n)", "B) Ω(n)", "C) Ω(n log n)", "D) Ω(n^2)"], correct: 2 },
{ q: "Pagal Master teoremą, T(n)=2T(n/2)+n yra:", answers: ["A) O(log n)", "B) O(n)", "C) O(n log n)", "D) O(n^2)"], correct: 2 },
{ q: "Pagal Master teoremą, T(n)=2T(n/2)+n yra:", answers: ["A) O(n log n)", "B) O(n^2)", "C) O(log n)", "D) O(n)"], correct: 0 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "B) Kai naudojamas šifravimas", "C) Kai grafas dvitį", "D) Kai nėra ciklų"], correct: 0 },
{ q: "Koks yra informacinis apatinis rėžis palyginiminiu rūšiavimu?", answers: ["A) Ω(log n)", "B) Ω(n)", "C) Ω(n^2)", "D) Ω(n log n)"], correct: 3 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Tikslus laikas sekundėmis", "B) Tik atminties sunaudojimas", "C) Visada greičiau už O(n)", "D) Augimo tvarka proporcinga n log n dideliems n"], correct: 3 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai nėra ciklų", "B) Kai grafas dvitį", "C) Kai naudojamas šifravimas", "D) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža"], correct: 3 },
{ q: "Koks yra informacinis apatinis rėžis palyginiminiu rūšiavimu?", answers: ["A) Ω(n^2)", "B) Ω(log n)", "C) Ω(n log n)", "D) Ω(n)"], correct: 2 },
{ q: "Koks yra informacinis apatinis rėžis palyginiminiu rūšiavimu?", answers: ["A) Ω(log n)", "B) Ω(n log n)", "C) Ω(n^2)", "D) Ω(n)"], correct: 1 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai nėra ciklų", "B) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "C) Kai grafas dvitį", "D) Kai naudojamas šifravimas"], correct: 1 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "B) Kai naudojamas šifravimas", "C) Kai grafas dvitį", "D) Kai nėra ciklų"], correct: 0 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai nėra ciklų", "B) Kai naudojamas šifravimas", "C) Kai grafas dvitį", "D) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža"], correct: 3 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "B) Kai naudojamas šifravimas", "C) Kai grafas dvitį", "D) Kai nėra ciklų"], correct: 0 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai nėra ciklų", "B) Kai grafas dvitį", "C) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "D) Kai naudojamas šifravimas"], correct: 2 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Tik atminties sunaudojimas", "B) Tikslus laikas sekundėmis", "C) Augimo tvarka proporcinga n log n dideliems n", "D) Visada greičiau už O(n)"], correct: 2 },
{ q: "Kada naudojamas amortizuotas analizės metodas?", answers: ["A) Kai nėra ciklų", "B) Kai vienos operacijos kaina gali svyruoti, bet vidutiniškai maža", "C) Kai naudojamas šifravimas", "D) Kai grafas dvitį"], correct: 1 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Augimo tvarka proporcinga n log n dideliems n", "B) Tikslus laikas sekundėmis", "C) Visada greičiau už O(n)", "D) Tik atminties sunaudojimas"], correct: 0 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Visada greičiau už O(n)", "B) Augimo tvarka proporcinga n log n dideliems n", "C) Tikslus laikas sekundėmis", "D) Tik atminties sunaudojimas"], correct: 1 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Visada greičiau už O(n)", "B) Tikslus laikas sekundėmis", "C) Tik atminties sunaudojimas", "D) Augimo tvarka proporcinga n log n dideliems n"], correct: 3 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Tikslus laikas sekundėmis", "B) Augimo tvarka proporcinga n log n dideliems n", "C) Visada greičiau už O(n)", "D) Tik atminties sunaudojimas"], correct: 1 },
{ q: "Ką reiškia O(n log n)?", answers: ["A) Visada greičiau už O(n)", "B) Tik atminties sunaudojimas", "C) Augimo tvarka proporcinga n log n dideliems n", "D) Tikslus laikas sekundėmis"], correct: 2 },
{ q: "Kas yra spartinančioji atmintis (cache)?", answers: ["A) Šifravimo raktas", "B) Tinklo protokolas", "C) Greita atmintis tarp CPU ir RAM, mažinanti prieigos laiką", "D) Disko skaidinys"], correct: 2 },
{ q: "Ką reiškia 'endianness'?", answers: ["A) Disko tipas", "B) TCP langas", "C) Procesoriaus dažnis", "D) Baitų tvarka saugant daugia-baitę reikšmę"], correct: 3 },
{ q: "Kas yra pipelining?", answers: ["A) Disko formatavimas", "B) Procesų planavimas", "C) Instrukcijų šifravimas", "D) Instrukcijų vykdymo etapų persidengimas siekiant didesnio pralaidumo"], correct: 3 },
{ q: "Kas yra virtuali atmintis?", answers: ["A) Mechanizmas, leidžiantis naudoti diską kaip RAM tęsinį per puslapiavimą", "B) Tik CPU registrai", "C) Tik tinklo buferis", "D) Tik cache"], correct: 0 },
{ q: "Kas yra ISA?", answers: ["A) Duomenų bazės schema", "B) Instrukcijų rinkinys ir programinis aparatinės įrangos kontraktas", "C) Kompiliatoriaus nustatymai", "D) Operacinės sistemos versija"], correct: 1 },
{ q: "Kas yra ISA?", answers: ["A) Duomenų bazės schema", "B) Kompiliatoriaus nustatymai", "C) Operacinės sistemos versija", "D) Instrukcijų rinkinys ir programinis aparatinės įrangos kontraktas"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek branduolių CPU", "B) Kiek vartotojų prisijungę", "C) Kiek failų kataloge", "D) Kiek bitų perduodama per taktą"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek vartotojų prisijungę", "B) Kiek branduolių CPU", "C) Kiek bitų perduodama per taktą", "D) Kiek failų kataloge"], correct: 2 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek bitų perduodama per taktą", "B) Kiek branduolių CPU", "C) Kiek failų kataloge", "D) Kiek vartotojų prisijungę"], correct: 0 },
{ q: "Kam skirtas TLB?", answers: ["A) Valdyti Wi-Fi", "B) Pagreitinti diską", "C) Šifruoti RAM", "D) Spartinti virtualių adresų vertimą į fizinius"], correct: 3 },
{ q: "Kas yra 'data hazard' vamzdyne?", answers: ["A) Kai maršrutizatorius perkrautas", "B) Kai instrukcijai reikia duomenų, kurių dar nepagamino ankstesnė instrukcija", "C) Kai diskas pilnas", "D) Kai nėra registrų"], correct: 1 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek vartotojų prisijungę", "B) Kiek branduolių CPU", "C) Kiek failų kataloge", "D) Kiek bitų perduodama per taktą"], correct: 3 },
{ q: "Kam skirtas TLB?", answers: ["A) Valdyti Wi-Fi", "B) Šifruoti RAM", "C) Spartinti virtualių adresų vertimą į fizinius", "D) Pagreitinti diską"], correct: 2 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek branduolių CPU", "B) Kiek failų kataloge", "C) Kiek vartotojų prisijungę", "D) Kiek bitų perduodama per taktą"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek branduolių CPU", "B) Kiek failų kataloge", "C) Kiek bitų perduodama per taktą", "D) Kiek vartotojų prisijungę"], correct: 2 },
{ q: "Kas yra 'data hazard' vamzdyne?", answers: ["A) Kai maršrutizatorius perkrautas", "B) Kai diskas pilnas", "C) Kai nėra registrų", "D) Kai instrukcijai reikia duomenų, kurių dar nepagamino ankstesnė instrukcija"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek vartotojų prisijungę", "B) Kiek failų kataloge", "C) Kiek bitų perduodama per taktą", "D) Kiek branduolių CPU"], correct: 2 },
{ q: "Kam skirtas TLB?", answers: ["A) Pagreitinti diską", "B) Šifruoti RAM", "C) Valdyti Wi-Fi", "D) Spartinti virtualių adresų vertimą į fizinius"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek failų kataloge", "B) Kiek bitų perduodama per taktą", "C) Kiek vartotojų prisijungę", "D) Kiek branduolių CPU"], correct: 1 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek failų kataloge", "B) Kiek branduolių CPU", "C) Kiek vartotojų prisijungę", "D) Kiek bitų perduodama per taktą"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek vartotojų prisijungę", "B) Kiek bitų perduodama per taktą", "C) Kiek branduolių CPU", "D) Kiek failų kataloge"], correct: 1 },
{ q: "Kas yra 'data hazard' vamzdyne?", answers: ["A) Kai diskas pilnas", "B) Kai maršrutizatorius perkrautas", "C) Kai nėra registrų", "D) Kai instrukcijai reikia duomenų, kurių dar nepagamino ankstesnė instrukcija"], correct: 3 },
{ q: "Ką nusako magistralės (bus) plotis?", answers: ["A) Kiek bitų perduodama per taktą", "B) Kiek branduolių CPU", "C) Kiek vartotojų prisijungę", "D) Kiek failų kataloge"], correct: 0 },
{ q: "Kas yra ISA?", answers: ["A) Instrukcijų rinkinys ir programinis aparatinės įrangos kontraktas", "B) Kompiliatoriaus nustatymai", "C) Operacinės sistemos versija", "D) Duomenų bazės schema"], correct: 0 },
{ q: "Kam skirtas TLB?", answers: ["A) Pagreitinti diską", "B) Spartinti virtualių adresų vertimą į fizinius", "C) Valdyti Wi-Fi", "D) Šifruoti RAM"], correct: 1 },
{ q: "Kas yra 'data hazard' vamzdyne?", answers: ["A) Kai instrukcijai reikia duomenų, kurių dar nepagamino ankstesnė instrukcija", "B) Kai nėra registrų", "C) Kai maršrutizatorius perkrautas", "D) Kai diskas pilnas"], correct: 0 },
{ q: "Kas yra 'data hazard' vamzdyne?", answers: ["A) Kai instrukcijai reikia duomenų, kurių dar nepagamino ankstesnė instrukcija", "B) Kai diskas pilnas", "C) Kai nėra registrų", "D) Kai maršrutizatorius perkrautas"], correct: 0 },
{ q: "Kas yra 'data hazard' vamzdyne?", answers: ["A) Kai diskas pilnas", "B) Kai instrukcijai reikia duomenų, kurių dar nepagamino ankstesnė instrukcija", "C) Kai nėra registrų", "D) Kai maršrutizatorius perkrautas"], correct: 1 },
{ q: "Kam naudojamas MPI?", answers: ["A) Pranešimų perdavimui tarp procesų (dažnai HPC)", "B) Šifravimui", "C) Failų kompresijai", "D) GUI piešimui"], correct: 0 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai naudojamas SQL", "B) Kai kompiliatorius optimizuoja", "C) Kai grafas turi ciklą", "D) Kai rezultatas priklauso nuo gijų vykdymo tvarkos"], correct: 3 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "B) Kai grafas turi ciklą", "C) Kai kompiliatorius optimizuoja", "D) Kai naudojamas SQL"], correct: 0 },
{ q: "Kam naudojamas MPI?", answers: ["A) Šifravimui", "B) Failų kompresijai", "C) GUI piešimui", "D) Pranešimų perdavimui tarp procesų (dažnai HPC)"], correct: 3 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Barjeras naikina gijas", "B) Visos gijos/procesai laukia iki visi pasiekia barjerą", "C) Barjeras skirtas tik I/O", "D) Vienas procesas niekada nelaukia"], correct: 1 },
{ q: "Kam naudojamas MPI?", answers: ["A) Šifravimui", "B) Failų kompresijai", "C) GUI piešimui", "D) Pranešimų perdavimui tarp procesų (dažnai HPC)"], correct: 3 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Barjeras skirtas tik I/O", "B) Visos gijos/procesai laukia iki visi pasiekia barjerą", "C) Barjeras naikina gijas", "D) Vienas procesas niekada nelaukia"], correct: 1 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Vienas procesas niekada nelaukia", "B) Visos gijos/procesai laukia iki visi pasiekia barjerą", "C) Barjeras skirtas tik I/O", "D) Barjeras naikina gijas"], correct: 1 },
{ q: "Kam naudojamas MPI?", answers: ["A) GUI piešimui", "B) Failų kompresijai", "C) Šifravimui", "D) Pranešimų perdavimui tarp procesų (dažnai HPC)"], correct: 3 },
{ q: "Kam naudojamas MPI?", answers: ["A) Šifravimui", "B) Pranešimų perdavimui tarp procesų (dažnai HPC)", "C) Failų kompresijai", "D) GUI piešimui"], correct: 1 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai kompiliatorius optimizuoja", "B) Kai naudojamas SQL", "C) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "D) Kai grafas turi ciklą"], correct: 2 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "B) Kai kompiliatorius optimizuoja", "C) Kai grafas turi ciklą", "D) Kai naudojamas SQL"], correct: 0 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Barjeras naikina gijas", "B) Barjeras skirtas tik I/O", "C) Visos gijos/procesai laukia iki visi pasiekia barjerą", "D) Vienas procesas niekada nelaukia"], correct: 2 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Barjeras naikina gijas", "B) Vienas procesas niekada nelaukia", "C) Visos gijos/procesai laukia iki visi pasiekia barjerą", "D) Barjeras skirtas tik I/O"], correct: 2 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Barjeras skirtas tik I/O", "B) Vienas procesas niekada nelaukia", "C) Barjeras naikina gijas", "D) Visos gijos/procesai laukia iki visi pasiekia barjerą"], correct: 3 },

{ q: "Ką teigia Amdahl dėsnis?", answers: ["A) Greitėjimas priklauso tik nuo RAM", "B) Greitėjimą riboja nelygiagretinama programos dalis", "C) Greitėjimas visada linijinis", "D) Greitėjimas nepriklauso nuo branduolių"], correct: 1 },
{ q: "Ką teigia Amdahl dėsnis?", answers: ["A) Greitėjimas nepriklauso nuo branduolių", "B) Greitėjimas visada linijinis", "C) Greitėjimas priklauso tik nuo RAM", "D) Greitėjimą riboja nelygiagretinama programos dalis"], correct: 3 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "B) Kai kompiliatorius optimizuoja", "C) Kai grafas turi ciklą", "D) Kai naudojamas SQL"], correct: 0 },
{ q: "Ką teigia Amdahl dėsnis?", answers: ["A) Greitėjimas visada linijinis", "B) Greitėjimą riboja nelygiagretinama programos dalis", "C) Greitėjimas nepriklauso nuo branduolių", "D) Greitėjimas priklauso tik nuo RAM"], correct: 1 },
{ q: "Kam naudojamas MPI?", answers: ["A) GUI piešimui", "B) Šifravimui", "C) Failų kompresijai", "D) Pranešimų perdavimui tarp procesų (dažnai HPC)"], correct: 3 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai grafas turi ciklą", "B) Kai naudojamas SQL", "C) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "D) Kai kompiliatorius optimizuoja"], correct: 2 },
{ q: "Ką teigia Amdahl dėsnis?", answers: ["A) Greitėjimas priklauso tik nuo RAM", "B) Greitėjimas visada linijinis", "C) Greitėjimas nepriklauso nuo branduolių", "D) Greitėjimą riboja nelygiagretinama programos dalis"], correct: 3 },
{ q: "Kas yra 'barrier' sinchronizacija?", answers: ["A) Barjeras skirtas tik I/O", "B) Vienas procesas niekada nelaukia", "C) Visos gijos/procesai laukia iki visi pasiekia barjerą", "D) Barjeras naikina gijas"], correct: 2 },
{ q: "Ką teigia Amdahl dėsnis?", answers: ["A) Greitėjimas priklauso tik nuo RAM", "B) Greitėjimas nepriklauso nuo branduolių", "C) Greitėjimas visada linijinis", "D) Greitėjimą riboja nelygiagretinama programos dalis"], correct: 3 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai kompiliatorius optimizuoja", "B) Kai grafas turi ciklą", "C) Kai naudojamas SQL", "D) Kai rezultatas priklauso nuo gijų vykdymo tvarkos"], correct: 3 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai naudojamas SQL", "B) Kai grafas turi ciklą", "C) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "D) Kai kompiliatorius optimizuoja"], correct: 2 },
{ q: "Kas yra lenktyninė sąlyga (race condition)?", answers: ["A) Kai kompiliatorius optimizuoja", "B) Kai naudojamas SQL", "C) Kai rezultatas priklauso nuo gijų vykdymo tvarkos", "D) Kai grafas turi ciklą"], correct: 2 },
{ q: "Kam naudojamas MPI?", answers: ["A) Failų kompresijai", "B) Šifravimui", "C) Pranešimų perdavimui tarp procesų (dažnai HPC)", "D) GUI piešimui"], correct: 2 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Iteratyviai mažina funkciją judėdamas prieš gradientą", "B) Didina funkciją pagal gradientą", "C) Sprendžia halting problem", "D) Randa MST"], correct: 0 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Randa MST", "B) Didina funkciją pagal gradientą", "C) Sprendžia halting problem", "D) Iteratyviai mažina funkciją judėdamas prieš gradientą"], correct: 3 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Iteratyviai mažina funkciją judėdamas prieš gradientą", "B) Sprendžia halting problem", "C) Randa MST", "D) Didina funkciją pagal gradientą"], correct: 0 },

{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Neturi gradientų", "B) Visada NP-sunki", "C) Visada turi begalę lokalių minimumų", "D) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus"], correct: 3 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) Karatsubos daugyba", "B) Simplekso metodas", "C) Dijkstros algoritmas", "D) BFS"], correct: 1 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) BFS", "B) Simplekso metodas", "C) Dijkstros algoritmas", "D) Karatsubos daugyba"], correct: 1 },
{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Neturi gradientų", "B) Visada NP-sunki", "C) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus", "D) Visada turi begalę lokalių minimumų"], correct: 2 },
{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Neturi gradientų", "B) Visada NP-sunki", "C) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus", "D) Visada turi begalę lokalių minimumų"], correct: 2 },

{ q: "Kas yra tiesinis programavimas (LP)?", answers: ["A) Duomenų struktūra", "B) Optimizavimas tik su integralais", "C) Šifravimo metodas", "D) Optimizavimas su tiesine tikslo funkcija ir tiesiniais apribojimais"], correct: 3 },
{ q: "Kas yra tiesinis programavimas (LP)?", answers: ["A) Šifravimo metodas", "B) Optimizavimas tik su integralais", "C) Optimizavimas su tiesine tikslo funkcija ir tiesiniais apribojimais", "D) Duomenų struktūra"], correct: 2 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Sprendžia halting problem", "B) Randa MST", "C) Didina funkciją pagal gradientą", "D) Iteratyviai mažina funkciją judėdamas prieš gradientą"], correct: 3 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) BFS", "B) Simplekso metodas", "C) Karatsubos daugyba", "D) Dijkstros algoritmas"], correct: 1 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) BFS", "B) Simplekso metodas", "C) Karatsubos daugyba", "D) Dijkstros algoritmas"], correct: 1 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Iteratyviai mažina funkciją judėdamas prieš gradientą", "B) Sprendžia halting problem", "C) Randa MST", "D) Didina funkciją pagal gradientą"], correct: 0 },
{ q: "Kas yra tiesinis programavimas (LP)?", answers: ["A) Šifravimo metodas", "B) Optimizavimas tik su integralais", "C) Optimizavimas su tiesine tikslo funkcija ir tiesiniais apribojimais", "D) Duomenų struktūra"], correct: 2 },
{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Visada turi begalę lokalių minimumų", "B) Visada NP-sunki", "C) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus", "D) Neturi gradientų"], correct: 2 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Iteratyviai mažina funkciją judėdamas prieš gradientą", "B) Didina funkciją pagal gradientą", "C) Sprendžia halting problem", "D) Randa MST"], correct: 0 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) Simplekso metodas", "B) BFS", "C) Karatsubos daugyba", "D) Dijkstros algoritmas"], correct: 0 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Iteratyviai mažina funkciją judėdamas prieš gradientą", "B) Sprendžia halting problem", "C) Didina funkciją pagal gradientą", "D) Randa MST"], correct: 0 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Sprendžia halting problem", "B) Iteratyviai mažina funkciją judėdamas prieš gradientą", "C) Randa MST", "D) Didina funkciją pagal gradientą"], correct: 1 },
{ q: "Kas yra tiesinis programavimas (LP)?", answers: ["A) Šifravimo metodas", "B) Optimizavimas su tiesine tikslo funkcija ir tiesiniais apribojimais", "C) Optimizavimas tik su integralais", "D) Duomenų struktūra"], correct: 1 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) Simplekso metodas", "B) BFS", "C) Karatsubos daugyba", "D) Dijkstros algoritmas"], correct: 0 },
{ q: "Koks algoritmas klasikinis LP sprendimui?", answers: ["A) Karatsubos daugyba", "B) BFS", "C) Simplekso metodas", "D) Dijkstros algoritmas"], correct: 2 },
{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Neturi gradientų", "B) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus", "C) Visada turi begalę lokalių minimumų", "D) Visada NP-sunki"], correct: 1 },
{ q: "Ką daro gradientinis nusileidimas?", answers: ["A) Didina funkciją pagal gradientą", "B) Sprendžia halting problem", "C) Iteratyviai mažina funkciją judėdamas prieš gradientą", "D) Randa MST"], correct: 2 },
{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Visada turi begalę lokalių minimumų", "B) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus", "C) Neturi gradientų", "D) Visada NP-sunki"], correct: 1 },
{ q: "Kuo ypatinga išgaubta (convex) optimizacija?", answers: ["A) Neturi gradientų", "B) Visada turi begalę lokalių minimumų", "C) Visada NP-sunki", "D) Bet koks lokaliai optimalus taškas yra ir globaliai optimalus"], correct: 3 },
{ q: "Kas yra tiesinis programavimas (LP)?", answers: ["A) Duomenų struktūra", "B) Optimizavimas su tiesine tikslo funkcija ir tiesiniais apribojimais", "C) Optimizavimas tik su integralais", "D) Šifravimo metodas"], correct: 1 },

{ q: "Ką reiškia matmenų analizė?", answers: ["A) Tik SQL normalizacija", "B) Vienetų ir mastelių suderinimas, kad lygtys būtų prasmingos", "C) Tik cache politika", "D) Tik grafų spalvinimas"], correct: 1 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Procesų planavimas", "B) Modelio parametrų parinkimas pagal duomenis", "C) Šifravimas", "D) Failo suspaudimas"], correct: 1 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Procesų planavimas", "B) Modelio parametrų parinkimas pagal duomenis", "C) Šifravimas", "D) Failo suspaudimas"], correct: 1 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Tinklo paketų formatą", "B) Sistemos kitimą laike ar erdvėje", "C) Duomenų bazės indeksą", "D) Kompiliatoriaus klaidas"], correct: 1 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Procesų planavimas", "B) Modelio parametrų parinkimas pagal duomenis", "C) Šifravimas", "D) Failo suspaudimas"], correct: 1 },

{ q: "Kas yra modelio validacija?", answers: ["A) Tik kodo formatavimas", "B) Tik UI testavimas", "C) Patikrinimas, ar modelis atitinka realius duomenis/reiškinius", "D) Duomenų ištrynimas"], correct: 2 },
{ q: "Ką reiškia matmenų analizė?", answers: ["A) Tik cache politika", "B) Tik grafų spalvinimas", "C) Tik SQL normalizacija", "D) Vienetų ir mastelių suderinimas, kad lygtys būtų prasmingos"], correct: 3 },
{ q: "Kas yra modelio validacija?", answers: ["A) Patikrinimas, ar modelis atitinka realius duomenis/reiškinius", "B) Duomenų ištrynimas", "C) Tik kodo formatavimas", "D) Tik UI testavimas"], correct: 0 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Kompiliatoriaus klaidas", "B) Tinklo paketų formatą", "C) Duomenų bazės indeksą", "D) Sistemos kitimą laike ar erdvėje"], correct: 3 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Failo suspaudimas", "B) Procesų planavimas", "C) Modelio parametrų parinkimas pagal duomenis", "D) Šifravimas"], correct: 2 },
{ q: "Kas yra modelio validacija?", answers: ["A) Tik UI testavimas", "B) Duomenų ištrynimas", "C) Tik kodo formatavimas", "D) Patikrinimas, ar modelis atitinka realius duomenis/reiškinius"], correct: 3 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Sistemos kitimą laike ar erdvėje", "B) Duomenų bazės indeksą", "C) Kompiliatoriaus klaidas", "D) Tinklo paketų formatą"], correct: 0 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Tinklo paketų formatą", "B) Kompiliatoriaus klaidas", "C) Duomenų bazės indeksą", "D) Sistemos kitimą laike ar erdvėje"], correct: 3 },
{ q: "Kas yra modelio validacija?", answers: ["A) Duomenų ištrynimas", "B) Patikrinimas, ar modelis atitinka realius duomenis/reiškinius", "C) Tik UI testavimas", "D) Tik kodo formatavimas"], correct: 1 },
{ q: "Kas yra modelio validacija?", answers: ["A) Tik kodo formatavimas", "B) Duomenų ištrynimas", "C) Tik UI testavimas", "D) Patikrinimas, ar modelis atitinka realius duomenis/reiškinius"], correct: 3 },
{ q: "Ką reiškia matmenų analizė?", answers: ["A) Tik grafų spalvinimas", "B) Tik cache politika", "C) Tik SQL normalizacija", "D) Vienetų ir mastelių suderinimas, kad lygtys būtų prasmingos"], correct: 3 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Kompiliatoriaus klaidas", "B) Tinklo paketų formatą", "C) Sistemos kitimą laike ar erdvėje", "D) Duomenų bazės indeksą"], correct: 2 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Šifravimas", "B) Procesų planavimas", "C) Modelio parametrų parinkimas pagal duomenis", "D) Failo suspaudimas"], correct: 2 },
{ q: "Kas yra modelio validacija?", answers: ["A) Duomenų ištrynimas", "B) Tik UI testavimas", "C) Tik kodo formatavimas", "D) Patikrinimas, ar modelis atitinka realius duomenis/reiškinius"], correct: 3 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Procesų planavimas", "B) Failo suspaudimas", "C) Modelio parametrų parinkimas pagal duomenis", "D) Šifravimas"], correct: 2 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Šifravimas", "B) Failo suspaudimas", "C) Modelio parametrų parinkimas pagal duomenis", "D) Procesų planavimas"], correct: 2 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Tinklo paketų formatą", "B) Kompiliatoriaus klaidas", "C) Sistemos kitimą laike ar erdvėje", "D) Duomenų bazės indeksą"], correct: 2 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Sistemos kitimą laike ar erdvėje", "B) Tinklo paketų formatą", "C) Duomenų bazės indeksą", "D) Kompiliatoriaus klaidas"], correct: 0 },
{ q: "Ką aprašo diferencialinės lygtys modeliavime?", answers: ["A) Tinklo paketų formatą", "B) Duomenų bazės indeksą", "C) Kompiliatoriaus klaidas", "D) Sistemos kitimą laike ar erdvėje"], correct: 3 },
{ q: "Kas yra parametrų įvertinimas (fitting)?", answers: ["A) Procesų planavimas", "B) Šifravimas", "C) Modelio parametrų parinkimas pagal duomenis", "D) Failo suspaudimas"], correct: 2 },
{ q: "Ką reiškia matmenų analizė?", answers: ["A) Tik grafų spalvinimas", "B) Tik SQL normalizacija", "C) Vienetų ir mastelių suderinimas, kad lygtys būtų prasmingos", "D) Tik cache politika"], correct: 2 },
{ q: "Ką reiškia matmenų analizė?", answers: ["A) Tik grafų spalvinimas", "B) Vienetų ir mastelių suderinimas, kad lygtys būtų prasmingos", "C) Tik SQL normalizacija", "D) Tik cache politika"], correct: 1 },
{ q: "Ką reiškia matmenų analizė?", answers: ["A) Tik cache politika", "B) Tik SQL normalizacija", "C) Tik grafų spalvinimas", "D) Vienetų ir mastelių suderinimas, kad lygtys būtų prasmingos"], correct: 3 },
{ q: "Kas yra ACID?", answers: ["A) Tinklo protokolas", "B) Algoritmų klasifikacija", "C) Savybių rinkinys: atomariškumas, nuoseklumas, izoliacija, patvarumas", "D) Šifravimo standartas"], correct: 2 },
{ q: "Kas yra pirminis raktas (primary key)?", answers: ["A) Atributas(-ai), vienareikšmiškai identifikuojantys eilutę", "B) Atributas, kuris visada NULL", "C) Kintamojo tipas", "D) Failo pavadinimas"], correct: 0 },
{ q: "Ką daro indeksas DB?", answers: ["A) Padidina tinklo greitį", "B) Pagreitina paiešką/užklausas tam tikrais atributais", "C) Šifruoja visą diską", "D) Sumažina RAM naudojimą iki 0"], correct: 1 },
{ q: "Kas yra normalizacija?", answers: ["A) Duomenų šifravimas", "B) Lentelių projektavimas mažinant redundanciją ir anomalijas", "C) CPU vamzdynas", "D) Grafų paieška"], correct: 1 },

{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) Index failas", "B) Nuoroda į kitos lentelės pirminį raktą", "C) CPU registras", "D) Atsitiktinis skaičius"], correct: 1 },
{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) Atsitiktinis skaičius", "B) CPU registras", "C) Index failas", "D) Nuoroda į kitos lentelės pirminį raktą"], correct: 3 },

{ q: "Kam naudojamas JOIN SQL'e?", answers: ["A) Sutvarkyti atmintį", "B) Sujungti lenteles pagal sąlygą", "C) Sukurti failą", "D) Perkrauti serverį"], correct: 1 },
{ q: "Kam naudojamas JOIN SQL'e?", answers: ["A) Perkrauti serverį", "B) Sutvarkyti atmintį", "C) Sujungti lenteles pagal sąlygą", "D) Sukurti failą"], correct: 2 },
{ q: "Kam naudojamas JOIN SQL'e?", answers: ["A) Sutvarkyti atmintį", "B) Sukurti failą", "C) Perkrauti serverį", "D) Sujungti lenteles pagal sąlygą"], correct: 3 },

{ q: "Kas yra view (vaizdas)?", answers: ["A) Fizinis indeksas", "B) Virtuali lentelė, apibrėžta SQL užklausa", "C) Duomenų kopija diske", "D) Kompiliatoriaus modulis"], correct: 1 },
{ q: "Kas yra view (vaizdas)?", answers: ["A) Duomenų kopija diske", "B) Kompiliatoriaus modulis", "C) Virtuali lentelė, apibrėžta SQL užklausa", "D) Fizinis indeksas"], correct: 2 },
{ q: "Kas yra view (vaizdas)?", answers: ["A) Fizinis indeksas", "B) Kompiliatoriaus modulis", "C) Duomenų kopija diske", "D) Virtuali lentelė, apibrėžta SQL užklausa"], correct: 3 },

{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) Nuoroda į kitos lentelės pirminį raktą", "B) Atsitiktinis skaičius", "C) Index failas", "D) CPU registras"], correct: 0 },
{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) CPU registras", "B) Nuoroda į kitos lentelės pirminį raktą", "C) Index failas", "D) Atsitiktinis skaičius"], correct: 1 },
{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) Atsitiktinis skaičius", "B) Nuoroda į kitos lentelės pirminį raktą", "C) Index failas", "D) CPU registras"], correct: 1 },
{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) Index failas", "B) CPU registras", "C) Nuoroda į kitos lentelės pirminį raktą", "D) Atsitiktinis skaičius"], correct: 2 },
{ q: "Kas yra užsienio raktas (foreign key)?", answers: ["A) Atsitiktinis skaičius", "B) Index failas", "C) CPU registras", "D) Nuoroda į kitos lentelės pirminį raktą"], correct: 3 },

{ q: "Ką valdo izoliacijos lygis?", answers: ["A) Kaip transakcijos mato viena kitos neįsipareigojusius pakeitimus", "B) Disko greitį", "C) Kompiliatoriaus optimizaciją", "D) DNS užklausas"], correct: 0 },

{ q: "Ką reiškia HTTP statusas 404?", answers: ["A) Prašoma autentifikacijos", "B) Sėkminga užklausa", "C) Serverio klaida 500", "D) Resursas nerastas"], correct: 3 },
{ q: "Ką reiškia HTTP statusas 404?", answers: ["A) Prašoma autentifikacijos", "B) Resursas nerastas", "C) Serverio klaida 500", "D) Sėkminga užklausa"], correct: 1 },
{ q: "Ką reiškia HTTP statusas 404?", answers: ["A) Serverio klaida 500", "B) Prašoma autentifikacijos", "C) Resursas nerastas", "D) Sėkminga užklausa"], correct: 2 },
{ q: "Ką reiškia HTTP statusas 404?", answers: ["A) Resursas nerastas", "B) Sėkminga užklausa", "C) Serverio klaida 500", "D) Prašoma autentifikacijos"], correct: 0 },
{ q: "Ką reiškia HTTP statusas 404?", answers: ["A) Prašoma autentifikacijos", "B) Resursas nerastas", "C) Sėkminga užklausa", "D) Serverio klaida 500"], correct: 1 },

{ q: "Kam naudojamas DNS?", answers: ["A) SQL užklausoms", "B) Failų kompresijai", "C) CPU planavimui", "D) Vardų vertimui į IP adresus"], correct: 3 },
{ q: "Kam naudojamas DNS?", answers: ["A) Failų kompresijai", "B) Vardų vertimui į IP adresus", "C) SQL užklausoms", "D) CPU planavimui"], correct: 1 },
{ q: "Kam naudojamas DNS?", answers: ["A) Vardų vertimui į IP adresus", "B) Failų kompresijai", "C) SQL užklausoms", "D) CPU planavimui"], correct: 0 },
{ q: "Kam naudojamas DNS?", answers: ["A) Failų kompresijai", "B) Vardų vertimui į IP adresus", "C) CPU planavimui", "D) SQL užklausoms"], correct: 1 },
{ q: "Kam naudojamas DNS?", answers: ["A) Vardų vertimui į IP adresus", "B) Failų kompresijai", "C) CPU planavimui", "D) SQL užklausoms"], correct: 0 },
{ q: "Kam naudojamas DNS?", answers: ["A) Failų kompresijai", "B) Vardų vertimui į IP adresus", "C) SQL užklausoms", "D) CPU planavimui"], correct: 1 },
{ q: "Kam naudojamas DNS?", answers: ["A) Failų kompresijai", "B) Vardų vertimui į IP adresus", "C) SQL užklausoms", "D) CPU planavimui"], correct: 1 },
{ q: "Kam naudojamas DNS?", answers: ["A) Vardų vertimui į IP adresus", "B) Failų kompresijai", "C) CPU planavimui", "D) SQL užklausoms"], correct: 0 },
{ q: "Kam naudojamas DNS?", answers: ["A) Failų kompresijai", "B) CPU planavimui", "C) SQL užklausoms", "D) Vardų vertimui į IP adresus"], correct: 3 },
{ q: "Kam naudojamas DNS?", answers: ["A) CPU planavimui", "B) Vardų vertimui į IP adresus", "C) Failų kompresijai", "D) SQL užklausoms"], correct: 1 },
{ q: "Kam naudojamas DNS?", answers: ["A) Failų kompresijai", "B) Vardų vertimui į IP adresus", "C) SQL užklausoms", "D) CPU planavimui"], correct: 1 },

{ q: "Kas būdinga TCP?", answers: ["A) Patikimas ryšys su srauto valdymu ir pakartotiniu siuntimu", "B) Veikia tik viename kompiuteryje", "C) Nėra patikimumo", "D) Nėra eiliškumo"], correct: 0 },
{ q: "Kas būdinga TCP?", answers: ["A) Patikimas ryšys su srauto valdymu ir pakartotiniu siuntimu", "B) Nėra eiliškumo", "C) Nėra patikimumo", "D) Veikia tik viename kompiuteryje"], correct: 0 },

{ q: "Kas būdinga UDP?", answers: ["A) Visada naudoja šifravimą", "B) Nepatikimas datagramų protokolas be ryšio būsenos", "C) Visada reikalauja trijų žingsnių rankos paspaudimo", "D) Visada garantuoja pristatymą"], correct: 1 },
{ q: "Kas būdinga UDP?", answers: ["A) Nepatikimas datagramų protokolas be ryšio būsenos", "B) Visada reikalauja trijų žingsnių rankos paspaudimo", "C) Visada garantuoja pristatymą", "D) Visada naudoja šifravimą"], correct: 0 },
{ q: "Kas būdinga UDP?", answers: ["A) Nepatikimas datagramų protokolas be ryšio būsenos", "B) Visada reikalauja trijų žingsnių rankos paspaudimo", "C) Visada naudoja šifravimą", "D) Visada garantuoja pristatymą"], correct: 0 },
{ q: "Kas būdinga UDP?", answers: ["A) Visada garantuoja pristatymą", "B) Nepatikimas datagramų protokolas be ryšio būsenos", "C) Visada naudoja šifravimą", "D) Visada reikalauja trijų žingsnių rankos paspaudimo"], correct: 1 },
{ q: "Kas būdinga UDP?", answers: ["A) Visada naudoja šifravimą", "B) Nepatikimas datagramų protokolas be ryšio būsenos", "C) Visada reikalauja trijų žingsnių rankos paspaudimo", "D) Visada garantuoja pristatymą"], correct: 1 },
{ q: "Kas būdinga UDP?", answers: ["A) Nepatikimas datagramų protokolas be ryšio būsenos", "B) Visada naudoja šifravimą", "C) Visada garantuoja pristatymą", "D) Visada reikalauja trijų žingsnių rankos paspaudimo"], correct: 0 },

{ q: "Kuri OSI sluoksnio paskirtis?", answers: ["A) OSI yra duomenų bazė", "B) Sluoksniai skiria funkcijas nuo fizinio perdavimo iki aplikacijų", "C) OSI aprašo tik šifravimą", "D) OSI naudojamas tik mainframe"], correct: 1 },
{ q: "Kuri OSI sluoksnio paskirtis?", answers: ["A) Sluoksniai skiria funkcijas nuo fizinio perdavimo iki aplikacijų", "B) OSI aprašo tik šifravimą", "C) OSI yra duomenų bazė", "D) OSI naudojamas tik mainframe"], correct: 0 },
{ q: "Kuri OSI sluoksnio paskirtis?", answers: ["A) OSI aprašo tik šifravimą", "B) OSI naudojamas tik mainframe", "C) Sluoksniai skiria funkcijas nuo fizinio perdavimo iki aplikacijų", "D) OSI yra duomenų bazė"], correct: 2 },

{ q: "Kas yra gija (thread)?", answers: ["A) Lengvas vykdymo vienetas proceso viduje", "B) Disko skaidinys", "C) Atskiras kompiuteris", "D) Duomenų bazės lentelė"], correct: 0 },
{ q: "Kas yra gija (thread)?", answers: ["A) Lengvas vykdymo vienetas proceso viduje", "B) Duomenų bazės lentelė", "C) Disko skaidinys", "D) Atskiras kompiuteris"], correct: 0 },
{ q: "Kas yra gija (thread)?", answers: ["A) Atskiras kompiuteris", "B) Lengvas vykdymo vienetas proceso viduje", "C) Duomenų bazės lentelė", "D) Disko skaidinys"], correct: 1 },

{ q: "Kas yra procesas?", answers: ["A) Tik failas diske", "B) Vykdomos programos egzempliorius su savo adresų erdve", "C) Tik tinklo paketas", "D) Tik CPU registras"], correct: 1 },
{ q: "Kas yra procesas?", answers: ["A) Vykdomos programos egzempliorius su savo adresų erdve", "B) Tik failas diske", "C) Tik tinklo paketas", "D) Tik CPU registras"], correct: 0 },
{ q: "Kas yra procesas?", answers: ["A) Tik CPU registras", "B) Tik tinklo paketas", "C) Tik failas diske", "D) Vykdomos programos egzempliorius su savo adresų erdve"], correct: 3 },
{ q: "Kas yra procesas?", answers: ["A) Tik failas diske", "B) Tik tinklo paketas", "C) Tik CPU registras", "D) Vykdomos programos egzempliorius su savo adresų erdve"], correct: 3 },
{ q: "Kas yra procesas?", answers: ["A) Vykdomos programos egzempliorius su savo adresų erdve", "B) Tik tinklo paketas", "C) Tik CPU registras", "D) Tik failas diske"], correct: 0 },
{ q: "Kas yra procesas?", answers: ["A) Tik tinklo paketas", "B) Vykdomos programos egzempliorius su savo adresų erdve", "C) Tik CPU registras", "D) Tik failas diske"], correct: 1 },

{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Kurti SQL indeksus", "B) Parenka, kuri gija/procesas gauna CPU laiką", "C) Šifruoti diską", "D) Valdyti DNS"], correct: 1 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Kurti SQL indeksus", "B) Parenka, kuri gija/procesas gauna CPU laiką", "C) Valdyti DNS", "D) Šifruoti diską"], correct: 1 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Šifruoti diską", "B) Parenka, kuri gija/procesas gauna CPU laiką", "C) Valdyti DNS", "D) Kurti SQL indeksus"], correct: 1 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Valdyti DNS", "B) Šifruoti diską", "C) Kurti SQL indeksus", "D) Parenka, kuri gija/procesas gauna CPU laiką"], correct: 3 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Valdyti DNS", "B) Parenka, kuri gija/procesas gauna CPU laiką", "C) Šifruoti diską", "D) Kurti SQL indeksus"], correct: 1 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Kurti SQL indeksus", "B) Šifruoti diską", "C) Valdyti DNS", "D) Parenka, kuri gija/procesas gauna CPU laiką"], correct: 3 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Kurti SQL indeksus", "B) Valdyti DNS", "C) Parenka, kuri gija/procesas gauna CPU laiką", "D) Šifruoti diską"], correct: 2 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Šifruoti diską", "B) Valdyti DNS", "C) Kurti SQL indeksus", "D) Parenka, kuri gija/procesas gauna CPU laiką"], correct: 3 },
{ q: "Ką daro planuoklis (scheduler)?", answers: ["A) Valdyti DNS", "B) Šifruoti diską", "C) Parenka, kuri gija/procesas gauna CPU laiką", "D) Kurti SQL indeksus"], correct: 2 },

{ q: "Kas yra aklavietė (deadlock)?", answers: ["A) Visada sprendžiama cache", "B) Procesas visada greitas", "C) Tai tas pats kas BFS", "D) Procesai blokuoja vienas kitą laukdami resursų"], correct: 3 },
{ q: "Kas yra aklavietė (deadlock)?", answers: ["A) Procesas visada greitas", "B) Visada sprendžiama cache", "C) Tai tas pats kas BFS", "D) Procesai blokuoja vienas kitą laukdami resursų"], correct: 3 },
{ q: "Kas yra aklavietė (deadlock)?", answers: ["A) Procesai blokuoja vienas kitą laukdami resursų", "B) Tai tas pats kas BFS", "C) Procesas visada greitas", "D) Visada sprendžiama cache"], correct: 0 },
{ q: "Kas yra aklavietė (deadlock)?", answers: ["A) Tai tas pats kas BFS", "B) Procesai blokuoja vienas kitą laukdami resursų", "C) Procesas visada greitas", "D) Visada sprendžiama cache"], correct: 1 },

{ q: "Kas yra puslapiavimas (paging)?", answers: ["A) Duomenų šifravimas", "B) Kompiliatoriaus fazė", "C) Virtualios atminties valdymas dalijant į puslapius", "D) Grafų paieška"], correct: 2 },
{ q: "Kas yra puslapiavimas (paging)?", answers: ["A) Duomenų šifravimas", "B) Kompiliatoriaus fazė", "C) Grafų paieška", "D) Virtualios atminties valdymas dalijant į puslapius"], correct: 3 },
{ q: "Kas yra puslapiavimas (paging)?", answers: ["A) Virtualios atminties valdymas dalijant į puslapius", "B) Grafų paieška", "C) Kompiliatoriaus fazė", "D) Duomenų šifravimas"], correct: 0 },
{ q: "Kas yra puslapiavimas (paging)?", answers: ["A) Kompiliatoriaus fazė", "B) Grafų paieška", "C) Duomenų šifravimas", "D) Virtualios atminties valdymas dalijant į puslapius"], correct: 3 },

{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ p ∨ ¬q", "B) p→q ≡ ¬q ∨ p", "C) p→q ≡ ¬p ∨ q", "D) p→q ≡ p ∧ q"], correct: 2 },
{ q: "De Morgano dėsnis:", answers: ["A) ¬(p ∧ q) ≡ (p ∧ q)", "B) ¬(p ∧ q) ≡ (¬p ∨ ¬q)", "C) ¬(p ∧ q) ≡ (p ∨ q)", "D) ¬(p ∨ q) ≡ (p ∨ q)"], correct: 1 },
{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ ¬p ∨ q", "B) p→q ≡ p ∨ ¬q", "C) p→q ≡ p ∧ q", "D) p→q ≡ ¬q ∨ p"], correct: 0 },
{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ ¬p ∨ q", "B) p→q ≡ p ∧ q", "C) p→q ≡ p ∨ ¬q", "D) p→q ≡ ¬q ∨ p"], correct: 0 },
{ q: "Kas yra tautologija?", answers: ["A) Formulė, kuri visada klaidinga", "B) Formulė, kuri teisinga visoms tiesos reikšmėms", "C) Formulė su 2 kintamaisiais", "D) Bet kuri implikacija"], correct: 1 },
{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ ¬q ∨ p", "B) p→q ≡ ¬p ∨ q", "C) p→q ≡ p ∧ q", "D) p→q ≡ p ∨ ¬q"], correct: 1 },

{ q: "Kas yra CNF?", answers: ["A) Konjunkcinė normalioji forma (AND iš OR klauzulių)", "B) Grafinė normalioji forma", "C) Skaitinė normalioji forma", "D) Disjunkcinė normalioji forma"], correct: 0 },
{ q: "Kas yra CNF?", answers: ["A) Grafinė normalioji forma", "B) Skaitinė normalioji forma", "C) Konjunkcinė normalioji forma (AND iš OR klauzulių)", "D) Disjunkcinė normalioji forma"], correct: 2 },
{ q: "Kas yra CNF?", answers: ["A) Konjunkcinė normalioji forma (AND iš OR klauzulių)", "B) Skaitinė normalioji forma", "C) Disjunkcinė normalioji forma", "D) Grafinė normalioji forma"], correct: 0 },
{ q: "Kas yra CNF?", answers: ["A) Grafinė normalioji forma", "B) Konjunkcinė normalioji forma (AND iš OR klauzulių)", "C) Skaitinė normalioji forma", "D) Disjunkcinė normalioji forma"], correct: 1 },
{ q: "Kas yra CNF?", answers: ["A) Skaitinė normalioji forma", "B) Disjunkcinė normalioji forma", "C) Grafinė normalioji forma", "D) Konjunkcinė normalioji forma (AND iš OR klauzulių)"], correct: 3 },

{ q: "De Morgano dėsnis:", answers: ["A) ¬(p ∧ q) ≡ (p ∧ q)", "B) ¬(p ∨ q) ≡ (p ∨ q)", "C) ¬(p ∧ q) ≡ (¬p ∨ ¬q)", "D) ¬(p ∧ q) ≡ (p ∨ q)"], correct: 2 },
{ q: "De Morgano dėsnis:", answers: ["A) ¬(p ∨ q) ≡ (p ∨ q)", "B) ¬(p ∧ q) ≡ (¬p ∨ ¬q)", "C) ¬(p ∧ q) ≡ (p ∧ q)", "D) ¬(p ∧ q) ≡ (p ∨ q)"], correct: 1 },
{ q: "De Morgano dėsnis:", answers: ["A) ¬(p ∧ q) ≡ (p ∨ q)", "B) ¬(p ∧ q) ≡ (¬p ∨ ¬q)", "C) ¬(p ∨ q) ≡ (p ∨ q)", "D) ¬(p ∧ q) ≡ (p ∧ q)"], correct: 1 },
{ q: "De Morgano dėsnis:", answers: ["A) ¬(p ∧ q) ≡ (p ∨ q)", "B) ¬(p ∧ q) ≡ (p ∧ q)", "C) ¬(p ∨ q) ≡ (p ∨ q)", "D) ¬(p ∧ q) ≡ (¬p ∨ ¬q)"], correct: 3 },

{ q: "Kas yra tautologija?", answers: ["A) Formulė su 2 kintamaisiais", "B) Formulė, kuri teisinga visoms tiesos reikšmėms", "C) Bet kuri implikacija", "D) Formulė, kuri visada klaidinga"], correct: 1 },
{ q: "Kas yra tautologija?", answers: ["A) Formulė su 2 kintamaisiais", "B) Bet kuri implikacija", "C) Formulė, kuri visada klaidinga", "D) Formulė, kuri teisinga visoms tiesos reikšmėms"], correct: 3 },
{ q: "Kas yra tautologija?", answers: ["A) Formulė, kuri teisinga visoms tiesos reikšmėms", "B) Bet kuri implikacija", "C) Formulė su 2 kintamaisiais", "D) Formulė, kuri visada klaidinga"], correct: 0 },
{ q: "Kas yra tautologija?", answers: ["A) Formulė, kuri teisinga visoms tiesos reikšmėms", "B) Formulė, kuri visada klaidinga", "C) Formulė su 2 kintamaisiais", "D) Bet kuri implikacija"], correct: 0 },
{ q: "Kas yra tautologija?", answers: ["A) Formulė, kuri visada klaidinga", "B) Formulė su 2 kintamaisiais", "C) Formulė, kuri teisinga visoms tiesos reikšmėms", "D) Bet kuri implikacija"], correct: 2 },
{ q: "Kas yra tautologija?", answers: ["A) Formulė su 2 kintamaisiais", "B) Bet kuri implikacija", "C) Formulė, kuri teisinga visoms tiesos reikšmėms", "D) Formulė, kuri visada klaidinga"], correct: 2 },

{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ p ∨ ¬q", "B) p→q ≡ p ∧ q", "C) p→q ≡ ¬q ∨ p", "D) p→q ≡ ¬p ∨ q"], correct: 3 },
{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ ¬q ∨ p", "B) p→q ≡ ¬p ∨ q", "C) p→q ≡ p ∨ ¬q", "D) p→q ≡ p ∧ q"], correct: 1 },
{ q: "Kuri lygybė teisinga?", answers: ["A) p→q ≡ ¬p ∨ q", "B) p→q ≡ p ∧ q", "C) p→q ≡ p ∨ ¬q", "D) p→q ≡ ¬q ∨ p"], correct: 0 },

// KVANTORIAI (teisinga taisyklė: ¬∀x P(x) ≡ ∃x ¬P(x))
{ q: "Kokia yra neigimo taisyklė kvantoriams?", answers: ["A) ¬∃x P(x) ≡ ∃x ¬P(x)", "B) ¬∀x P(x) ≡ ∃x ¬P(x)", "C) ¬∀x P(x) ≡ ∀x ¬P(x)", "D) ¬∀x P(x) ≡ ¬P(x)"], correct: 1 },
{ q: "Kokia yra neigimo taisyklė kvantoriams?", answers: ["A) ¬∀x P(x) ≡ ¬P(x)", "B) ¬∀x P(x) ≡ ∀x ¬P(x)", "C) ¬∀x P(x) ≡ ∃x ¬P(x)", "D) ¬∃x P(x) ≡ ∃x ¬P(x)"], correct: 2 }, // ⚠ jei čia turėjai omenyje ¬∃, tada reikia perrašyti; taip kaip parašyta – teisinga būtų C, ne B.
{ q: "Kokia yra neigimo taisyklė kvantoriams?", answers: ["A) ¬∃x P(x) ≡ ∃x ¬P(x)", "B) ¬∀x P(x) ≡ ¬P(x)", "C) ¬∀x P(x) ≡ ∀x ¬P(x)", "D) ¬∀x P(x) ≡ ∃x ¬P(x)"], correct: 3 },
{ q: "Kokia yra neigimo taisyklė kvantoriams?", answers: ["A) ¬∃x P(x) ≡ ∃x ¬P(x)", "B) ¬∀x P(x) ≡ ∀x ¬P(x)", "C) ¬∀x P(x) ≡ ∃x ¬P(x)", "D) ¬∀x P(x) ≡ ¬P(x)"], correct: 2 },
{ q: "Kokia yra neigimo taisyklė kvantoriams?", answers: ["A) ¬∀x P(x) ≡ ∀x ¬P(x)", "B) ¬∀x P(x) ≡ ∃x ¬P(x)", "C) ¬∃x P(x) ≡ ∃x ¬P(x)", "D) ¬∀x P(x) ≡ ¬P(x)"], correct: 1 },

{ q: "Kas yra laisvas kintamasis formulėje?", answers: ["A) Kintamasis, kuris visada surištas", "B) Kintamasis, kuriam netaikomas kvantorius", "C) Kintamasis tik sveikasis", "D) Kintamasis su reikšme 0"], correct: 1 },
{ q: "Kas yra laisvas kintamysis formulėje?", answers: ["A) Kintamysis, kuriam netaikomas kvantorius", "B) Kintamysis tik sveikasis", "C) Kintamysis su reikšme 0", "D) Kintamysis, kuris visada surištas"], correct: 0 },
{ q: "Kas yra laisvas kintamysis formulėje?", answers: ["A) Kintamysis, kuris visada surištas", "B) Kintamysis tik sveikasis", "C) Kintamysis su reikšme 0", "D) Kintamysis, kuriam netaikomas kvantorius"], correct: 3 },

{ q: "Kas yra unifikacija (loginėje/Prolog prasme)?", answers: ["A) Termų suvienodinimas randant pakaitą", "B) Duomenų bazės indeksavimas", "C) Termų šifravimas", "D) Grafų rūšiavimas"], correct: 0 },
{ q: "Kas yra unifikacija (loginėje/Prolog prasme)?", answers: ["A) Termų šifravimas", "B) Duomenų bazės indeksavimas", "C) Grafų rūšiavimas", "D) Termų suvienodinimas randant pakaitą"], correct: 3 },
{ q: "Kas yra unifikacija (loginėje/Prolog prasme)?", answers: ["A) Grafų rūšiavimas", "B) Termų suvienodinimas randant pakaitą", "C) Duomenų bazės indeksavimas", "D) Termų šifravimas"], correct: 1 },
{ q: "Kas yra unifikacija (loginėje/Prolog prasme)?", answers: ["A) Duomenų bazės indeksavimas", "B) Termų suvienodinimas randant pakaitą", "C) Grafų rūšiavimas", "D) Termų šifravimas"], correct: 1 },
{ q: "Kas yra unifikacija (loginėje/Prolog prasme)?", answers: ["A) Termų šifravimas", "B) Grafų rūšiavimas", "C) Termų suvienodinimas randant pakaitą", "D) Duomenų bazės indeksavimas"], correct: 2 },

{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) niekada neteisinga, jei x=0", "B) P(x) teisinga bent vienam x", "C) P(x) teisinga tik dviem x", "D) P(x) teisinga visiems x iš srities"], correct: 3 },
{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) teisinga bent vienam x", "B) P(x) teisinga tik dviem x", "C) P(x) niekada neteisinga, jei x=0", "D) P(x) teisinga visiems x iš srities"], correct: 3 },
{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) niekada neteisinga, jei x=0", "B) P(x) teisinga bent vienam x", "C) P(x) teisinga visiems x iš srities", "D) P(x) teisinga tik dviem x"], correct: 2 },
{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) teisinga visiems x iš srities", "B) P(x) teisinga bent vienam x", "C) P(x) teisinga tik dviem x", "D) P(x) niekada neteisinga, jei x=0"], correct: 0 },
{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) teisinga bent vienam x", "B) P(x) niekada neteisinga, jei x=0", "C) P(x) teisinga visiems x iš srities", "D) P(x) teisinga tik dviem x"], correct: 2 },
{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) teisinga visiems x iš srities", "B) P(x) niekada neteisinga, jei x=0", "C) P(x) teisinga tik dviem x", "D) P(x) teisinga bent vienam x"], correct: 0 },
{ q: "Ką reiškia ∀x P(x)?", answers: ["A) P(x) teisinga tik dviem x", "B) P(x) teisinga bent vienam x", "C) P(x) teisinga visiems x iš srities", "D) P(x) niekada neteisinga, jei x=0"], correct: 2 },

// TIKIMYBĖ / STATISTIKA
{ q: "Bayes formulė:", answers: ["A) P(A|B)=P(A)+P(B)", "B) P(A|B)=P(B)/P(A)", "C) P(A|B)=P(B|A)P(A)/P(B)", "D) P(A|B)=P(A)P(B)"], correct: 2 },
{ q: "Bayes formulė:", answers: ["A) P(A|B)=P(A)P(B)", "B) P(A|B)=P(B)/P(A)", "C) P(A|B)=P(B|A)P(A)/P(B)", "D) P(A|B)=P(A)+P(B)"], correct: 2 },
{ q: "Bayes formulė:", answers: ["A) P(A|B)=P(B)/P(A)", "B) P(A|B)=P(B|A)P(A)/P(B)", "C) P(A|B)=P(A)+P(B)", "D) P(A|B)=P(A)P(B)"], correct: 1 },
{ q: "Bayes formulė:", answers: ["A) P(A|B)=P(A)+P(B)", "B) P(A|B)=P(B|A)P(A)/P(B)", "C) P(A|B)=P(A)P(B)", "D) P(A|B)=P(B)/P(A)"], correct: 1 },

{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Visada 0", "B) Mažiausią reikšmę", "C) Didžiausią reikšmę", "D) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)"], correct: 3 },
{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)", "B) Didžiausią reikšmę", "C) Visada 0", "D) Mažiausią reikšmę"], correct: 0 },
{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)", "B) Mažiausią reikšmę", "C) Didžiausią reikšmę", "D) Visada 0"], correct: 0 },
{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Mažiausią reikšmę", "B) Didžiausią reikšmę", "C) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)", "D) Visada 0"], correct: 2 },
{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Mažiausią reikšmę", "B) Didžiausią reikšmę", "C) Visada 0", "D) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)"], correct: 3 },
{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)", "B) Mažiausią reikšmę", "C) Visada 0", "D) Didžiausią reikšmę"], correct: 0 },
{ q: "Ką reiškia atsitiktinio dydžio matematinė viltis E[X]?", answers: ["A) Visada 0", "B) Didžiausią reikšmę", "C) Mažiausią reikšmę", "D) Ilgalaikį vidurkį (svertinį reikšmių vidurkį)"], correct: 3 },

{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[1/X]", "B) E[X]^2", "C) E[(X−E[X])^2]", "D) E[X−1]"], correct: 2 },
{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[X]^2", "B) E[X−1]", "C) E[1/X]", "D) E[(X−E[X])^2]"], correct: 3 },
{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[1/X]", "B) E[(X−E[X])^2]", "C) E[X]^2", "D) E[X−1]"], correct: 1 },
{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[(X−E[X])^2]", "B) E[X−1]", "C) E[1/X]", "D) E[X]^2"], correct: 0 },
{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[(X−E[X])^2]", "B) E[1/X]", "C) E[X−1]", "D) E[X]^2"], correct: 0 },
{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[X]^2", "B) E[1/X]", "C) E[(X−E[X])^2]", "D) E[X−1]"], correct: 2 },
{ q: "Kas yra dispersija Var(X)?", answers: ["A) E[X−1]", "B) E[(X−E[X])^2]", "C) E[X]^2", "D) E[1/X]"], correct: 1 },

{ q: "Binominio skirstinio atveju su n=6, p=0.5, kokia P(X=1)? (suapvalinta iki 4 sk.)", answers: ["A) 0.0938", "B) 0.1938", "C) 0.1875", "D) 0.0000"], correct: 0 },
{ q: "Binominio skirstinio atveju su n=7, p=0.5, kokia P(X=2)? (suapvalinta iki 4 sk.)", answers: ["A) 0.2641", "B) 0.3281", "C) 0.1641", "D) 0.0641"], correct: 2 },
{ q: "Binominio skirstinio atveju su n=7, p=0.5, kokia P(X=2)? (suapvalinta iki 4 sk.)", answers: ["A) 0.3281", "B) 0.0641", "C) 0.2641", "D) 0.1641"], correct: 3 },
{ q: "Binominio skirstinio atveju su n=10, p=0.5, kokia P(X=0)? (suapvalinta iki 4 sk.)", answers: ["A) 0.0020", "B) 0.0000", "C) 0.0010", "D) 0.1010"], correct: 2 },
{ q: "Binominio skirstinio atveju su n=10, p=0.5, kokia P(X=4)? (suapvalinta iki 4 sk.)", answers: ["A) 0.1051", "B) 0.2051", "C) 0.3051", "D) 0.4102"], correct: 1 },
{ q: "Binominio skirstinio atveju su n=6, p=0.5, kokia P(X=0)? (suapvalinta iki 4 sk.)", answers: ["A) 0.0156", "B) 0.0312", "C) 0.1156", "D) 0.0000"], correct: 0 },
{ q: "Binominio skirstinio atveju su n=10, p=0.5, kokia P(X=3)? (suapvalinta iki 4 sk.)", answers: ["A) 0.1172", "B) 0.0172", "C) 0.2172", "D) 0.2344"], correct: 0 },

{ q: "Kuo skiriasi maišos funkcija nuo šifravimo?", answers: ["A) Maiša visada turi raktą", "B) Šifravimas visada be rakto", "C) Maiša skirta tik failų kopijavimui", "D) Maiša vienkryptė; šifravimas grįžtamas su raktu"], correct: 3 },
{ q: "Ką užtikrina skaitmeninis parašas?", answers: ["A) Tik suspaudimą", "B) Autentiškumą, vientisumą ir neatsisakymą", "C) Tik anonimiškumą be raktų", "D) Tik greitesnį internetą"], correct: 1 },
{ q: "Kuris algoritmas yra asimetrinis?", answers: ["A) RSA", "B) SHA-256", "C) ChaCha20", "D) AES"], correct: 0 },
{ q: "Kam naudojamas AES?", answers: ["A) Asimetriniam parašui", "B) Simetriniam šifravimui", "C) Maišai", "D) Maršrutizavimui"], correct: 1 },

{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Visada pagreitina šifravimą", "B) Saugumą (brute-force kaina didėja)", "C) Visada mažina saugumą", "D) Panaikina poreikį autentifikacijai"], correct: 1 },
{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Panaikina poreikį autentifikacijai", "B) Saugumą (brute-force kaina didėja)", "C) Visada pagreitina šifravimą", "D) Visada mažina saugumą"], correct: 1 },
{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Visada pagreitina šifravimą", "B) Panaikina poreikį autentifikacijai", "C) Saugumą (brute-force kaina didėja)", "D) Visada mažina saugumą"], correct: 2 },
{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Visada mažina saugumą", "B) Panaikina poreikį autentifikacijai", "C) Saugumą (brute-force kaina didėja)", "D) Visada pagreitina šifravimą"], correct: 2 },
{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Visada mažina saugumą", "B) Panaikina poreikį autentifikacijai", "C) Visada pagreitina šifravimą", "D) Saugumą (brute-force kaina didėja)"], correct: 3 },
{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Panaikina poreikį autentifikacijai", "B) Visada mažina saugumą", "C) Visada pagreitina šifravimą", "D) Saugumą (brute-force kaina didėja)"], correct: 3 },
{ q: "Ką dažniausiai didina ilgesnis raktas?", answers: ["A) Visada pagreitina šifravimą", "B) Visada mažina saugumą", "C) Panaikina poreikį autentifikacijai", "D) Saugumą (brute-force kaina didėja)"], correct: 3 },

{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Išjungti kolizijas visiems laikams", "B) Sumažinti failų dydį", "C) Apsaugai nuo rainbow table ir identiškų maišų", "D) Pagreitinti CPU"], correct: 2 },
{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Pagreitinti CPU", "B) Apsaugai nuo rainbow table ir identiškų maišų", "C) Išjungti kolizijas visiems laikams", "D) Sumažinti failų dydį"], correct: 1 },
{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Apsaugai nuo rainbow table ir identiškų maišų", "B) Pagreitinti CPU", "C) Išjungti kolizijas visiems laikams", "D) Sumažinti failų dydį"], correct: 0 },
{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Pagreitinti CPU", "B) Sumažinti failų dydį", "C) Apsaugai nuo rainbow table ir identiškų maišų", "D) Išjungti kolizijas visiems laikams"], correct: 2 },
{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Apsaugai nuo rainbow table ir identiškų maišų", "B) Išjungti kolizijas visiems laikams", "C) Sumažinti failų dydį", "D) Pagreitinti CPU"], correct: 0 },
{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Apsaugai nuo rainbow table ir identiškų maišų", "B) Pagreitinti CPU", "C) Išjungti kolizijas visiems laikams", "D) Sumažinti failų dydį"], correct: 0 },
{ q: "Kam naudojama 'salt' slaptažodžių maišyme?", answers: ["A) Apsaugai nuo rainbow table ir identiškų maišų", "B) Išjungti kolizijas visiems laikams", "C) Sumažinti failų dydį", "D) Pagreitinti CPU"], correct: 0 },

{ q: "Kokia TLS paskirtis?", answers: ["A) Rūšiuoti masyvus", "B) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)", "C) Valdyti procesus OS", "D) Kompiliuoti kodą"], correct: 1 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)", "B) Rūšiuoti masyvus", "C) Valdyti procesus OS", "D) Kompiliuoti kodą"], correct: 0 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Valdyti procesus OS", "B) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)", "C) Kompiliuoti kodą", "D) Rūšiuoti masyvus"], correct: 1 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Rūšiuoti masyvus", "B) Kompiliuoti kodą", "C) Valdyti procesus OS", "D) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)"], correct: 3 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Kompiliuoti kodą", "B) Rūšiuoti masyvus", "C) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)", "D) Valdyti procesus OS"], correct: 2 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)", "B) Rūšiuoti masyvus", "C) Kompiliuoti kodą", "D) Valdyti procesus OS"], correct: 0 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Rūšiuoti masyvus", "B) Kompiliuoti kodą", "C) Valdyti procesus OS", "D) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)"], correct: 3 },
{ q: "Kokia TLS paskirtis?", answers: ["A) Rūšiuoti masyvus", "B) Valdyti procesus OS", "C) Šifruoti ir autentifikuoti ryšį (pvz., HTTPS)", "D) Kompiliuoti kodą"], correct: 2 },

{ q: "Kas yra MAC (Message Authentication Code)?", answers: ["A) Disko formatas", "B) Grafų algoritmas", "C) Asimetrinis parašas be rakto", "D) Vientisumo ir autentikos kodas su slaptu raktu"], correct: 3 },
{ q: "Kas yra MAC (Message Authentication Code)?", answers: ["A) Grafų algoritmas", "B) Asimetrinis parašas be rakto", "C) Vientisumo ir autentikos kodas su slaptu raktu", "D) Disko formatas"], correct: 2 },

// C++ / OOP
{ q: "Kam naudojami šablonai (templates)?", answers: ["A) Generiniam (tipiškai parametruotam) kodui compile-time", "B) Duomenų bazei kurti", "C) Failų šifravimui", "D) Vykdymui tinkle"], correct: 0 },
{ q: "Kam naudojami šablonai (templates)?", answers: ["A) Duomenų bazei kurti", "B) Generiniam (tipiškai parametruotam) kodui compile-time", "C) Failų šifravimui", "D) Vykdymui tinkle"], correct: 1 },
{ q: "Kam naudojami šablonai (templates)?", answers: ["A) Vykdymui tinkle", "B) Duomenų bazei kurti", "C) Failų šifravimui", "D) Generiniam (tipiškai parametruotam) kodui compile-time"], correct: 3 },
{ q: "Kam naudojami šablonai (templates)?", answers: ["A) Generiniam (tipiškai parametruotam) kodui compile-time", "B) Failų šifravimui", "C) Vykdymui tinkle", "D) Duomenų bazei kurti"], correct: 0 },

{ q: "Kuo skiriasi nuoroda (reference) nuo rodyklės (pointer)?", answers: ["A) Rodyklė visada saugesnė", "B) Nuoroda negali būti null ir paprastai nepernukreipiama po inicializacijos", "C) Nuoroda visada rodo į heap", "D) Rodyklė negali būti null"], correct: 1 },
{ q: "Kuo skiriasi nuoroda (reference) nuo rodyklės (pointer)?", answers: ["A) Nuoroda visada rodo į heap", "B) Rodyklė negali būti null", "C) Nuoroda negali būti null ir paprastai nepernukreipiama po inicializacijos", "D) Rodyklė visada saugesnė"], correct: 2 },
{ q: "Kuo skiriasi nuoroda (reference) nuo rodyklės (pointer)?", answers: ["A) Rodyklė visada saugesnė", "B) Rodyklė negali būti null", "C) Nuoroda visada rodo į heap", "D) Nuoroda negali būti null ir paprastai nepernukreipiama po inicializacijos"], correct: 3 },
{ q: "Kuo skiriasi nuoroda (reference) nuo rodyklės (pointer)?", answers: ["A) Nuoroda negali būti null ir paprastai nepernukreipiama po inicializacijos", "B) Rodyklė negali būti null", "C) Rodyklė visada saugesnė", "D) Nuoroda visada rodo į heap"], correct: 0 },

{ q: "Kas yra RAII C++ kalboje?", answers: ["A) Tik garbage collection", "B) Tik rekursija", "C) Resursų valdymas per objektų gyvavimo trukmę (konstruktorius/destruktorius)", "D) Tik SQL"], correct: 2 },
{ q: "Kas yra RAII C++ kalboje?", answers: ["A) Resursų valdymas per objektų gyvavimo trukmę (konstruktorius/destruktorius)", "B) Tik garbage collection", "C) Tik SQL", "D) Tik rekursija"], correct: 0 },
{ q: "Kas yra RAII C++ kalboje?", answers: ["A) Tik garbage collection", "B) Resursų valdymas per objektų gyvavimo trukmę (konstruktorius/destruktorius)", "C) Tik rekursija", "D) Tik SQL"], correct: 1 },
{ q: "Kas yra RAII C++ kalboje?", answers: ["A) Tik SQL", "B) Tik rekursija", "C) Tik garbage collection", "D) Resursų valdymas per objektų gyvavimo trukmę (konstruktorius/destruktorius)"], correct: 3 },

{ q: "Ką reiškia 'move semantics'?", answers: ["A) Visada kopijuoja giliai", "B) Išteklių perdavimą be brangios kopijos (naudojant rvalue)", "C) Tai tas pats kas garbage collection", "D) Draudžia kopijavimą"], correct: 1 },
{ q: "Ką reiškia 'move semantics'?", answers: ["A) Tai tas pats kas garbage collection", "B) Išteklių perdavimą be brangios kopijos (naudojant rvalue)", "C) Draudžia kopijavimą", "D) Visada kopijuoja giliai"], correct: 1 },
{ q: "Ką reiškia 'move semantics'?", answers: ["A) Išteklių perdavimą be brangios kopijos (naudojant rvalue)", "B) Draudžia kopijavimą", "C) Visada kopijuoja giliai", "D) Tai tas pats kas garbage collection"], correct: 0 },
{ q: "Ką reiškia 'move semantics'?", answers: ["A) Tai tas pats kas garbage collection", "B) Draudžia kopijavimą", "C) Visada kopijuoja giliai", "D) Išteklių perdavimą be brangios kopijos (naudojant rvalue)"], correct: 3 },
{ q: "Ką reiškia 'move semantics'?", answers: ["A) Tai tas pats kas garbage collection", "B) Draudžia kopijavimą", "C) Išteklių perdavimą be brangios kopijos (naudojant rvalue)", "D) Visada kopijuoja giliai"], correct: 2 },

{ q: "Kam reikalingas 'virtual' metodas?", answers: ["A) Dinaminei (runtime) polimorfijai per bazinį rodyklę/nuorodą", "B) Kad metodas taptų šablonu", "C) Kad metodas veiktų tik compile-time", "D) Kad metodas būtų greitesnis visada"], correct: 0 },
{ q: "Kam reikalingas 'virtual' metodas?", answers: ["A) Dinaminei (runtime) polimorfijai per bazinį rodyklę/nuorodą", "B) Kad metodas veiktų tik compile-time", "C) Kad metodas būtų greitesnis visada", "D) Kad metodas taptų šablonu"], correct: 0 },
{ q: "Kam reikalingas 'virtual' metodas?", answers: ["A) Kad metodas veiktų tik compile-time", "B) Dinaminei (runtime) polimorfijai per bazinį rodyklę/nuorodą", "C) Kad metodas taptų šablonu", "D) Kad metodas būtų greitesnis visada"], correct: 1 },
{ q: "Kam reikalingas 'virtual' metodas?", answers: ["A) Kad metodas taptų šablonu", "B) Kad metodas veiktų tik compile-time", "C) Dinaminei (runtime) polimorfijai per bazinį rodyklę/nuorodą", "D) Kad metodas būtų greitesnis visada"], correct: 2 },
{ q: "Kam reikalingas 'virtual' metodas?", answers: ["A) Kad metodas taptų šablonu", "B) Kad metodas būtų greitesnis visada", "C) Kad metodas veiktų tik compile-time", "D) Dinaminei (runtime) polimorfijai per bazinį rodyklę/nuorodą"], correct: 3 },

// UI / UX
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) TCP kontrolė", "B) Sistemos būsenos matomumas (feedback)", "C) Disko defragmentavimas", "D) Kodo kompiliavimas"], correct: 1 },
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) Disko defragmentavimas", "B) Sistemos būsenos matomumas (feedback)", "C) Kodo kompiliavimas", "D) TCP kontrolė"], correct: 1 },
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) Sistemos būsenos matomumas (feedback)", "B) Disko defragmentavimas", "C) TCP kontrolė", "D) Kodo kompiliavimas"], correct: 0 },
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) Sistemos būsenos matomumas (feedback)", "B) Disko defragmentavimas", "C) Kodo kompiliavimas", "D) TCP kontrolė"], correct: 0 },
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) Sistemos būsenos matomumas (feedback)", "B) TCP kontrolė", "C) Kodo kompiliavimas", "D) Disko defragmentavimas"], correct: 0 },
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) Kodo kompiliavimas", "B) TCP kontrolė", "C) Sistemos būsenos matomumas (feedback)", "D) Disko defragmentavimas"], correct: 2 },
{ q: "Kuri Nielsen heuristika teisinga?", answers: ["A) Kodo kompiliavimas", "B) TCP kontrolė", "C) Disko defragmentavimas", "D) Sistemos būsenos matomumas (feedback)"], correct: 3 },

{ q: "Kas yra 'affordance'?", answers: ["A) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)", "B) Duomenų bazės indeksas", "C) Procesoriaus registras", "D) Šifravimo raktas"], correct: 0 },
{ q: "Kas yra 'affordance'?", answers: ["A) Duomenų bazės indeksas", "B) Procesoriaus registras", "C) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)", "D) Šifravimo raktas"], correct: 2 },
{ q: "Kas yra 'affordance'?", answers: ["A) Procesoriaus registras", "B) Šifravimo raktas", "C) Duomenų bazės indeksas", "D) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)"], correct: 3 },
{ q: "Kas yra 'affordance'?", answers: ["A) Duomenų bazės indeksas", "B) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)", "C) Procesoriaus registras", "D) Šifravimo raktas"], correct: 1 },
{ q: "Kas yra 'affordance'?", answers: ["A) Procesoriaus registras", "B) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)", "C) Šifravimo raktas", "D) Duomenų bazės indeksas"], correct: 1 },
{ q: "Kas yra 'affordance'?", answers: ["A) Duomenų bazės indeksas", "B) Šifravimo raktas", "C) Procesoriaus registras", "D) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)"], correct: 3 },
{ q: "Kas yra 'affordance'?", answers: ["A) Šifravimo raktas", "B) Procesoriaus registras", "C) Duomenų bazės indeksas", "D) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)"], correct: 3 },
{ q: "Kas yra 'affordance'?", answers: ["A) Procesoriaus registras", "B) Šifravimo raktas", "C) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)", "D) Duomenų bazės indeksas"], correct: 2 },
{ q: "Kas yra 'affordance'?", answers: ["A) Procesoriaus registras", "B) Duomenų bazės indeksas", "C) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)", "D) Šifravimo raktas"], correct: 2 },
{ q: "Kas yra 'affordance'?", answers: ["A) Šifravimo raktas", "B) Procesoriaus registras", "C) Duomenų bazės indeksas", "D) Užuomina, kaip elementą galima naudoti (pvz., mygtukas atrodo spaudžiamas)"], correct: 3 },

{ q: "Kodėl svarbus grįžtamasis ryšys UI?", answers: ["A) Vartotojas supranta, kas įvyko po veiksmo", "B) Kad būtų daugiau animacijų", "C) Kad būtų daugiau RAM", "D) Kad būtų daugiau SQL"], correct: 0 },
{ q: "Kodėl svarbus grįžtamasis ryšys UI?", answers: ["A) Kad būtų daugiau RAM", "B) Kad būtų daugiau animacijų", "C) Kad būtų daugiau SQL", "D) Vartotojas supranta, kas įvyko po veiksmo"], correct: 3 },
{ q: "Kodėl svarbus grįžtamasis ryšys UI?", answers: ["A) Vartotojas supranta, kas įvyko po veiksmo", "B) Kad būtų daugiau RAM", "C) Kad būtų daugiau animacijų", "D) Kad būtų daugiau SQL"], correct: 0 },
{ q: "Kodėl svarbus grįžtamasis ryšys UI?", answers: ["A) Kad būtų daugiau animacijų", "B) Kad būtų daugiau SQL", "C) Kad būtų daugiau RAM", "D) Vartotojas supranta, kas įvyko po veiksmo"], correct: 3 },
{ q: "Kodėl svarbus grįžtamasis ryšys UI?", answers: ["A) Kad būtų daugiau animacijų", "B) Kad būtų daugiau SQL", "C) Kad būtų daugiau RAM", "D) Vartotojas supranta, kas įvyko po veiksmo"], correct: 3 },

{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad sistema būtų tik mobiliesiems", "B) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)", "C) Kad būtų naudojamas tik mainframe", "D) Kad UI būtų be teksto"], correct: 1 },
{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad būtų naudojamas tik mainframe", "B) Kad UI būtų be teksto", "C) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)", "D) Kad sistema būtų tik mobiliesiems"], correct: 2 },
{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad būtų naudojamas tik mainframe", "B) Kad sistema būtų tik mobiliesiems", "C) Kad UI būtų be teksto", "D) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)"], correct: 3 },
{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad sistema būtų tik mobiliesiems", "B) Kad UI būtų be teksto", "C) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)", "D) Kad būtų naudojamas tik mainframe"], correct: 2 },
{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad būtų naudojamas tik mainframe", "B) Kad sistema būtų tik mobiliesiems", "C) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)", "D) Kad UI būtų be teksto"], correct: 2 },
{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad būtų naudojamas tik mainframe", "B) Kad UI būtų be teksto", "C) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)", "D) Kad sistema būtų tik mobiliesiems"], correct: 2 },
{ q: "Ką reiškia prieinamumas (accessibility)?", answers: ["A) Kad sistema būtų naudojama ir žmonėms su negalia (kontrastas, klaviatūra ir kt.)", "B) Kad būtų naudojamas tik mainframe", "C) Kad sistema būtų tik mobiliesiems", "D) Kad UI būtų be teksto"], correct: 0 },

// Testavimas / CI / UML
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja mažą kodo dalį izoliuotai", "B) Testuoja visą sistemą su vartotojais", "C) Testuoja tik UI spalvas", "D) Testuoja tik tinklą"], correct: 0 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja tik UI spalvas", "B) Testuoja mažą kodo dalį izoliuotai", "C) Testuoja tik tinklą", "D) Testuoja visą sistemą su vartotojais"], correct: 1 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja mažą kodo dalį izoliuotai", "B) Testuoja tik UI spalvas", "C) Testuoja visą sistemą su vartotojais", "D) Testuoja tik tinklą"], correct: 0 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja tik tinklą", "B) Testuoja visą sistemą su vartotojais", "C) Testuoja mažą kodo dalį izoliuotai", "D) Testuoja tik UI spalvas"], correct: 2 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja tik tinklą", "B) Testuoja visą sistemą su vartotojais", "C) Testuoja mažą kodo dalį izoliuotai", "D) Testuoja tik UI spalvas"], correct: 2 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja tik UI spalvas", "B) Testuoja visą sistemą su vartotojais", "C) Testuoja mažą kodo dalį izoliuotai", "D) Testuoja tik tinklą"], correct: 2 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja visą sistemą su vartotojais", "B) Testuoja tik tinklą", "C) Testuoja tik UI spalvas", "D) Testuoja mažą kodo dalį izoliuotai"], correct: 3 },
{ q: "Kuo skiriasi vienetinis testas (unit test)?", answers: ["A) Testuoja visą sistemą su vartotojais", "B) Testuoja mažą kodo dalį izoliuotai", "C) Testuoja tik tinklą", "D) Testuoja tik UI spalvas"], correct: 1 },

{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Tik kodo komentarai", "B) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus", "C) Tik DB indeksai", "D) Tik serverio log'ai"], correct: 1 },
{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Tik kodo komentarai", "B) Tik DB indeksai", "C) Tik serverio log'ai", "D) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus"], correct: 3 },
{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus", "B) Tik kodo komentarai", "C) Tik serverio log'ai", "D) Tik DB indeksai"], correct: 0 },
{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Tik DB indeksai", "B) Tik kodo komentarai", "C) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus", "D) Tik serverio log'ai"], correct: 2 },
{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Tik kodo komentarai", "B) Tik serverio log'ai", "C) Tik DB indeksai", "D) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus"], correct: 3 },
{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus", "B) Tik serverio log'ai", "C) Tik DB indeksai", "D) Tik kodo komentarai"], correct: 0 },
{ q: "Kas yra reikalavimų specifikacija?", answers: ["A) Dokumentas, aprašantis sistemos funkcinius ir nefunkcinius reikalavimus", "B) Tik serverio log'ai", "C) Tik kodo komentarai", "D) Tik DB indeksai"], correct: 0 },

{ q: "Kas yra CI (Continuous Integration)?", answers: ["A) Duomenų bazės atsarginė kopija", "B) Rankinis deploy kartą per metus", "C) Dažnas kodo integravimas su automatiniu build/test", "D) CPU spartinimas"], correct: 2 },
{ q: "Kas yra CI (Continuous Integration)?", answers: ["A) Rankinis deploy kartą per metus", "B) Dažnas kodo integravimas su automatiniu build/test", "C) Duomenų bazės atsarginė kopija", "D) CPU spartinimas"], correct: 1 },
{ q: "Kas yra CI (Continuous Integration)?", answers: ["A) Duomenų bazės atsarginė kopija", "B) CPU spartinimas", "C) Dažnas kodo integravimas su automatiniu build/test", "D) Rankinis deploy kartą per metus"], correct: 2 },
{ q: "Kas yra CI (Continuous Integration)?", answers: ["A) CPU spartinimas", "B) Rankinis deploy kartą per metus", "C) Dažnas kodo integravimas su automatiniu build/test", "D) Duomenų bazės atsarginė kopija"], correct: 2 },
{ q: "Kas yra CI (Continuous Integration)?", answers: ["A) CPU spartinimas", "B) Dažnas kodo integravimas su automatiniu build/test", "C) Duomenų bazės atsarginė kopija", "D) Rankinis deploy kartą per metus"], correct: 1 },

{ q: "Kam naudojama UML klasės diagrama?", answers: ["A) Aprašyti IP maršrutą", "B) Šifruoti duomenis", "C) Pavaizduoti klases, jų atributus, metodus ir ryšius", "D) Skaičiuoti integralus"], correct: 2 },
{ q: "Kam naudojama UML klasės diagrama?", answers: ["A) Šifruoti duomenis", "B) Skaičiuoti integralus", "C) Aprašyti IP maršrutą", "D) Pavaizduoti klases, jų atributus, metodus ir ryšius"], correct: 3 },
{ q: "Kam naudojama UML klasės diagrama?", answers: ["A) Aprašyti IP maršrutą", "B) Skaičiuoti integralus", "C) Šifruoti duomenis", "D) Pavaizduoti klases, jų atributus, metodus ir ryšius"], correct: 3 },

// Prolog / loginis programavimas
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Padidinti tipų inferenciją", "B) Sukurti naują procesą", "C) Užšifruoti kintamuosius", "D) Apriboti backtracking ir pasirinkimų medį"], correct: 3 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Sukurti naują procesą", "B) Užšifruoti kintamuosius", "C) Padidinti tipų inferenciją", "D) Apriboti backtracking ir pasirinkimų medį"], correct: 3 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Užšifruoti kintamuosius", "B) Apriboti backtracking ir pasirinkimų medį", "C) Padidinti tipų inferenciją", "D) Sukurti naują procesą"], correct: 1 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Sukurti naują procesą", "B) Padidinti tipų inferenciją", "C) Apriboti backtracking ir pasirinkimų medį", "D) Užšifruoti kintamuosius"], correct: 2 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Padidinti tipų inferenciją", "B) Sukurti naują procesą", "C) Apriboti backtracking ir pasirinkimų medį", "D) Užšifruoti kintamuosius"], correct: 2 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Apriboti backtracking ir pasirinkimų medį", "B) Padidinti tipų inferenciją", "C) Užšifruoti kintamuosius", "D) Sukurti naują procesą"], correct: 0 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Apriboti backtracking ir pasirinkimų medį", "B) Padidinti tipų inferenciją", "C) Sukurti naują procesą", "D) Užšifruoti kintamuosius"], correct: 0 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Apriboti backtracking ir pasirinkimų medį", "B) Užšifruoti kintamuosius", "C) Sukurti naują procesą", "D) Padidinti tipų inferenciją"], correct: 0 },
{ q: "Kam dažnai naudojamas 'cut' (!) Prolog'e?", answers: ["A) Užšifruoti kintamuosius", "B) Sukurti naują procesą", "C) Apriboti backtracking ir pasirinkimų medį", "D) Padidinti tipų inferenciją"], correct: 2 },

{ q: "Kas yra taisyklė Prolog'e?", answers: ["A) Disko sektorius", "B) Kompiliatoriaus direktyva #include", "C) HTTP antraštė", "D) Išvada, kuri galioja jei tenkinamos sąlygos (:-)"], correct: 3 },
{ q: "Kas yra taisyklė Prolog'e?", answers: ["A) HTTP antraštė", "B) Disko sektorius", "C) Kompiliatoriaus direktyva #include", "D) Išvada, kuri galioja jei tenkinamos sąlygos (:-)"], correct: 3 },
{ q: "Kas yra taisyklė Prolog'e?", answers: ["A) Išvada, kuri galioja jei tenkinamos sąlygos (:-)", "B) Kompiliatoriaus direktyva #include", "C) Disko sektorius", "D) HTTP antraštė"], correct: 0 },
{ q: "Kas yra taisyklė Prolog'e?", answers: ["A) Disko sektorius", "B) Išvada, kuri galioja jei tenkinamos sąlygos (:-)", "C) HTTP antraštė", "D) Kompiliatoriaus direktyva #include"], correct: 1 },
{ q: "Kas yra taisyklė Prolog'e?", answers: ["A) Kompiliatoriaus direktyva #include", "B) HTTP antraštė", "C) Išvada, kuri galioja jei tenkinamos sąlygos (:-)", "D) Disko sektorius"], correct: 2 },

{ q: "Kas yra faktas Prolog'e?", answers: ["A) SQL indeksas", "B) Teiginys apie santykį, pvz. parent(alice,bob).", "C) Ciklas for", "D) Klasės aprašas"], correct: 1 },
{ q: "Kas yra faktas Prolog'e?", answers: ["A) SQL indeksas", "B) Teiginys apie santykį, pvz. parent(alice,bob).", "C) Klasės aprašas", "D) Ciklas for"], correct: 1 },
{ q: "Kas yra faktas Prolog'e?", answers: ["A) Ciklas for", "B) SQL indeksas", "C) Klasės aprašas", "D) Teiginys apie santykį, pvz. parent(alice,bob)."], correct: 3 },
{ q: "Kas yra faktas Prolog'e?", answers: ["A) Klasės aprašas", "B) Ciklas for", "C) Teiginys apie santykį, pvz. parent(alice,bob).", "D) SQL indeksas"], correct: 2 },

{ q: "Kas yra backtracking?", answers: ["A) Failų kopijavimas", "B) Duomenų šifravimas", "C) CPU overclocking", "D) Alternatyvių sprendimų paieška grįžtant atgal"], correct: 3 },
{ q: "Kas yra backtracking?", answers: ["A) Alternatyvių sprendimų paieška grįžtant atgal", "B) Duomenų šifravimas", "C) Failų kopijavimas", "D) CPU overclocking"], correct: 0 },
{ q: "Kas yra backtracking?", answers: ["A) Alternatyvių sprendimų paieška grįžtant atgal", "B) CPU overclocking", "C) Duomenų šifravimas", "D) Failų kopijavimas"], correct: 0 },
{ q: "Kas yra backtracking?", answers: ["A) Duomenų šifravimas", "B) Alternatyvių sprendimų paieška grįžtant atgal", "C) CPU overclocking", "D) Failų kopijavimas"], correct: 1 },
{ q: "Kas yra backtracking?", answers: ["A) Failų kopijavimas", "B) CPU overclocking", "C) Duomenų šifravimas", "D) Alternatyvių sprendimų paieška grįžtant atgal"], correct: 3 },
{ q: "Kas yra backtracking?", answers: ["A) Duomenų šifravimas", "B) Failų kopijavimas", "C) CPU overclocking", "D) Alternatyvių sprendimų paieška grįžtant atgal"], correct: 3 },
{ q: "Kas yra backtracking?", answers: ["A) Alternatyvių sprendimų paieška grįžtant atgal", "B) Failų kopijavimas", "C) Duomenų šifravimas", "D) CPU overclocking"], correct: 0 },
{ q: "Kas yra backtracking?", answers: ["A) Failų kopijavimas", "B) Alternatyvių sprendimų paieška grįžtant atgal", "C) CPU overclocking", "D) Duomenų šifravimas"], correct: 1 },
{ q: "Kas yra backtracking?", answers: ["A) Failų kopijavimas", "B) Alternatyvių sprendimų paieška grįžtant atgal", "C) CPU overclocking", "D) Duomenų šifravimas"], correct: 1 },
{ q: "Kas yra backtracking?", answers: ["A) Alternatyvių sprendimų paieška grįžtant atgal", "B) CPU overclocking", "C) Duomenų šifravimas", "D) Failų kopijavimas"], correct: 0 },

// Paradigmos
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Tik GUI kūrimas", "B) Tik O(1) algoritmai", "C) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos", "D) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška"], correct: 3 },
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Tik GUI kūrimas", "B) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos", "C) Tik O(1) algoritmai", "D) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška"], correct: 3 },
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Tik GUI kūrimas", "B) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos", "C) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška", "D) Tik O(1) algoritmai"], correct: 2 },
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška", "B) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos", "C) Tik O(1) algoritmai", "D) Tik GUI kūrimas"], correct: 0 },
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Tik O(1) algoritmai", "B) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos", "C) Tik GUI kūrimas", "D) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška"], correct: 3 },
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška", "B) Tik O(1) algoritmai", "C) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos", "D) Tik GUI kūrimas"], correct: 0 },
{ q: "Kas būdinga loginiam programavimui?", answers: ["A) Tik GUI kūrimas", "B) Užduotis aprašoma faktais ir taisyklėmis; sprendimas randamas paieška", "C) Tik O(1) algoritmai", "D) Instrukcijų vykdymas nuo viršaus iki apačios be paieškos"], correct: 1 },

{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Tik rekursija ir sąrašai", "B) Klasės/objektai, inkapsuliacija ir polimorfizmas", "C) Tik teiginių logika", "D) Tik SQL lentelės"], correct: 1 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Klasės/objektai, inkapsuliacija ir polimorfizmas", "B) Tik teiginių logika", "C) Tik rekursija ir sąrašai", "D) Tik SQL lentelės"], correct: 0 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Tik rekursija ir sąrašai", "B) Klasės/objektai, inkapsuliacija ir polimorfizmas", "C) Tik teiginių logika", "D) Tik SQL lentelės"], correct: 1 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Klasės/objektai, inkapsuliacija ir polimorfizmas", "B) Tik SQL lentelės", "C) Tik rekursija ir sąrašai", "D) Tik teiginių logika"], correct: 0 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Tik SQL lentelės", "B) Tik rekursija ir sąrašai", "C) Klasės/objektai, inkapsuliacija ir polimorfizmas", "D) Tik teiginių logika"], correct: 2 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Tik teiginių logika", "B) Klasės/objektai, inkapsuliacija ir polimorfizmas", "C) Tik SQL lentelės", "D) Tik rekursija ir sąrašai"], correct: 1 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Tik teiginių logika", "B) Tik rekursija ir sąrašai", "C) Tik SQL lentelės", "D) Klasės/objektai, inkapsuliacija ir polimorfizmas"], correct: 3 },
{ q: "Kas būdinga objektiniam programavimui?", answers: ["A) Klasės/objektai, inkapsuliacija ir polimorfizmas", "B) Tik SQL lentelės", "C) Tik rekursija ir sąrašai", "D) Tik teiginių logika"], correct: 0 },

{ q: "Kuris teiginys labiausiai būdingas procedūriniam stiliui?", answers: ["A) Daugiau dėmesio valdymo srautui ir kintamai būsenai", "B) Visi duomenys immutable", "C) Visos funkcijos grynos", "D) Sprendimai gaunami unifikacija"], correct: 0 },
{ q: "Kuris teiginys labiausiai būdingas procedūriniam stiliui?", answers: ["A) Visos funkcijos grynos", "B) Sprendimai gaunami unifikacija", "C) Daugiau dėmesio valdymo srautui ir kintamai būsenai", "D) Visi duomenys immutable"], correct: 2 },
{ q: "Kuris teiginys labiausiai būdingas procedūriniam stiliui?", answers: ["A) Daugiau dėmesio valdymo srautui ir kintamai būsenai", "B) Visos funkcijos grynos", "C) Sprendimai gaunami unifikacija", "D) Visi duomenys immutable"], correct: 0 },
{ q: "Kuris teiginys labiausiai būdingas procedūriniam stiliui?", answers: ["A) Visos funkcijos grynos", "B) Sprendimai gaunami unifikacija", "C) Visi duomenys immutable", "D) Daugiau dėmesio valdymo srautui ir kintamai būsenai"], correct: 3 },
{ q: "Kuris teiginys labiausiai būdingas procedūriniam stiliui?", answers: ["A) Visi duomenys immutable", "B) Visos funkcijos grynos", "C) Sprendimai gaunami unifikacija", "D) Daugiau dėmesio valdymo srautui ir kintamai būsenai"], correct: 3 },

{ q: "Kuris teiginys būdingas funkciniam programavimui?", answers: ["A) Visada naudojamas goto", "B) Visada naudojamas globalus state", "C) Pirmenybė teikiama grynoms funkcijoms ir immutable duomenims", "D) Paveldėjimas yra pagrindas"], correct: 2 },
{ q: "Kuris teiginys būdingas funkciniam programavimui?", answers: ["A) Paveldėjimas yra pagrindas", "B) Visada naudojamas goto", "C) Pirmenybė teikiama grynoms funkcijoms ir immutable duomenims", "D) Visada naudojamas globalus state"], correct: 2 },
{ q: "Kuris teiginys būdingas funkciniam programavimui?", answers: ["A) Paveldėjimas yra pagrindas", "B) Visada naudojamas globalus state", "C) Pirmenybė teikiama grynoms funkcijoms ir immutable duomenims", "D) Visada naudojamas goto"], correct: 2 },
{ q: "Kuris teiginys būdingas funkciniam programavimui?", answers: ["A) Visada naudojamas goto", "B) Visada naudojamas globalus state", "C) Paveldėjimas yra pagrindas", "D) Pirmenybė teikiama grynoms funkcijoms ir immutable duomenims"], correct: 3 }

];
  
  /* ===================== EKRANAI / ELEMENTAI ===================== */
  const screens = {};
  let startBtn, backToMapBtn;
  
  let modePopup, choose9Btn, choose81Btn, closeModePopupBtn;
  let codePopup, codeValueEl, closePopupBtn;
  
  let unlockDoorBtn, finalMsgEl;
  let c1, c2, c3, c4;
  
  let currentLevelEl;
  let boardRoot, questionEl, answersEl, messageEl, newGameBtn;
  

  let hud1, hud2, hud3, hud4;
  

  let winnerPanel, backToStartFromFinalBtn;
  
  let selectedLevel = 1;
  let selectedMode = null; 
  
  /* ===================== LEVEL SISTEMA ===================== */
  const levelState = {
    unlocked: 1,
    codes: Object.fromEntries(Array.from({ length: 16 }, (_, i) => [i + 1, null]))
  };
  
  /* ===================== FINAL KODO LOGIKA (iš 16 -> 4) ===================== */
  function firstDigitFromSum(nums) {
    const sum = nums.reduce((a, b) => a + b, 0);
    const s = String(Math.abs(sum));
    if (s.length >= 2) 
    return s[1];
  }
  
  function buildFinalCodeFrom16() {
    const arr = Array.from({ length: 16 }, (_, i) => Number(levelState.codes[i + 1]));
    if (arr.some(n => !Number.isFinite(n))) return null;
  
    const d1 = firstDigitFromSum(arr.slice(0, 4));     
    const d2 = firstDigitFromSum(arr.slice(4, 8));     
    const d3 = firstDigitFromSum(arr.slice(8, 12));    
    const d4 = firstDigitFromSum(arr.slice(12, 16));   
  
    return `${d1}${d2}${d3}${d4}`;
  }
  
  /* ===================== ŽAIDIMO (LENTOS) BŪSENA ===================== */
  let allowPlayerPlacement = false;
  let answeringLocked = false;
  

  let minis = [];
  let bigState = null;

  let simpleCells = [];
  let simpleState = { winner: null };
  
  /* ===================== INIT ===================== */
window.addEventListener("DOMContentLoaded", () => {

    // screens
    screens.start = document.getElementById("startScreen");
    screens.map   = document.getElementById("mapScreen");
    screens.game  = document.getElementById("gameScreen");
    screens.final = document.getElementById("finalScreen");
  
    // buttons
    startBtn = document.getElementById("startBtn");
    backToMapBtn = document.getElementById("backToMap");
  
    // popups
    modePopup = document.getElementById("modePopup");
    choose9Btn = document.getElementById("choose9");
    choose81Btn = document.getElementById("choose81");
    closeModePopupBtn = document.getElementById("closeModePopup");
  
    codePopup = document.getElementById("codePopup");
    codeValueEl = document.getElementById("codeValue");
    closePopupBtn = document.getElementById("closePopup");
  
    // game ui
    currentLevelEl = document.getElementById("currentLevel");
    boardRoot = document.getElementById("boardRoot");
    questionEl = document.getElementById("question");
    answersEl = document.getElementById("answers");
    messageEl = document.getElementById("message");
    newGameBtn = document.getElementById("newGame");
  
    // final ui
    unlockDoorBtn = document.getElementById("unlockDoor");
    finalMsgEl = document.getElementById("finalMsg");
    c1 = document.getElementById("c1");
    c2 = document.getElementById("c2");
    c3 = document.getElementById("c3");
    c4 = document.getElementById("c4");
  
    // wrong code actions (NAUJA)
    wrongCodeActions = document.getElementById("wrongCodeActions");
    tryAgainBtn = document.getElementById("tryAgainBtn");
    backToMapFromFinalBtn = document.getElementById("backToMapFromFinal");
  
    // winner ui
    winnerPanel = document.getElementById("winnerPanel");
    backToStartFromFinalBtn = document.getElementById("backToStartFromFinal");
  
    // HUD
    hud1 = document.getElementById("hud1");
    hud2 = document.getElementById("hud2");
    hud3 = document.getElementById("hud3");
    hud4 = document.getElementById("hud4");
  
    // Saugikliai
    if (!screens.start || !screens.map || !screens.game || !screens.final) {
      console.error("Trūksta screen elementų (start/map/game/final). Patikrink index.html ID.");
      return;
    }
  
    // Start → Map
    if (startBtn) {
      startBtn.addEventListener("click", () => showScreen("map"));
    } else {
      console.error("Neradau #startBtn");
    }
  
    // Hotspot click + keyboard
    document.querySelectorAll(".hotspot").forEach(h => {
      const handler = () => {
        const lvl = Number(h.dataset.level);
        if (!Number.isFinite(lvl)) return;
        if (lvl > levelState.unlocked) return;
        selectedLevel = lvl;
        openModePopup();
      };
  
      h.addEventListener("click", handler);
      h.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });
  
    // Mode choose
    choose9Btn?.addEventListener("click", () => {
      selectedMode = 9;
      closeModePopup();
      startLevelGame();
    });
  
    choose81Btn?.addEventListener("click", () => {
      selectedMode = 81;
      closeModePopup();
      startLevelGame();
    });
  
    closeModePopupBtn?.addEventListener("click", closeModePopup);
  
    // Back to map (iš game)
    backToMapBtn?.addEventListener("click", () => {
      resetGameUIState();
      hideWinnerPanel();
      showScreen("map");
      refreshLocks();
      updateCodeHud();
    });
  
    // Code popup close
    closePopupBtn?.addEventListener("click", () => {
      codePopup?.classList.add("hidden");
  
      updateCodeHud();
      refreshLocks();
  
      const allCodesCollected = Array.from({ length: 16 }, (_, i) => i + 1)
        .every(i => levelState.codes[i] !== null);
  
      if (levelState.unlocked >= 16 && allCodesCollected) {
        hideWinnerPanel();
        if (finalMsgEl) finalMsgEl.textContent = "";
        showScreen("final");
      } else {
        showScreen("map");
      }
    });
  
    // Final unlock
    unlockDoorBtn?.addEventListener("click", () => {
      const allCodesCollected = Array.from({ length: 16 }, (_, i) => i + 1)
        .every(i => levelState.codes[i] !== null);
  
      if (!allCodesCollected) {
        if (finalMsgEl) finalMsgEl.textContent = "Pirmiausia surink visus 16 kambarių kodus.";
        hideWinnerPanel();
        wrongCodeActions?.classList.add("hidden");
        return;
      }
  
      const entered =
        `${(c1?.value || "").trim()}${(c2?.value || "").trim()}${(c3?.value || "").trim()}${(c4?.value || "").trim()}`;
  
      const correct = buildFinalCodeFrom16();
      if (!correct) {
        if (finalMsgEl) finalMsgEl.textContent = "Nepavyko sugeneruoti galutinio kodo (trūksta reikšmių).";
        hideWinnerPanel();
        wrongCodeActions?.classList.add("hidden");
        return;
      }
  
      if (entered === correct) {
        if (finalMsgEl) finalMsgEl.textContent = "Durys atrakintos! Sveikinimai!";
        wrongCodeActions?.classList.add("hidden");
        showWinnerPanel();
      } else {
        if (finalMsgEl) finalMsgEl.textContent = "Netinkamas kodas. Pasirink:";
        hideWinnerPanel();
        wrongCodeActions?.classList.remove("hidden");
      }
    });
  
    // Wrong code actions
    tryAgainBtn?.addEventListener("click", () => {
      wrongCodeActions?.classList.add("hidden");
      [c1, c2, c3, c4].forEach(inp => { if (inp) inp.value = ""; });
      c1?.focus();
      if (finalMsgEl) finalMsgEl.textContent = "Bandyk dar kartą:";
    });
  
    backToMapFromFinalBtn?.addEventListener("click", () => {
      wrongCodeActions?.classList.add("hidden");
      hideWinnerPanel();
      if (finalMsgEl) finalMsgEl.textContent = "";
      showScreen("map");
      refreshLocks();
      updateCodeHud();
    });
  
    // Winner: back to start
    backToStartFromFinalBtn?.addEventListener("click", () => {
      resetWholeGame();
      showScreen("start");
    });
  
    setupCodeInputs();
  
    showScreen("start");
    refreshLocks();
    updateCodeHud();
    hideWinnerPanel();
  });
  const rulesBtn = document.getElementById("rulesBtn");
  const rulesPopup = document.getElementById("rulesPopup");
  const closeRulesPopup = document.getElementById("closeRulesPopup");
  
  rulesBtn?.addEventListener("click", () => {
    rulesPopup?.classList.remove("hidden");
  });
  
  closeRulesPopup?.addEventListener("click", () => {
    rulesPopup?.classList.add("hidden");
  });
  

if (closeRulesPopup && rulesPopup) {
  closeRulesPopup.addEventListener("click", () => {
    rulesPopup.classList.add("hidden");
  });
}

  
  /* ===================== SCREEN HELPERS ===================== */
  function showScreen(which){
    Object.values(screens).forEach(el => el.classList.add("hidden"));
    if (which === "start") screens.start.classList.remove("hidden");
    if (which === "map")   screens.map.classList.remove("hidden");
    if (which === "game")  screens.game.classList.remove("hidden");
    if (which === "final") screens.final.classList.remove("hidden");
  }
  
  function openModePopup(){ if (modePopup) modePopup.classList.remove("hidden"); }
  function closeModePopup(){ if (modePopup) modePopup.classList.add("hidden"); }
  
  /* ===================== LOCKS ===================== */
  function refreshLocks(){
    for (let i=1; i<=16; i++){
      const el = document.getElementById(`level${i}`);
      if (!el) continue;
      if (i <= levelState.unlocked) el.classList.remove("locked");
      else el.classList.add("locked");
    }
  }
  
  /* ===================== HUD ===================== */
  function updateCodeHud(){
    if (!hud1 || !hud2 || !hud3 || !hud4) return;
  
    const finalCode = buildFinalCodeFrom16();
    if (!finalCode) {
      hud1.textContent = "–";
      hud2.textContent = "–";
      hud3.textContent = "–";
      hud4.textContent = "–";
      return;
    }
  
    hud1.textContent = finalCode[0];
    hud2.textContent = finalCode[1];
    hud3.textContent = finalCode[2];
    hud4.textContent = finalCode[3];
  }
  
  /* ===================== WINNER PANEL HELPERS ===================== */
  function showWinnerPanel(){
    if (winnerPanel) winnerPanel.classList.remove("hidden");
  }
  
  function hideWinnerPanel(){
    if (winnerPanel) winnerPanel.classList.add("hidden");
  }
  
  /* ===================== RESET VISAM ŽAIDIMUI ===================== */
  function resetWholeGame(){
    levelState.unlocked = 1;
    for (let i = 1; i <= 16; i++) levelState.codes[i] = null;
  
    selectedLevel = 1;
    selectedMode = null;
  
    if (finalMsgEl) finalMsgEl.textContent = "";
    hideWinnerPanel();
    [c1, c2, c3, c4].filter(Boolean).forEach(inp => (inp.value = ""));
  
    refreshLocks();
    updateCodeHud();
    resetGameUIState();
  
    if (boardRoot) boardRoot.innerHTML = "";
  }
  
  /* ===================== START LEVEL GAME ===================== */
  function startLevelGame(){
    if (selectedMode !== 9 && selectedMode !== 81) return;
  
    if (currentLevelEl) currentLevelEl.textContent = String(selectedLevel);
    showScreen("game");
  
    resetGameUIState();
  
    if (boardRoot) boardRoot.innerHTML = "";
    if (selectedMode === 9) renderSimpleBoard();
    else renderUltimateBoard();
  
    nextQuestion();
  
    if (newGameBtn) newGameBtn.onclick = () => startLevelGame();
  }
  
  function resetGameUIState(){
    if (messageEl) messageEl.textContent = "";
    if (newGameBtn) newGameBtn.classList.add("hidden");
    allowPlayerPlacement = false;
    answeringLocked = false;
  }
  
  /* ===================== QUESTION FLOW ===================== */
  function nextQuestion(){
    if (!questionEl || !answersEl) return;
  
    const q = questions[Math.floor(Math.random() * questions.length)];
    questionEl.textContent = q.q;
  
    answersEl.innerHTML = "";
    allowPlayerPlacement = false;
    answeringLocked = false;
  
    q.answers.forEach((txt, i) => { 
      const btn = document.createElement("button");
      btn.className = "btn";
      btn.type = "button";
      btn.textContent = txt;
  
      btn.addEventListener("click", () => {
        if (answeringLocked) return;
        answeringLocked = true;
  
        [...answersEl.querySelectorAll("button")].forEach(b => (b.disabled = true));
        handleAnswer(i === q.correct);
      });
  
      answersEl.appendChild(btn);
    });
  }
  
  
  function handleAnswer(isCorrect){
    if (!messageEl) return;
  
    if (isCorrect){
      messageEl.textContent = "Teisingai! Padėk X bet kurioje laisvoje vietoje.";
      allowPlayerPlacement = true;
    } else {
      messageEl.textContent = "Neteisingai! Kompiuteris deda O...";
      allowPlayerPlacement = false;
  
      setTimeout(() => {
        if (selectedMode === 9) computerMoveSimple();
        else computerMoveUltimate();
  
        if (!isGameOver()) nextQuestion();
      }, 450);
    }
  }
  
  /* ===================== GAME OVER CHECK ===================== */
  function isGameOver(){
    if (selectedMode === 9) return simpleState.winner !== null;
    return bigState !== null;
  }
  
  /* ============================================================
     MODE 9 (3×3 paprasta lenta)
     ============================================================ */
  function renderSimpleBoard(){
    simpleState = { winner: null };
    simpleCells = [];
  
    const board = document.createElement("div");
    board.className = "simple-board";
  
    for (let i=0; i<9; i++){
      const cell = document.createElement("div");
      cell.className = "cell simple-cell";
      cell.dataset.i = String(i);
      cell.addEventListener("click", () => onSimpleCellClick(cell));
      board.appendChild(cell);
      simpleCells.push(cell);
    }
  
    boardRoot.appendChild(board);
  }
  
  function onSimpleCellClick(cell){
    if (!allowPlayerPlacement) return;
    if (simpleState.winner) return;
    if (cell.textContent) return;
  
    place(cell, "X");
    allowPlayerPlacement = false;
  
    updateSimpleWinner();
    if (simpleState.winner){
      finishLevelIfWin();
      return;
    }
  
    nextQuestion();
  }
  
  function computerMoveSimple(){
    if (simpleState.winner) return;
  
    const free = simpleCells.filter(c => !c.textContent);
    if (!free.length) return;
  
    for (const c of free){
      if (wouldWinSimple(c, "O")) { place(c,"O"); updateSimpleWinner(); if(simpleState.winner) finishLevelIfWin(); return; }
    }
    for (const c of free){
      if (wouldWinSimple(c, "X")) { place(c,"O"); updateSimpleWinner(); if(simpleState.winner) finishLevelIfWin(); return; }
    }
  
    if (!simpleCells[4].textContent) {
      place(simpleCells[4],"O"); updateSimpleWinner(); if(simpleState.winner) finishLevelIfWin(); return;
    }
  
    const corners = [0,2,6,8].map(i=>simpleCells[i]).filter(c=>!c.textContent);
    if (corners.length){
      const pick = corners[Math.floor(Math.random()*corners.length)];
      place(pick,"O"); updateSimpleWinner(); if(simpleState.winner) finishLevelIfWin(); return;
    }
  
    const pick = free[Math.floor(Math.random()*free.length)];
    place(pick,"O"); updateSimpleWinner(); if(simpleState.winner) finishLevelIfWin();
  }
  
  function wouldWinSimple(cell, mark){
    const vals = simpleCells.map(c => c.textContent || "");
    vals[Number(cell.dataset.i)] = mark;
  
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    return lines.some(([a,b,c]) => vals[a]===mark && vals[b]===mark && vals[c]===mark);
  }
  
  function updateSimpleWinner(){
    const vals = simpleCells.map(c => c.textContent || "");
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
  
    for (const [a,b,c] of lines){
      if (vals[a] && vals[a]===vals[b] && vals[a]===vals[c]){
        simpleState.winner = vals[a];
        endGameMessage(simpleState.winner);
        return;
      }
    }
    if (vals.every(v => v)){
      simpleState.winner = "draw";
      endGameMessage("draw");
    }
  }
  
  /* ============================================================
     MODE 81 (Ultimate 9 mini lentų)
     ============================================================ */
  function renderUltimateBoard(){
    minis = [];
    bigState = null;
  
    const big = document.createElement("div");
    big.id = "bigBoard";
    big.className = "big-board";
  
    for (let m=0; m<9; m++){
      const miniEl = document.createElement("div");
      miniEl.className = "mini";
      miniEl.dataset.m = String(m);
  
      const overlay = document.createElement("div");
      overlay.className = "overlay";
      overlay.textContent = "";
      miniEl.appendChild(overlay);
  
      const cells = [];
      for (let c=0; c<9; c++){
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.m = String(m);
        cell.dataset.c = String(c);
        cell.addEventListener("click", () => onUltimateCellClick(cell));
        miniEl.appendChild(cell);
        cells.push(cell);
      }
  
      big.appendChild(miniEl);
      minis.push({ cells, state: null, el: miniEl, overlay });
    }
  
    boardRoot.appendChild(big);
  }
  
  function onUltimateCellClick(cell){
    if (!allowPlayerPlacement) return;
  
    const m = Number(cell.dataset.m);
    const mini = minis[m];
    if (!mini) return;
  
    if (mini.state) return;
    if (cell.textContent) return;
  
    place(cell, "X");
    allowPlayerPlacement = false;
  
    finalizeUltimateMove(m);
  
    if (bigState){
      finishLevelIfWin();
      return;
    }
    nextQuestion();
  }
  
  function finalizeUltimateMove(m){
    updateMiniState(m);
    updateBigState();
    if (bigState) endGameMessage(bigState);
  }
  
  function computerMoveUltimate(){
    if (bigState) return;
  
    const free = collectFreeCells();
    if (!free.length) return;
  
    for (const f of free){
      if (wouldWinMini(f, "O")) { place(f.cell,"O"); finalizeUltimateMove(f.m); return; }
    }
    for (const f of free){
      if (wouldWinMini(f, "X")) { place(f.cell,"O"); finalizeUltimateMove(f.m); return; }
    }
  
    const center = free.find(f => f.c === 4);
    if (center) { place(center.cell,"O"); finalizeUltimateMove(center.m); return; }
  
    const corners = free.filter(f => [0,2,6,8].includes(f.c));
    if (corners.length){
      const pick = corners[Math.floor(Math.random()*corners.length)];
      place(pick.cell,"O"); finalizeUltimateMove(pick.m); return;
    }
  
    const pick = free[Math.floor(Math.random()*free.length)];
    place(pick.cell,"O"); finalizeUltimateMove(pick.m);
  }
  
  function collectFreeCells(){
    const out = [];
    minis.forEach((mini, m) => {
      if (mini.state) return;
      mini.cells.forEach((cell, c) => {
        if (!cell.textContent) out.push({cell, m, c});
      });
    });
    return out;
  }
  
  function wouldWinMini(freePos, mark){
    const cells = minis[freePos.m].cells;
    const vals = cells.map(c => c.textContent || "");
    vals[freePos.c] = mark;
  
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
  
    return wins.some(([a,b,c]) => vals[a]===mark && vals[b]===mark && vals[c]===mark);
  }
  
  function updateMiniState(m){
    const mini = minis[m];
    if (!mini || mini.state) return;
  
    const vals = mini.cells.map(c => c.textContent || "");
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
  
    for (const [a,b,c] of wins){
      if (vals[a] && vals[a]===vals[b] && vals[a]===vals[c]){
        mini.state = vals[a];
        lockMini(mini, mini.state);
        return;
      }
    }
  
    if (vals.every(v => v)){
      mini.state = "draw";
      lockMini(mini, "draw");
    }
  }
  
  function lockMini(mini, state){
    mini.cells.forEach(cell => cell.classList.add("disabled"));
    mini.el.classList.remove("won-x","won-o","draw");
  
    if (state === "X"){
      mini.el.classList.add("won-x");
      mini.overlay.textContent = "X";
    } else if (state === "O"){
      mini.el.classList.add("won-o");
      mini.overlay.textContent = "O";
    } else {
      mini.el.classList.add("draw");
      mini.overlay.textContent = "Lyg.";
    }
  }
  
  function updateBigState(){
    const macro = minis.map(m => (m.state==="X" || m.state==="O") ? m.state : "");
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
  
    for (const [a,b,c] of wins){
      if (macro[a] && macro[a]===macro[b] && macro[a]===macro[c]){
        bigState = macro[a];
        return;
      }
    }
    if (minis.every(m => m.state)) bigState = "draw";
  }
  
  /* ===================== COMMON HELPERS ===================== */
  function place(cell, mark){
    cell.textContent = mark;
    cell.classList.add(mark.toLowerCase());
  }
  
  function endGameMessage(result){
    if (!messageEl) return;
  
    if (result === "X") messageEl.textContent = " Sveikiname. Jūs laimėjote! (X)";
    else if (result === "O") messageEl.textContent = "Laimėjo kompiuteris. (O)";
    else messageEl.textContent = "Lygiosios.";
  
    allowPlayerPlacement = false;
  
    if (newGameBtn) {
      if (result !== "X") newGameBtn.classList.remove("hidden");
      else newGameBtn.classList.add("hidden");
    }
  }
  
  /* ===================== LEVEL COMPLETE / CODE ===================== */
  function finishLevelIfWin(){
    const winX = (selectedMode === 9  && simpleState.winner === "X") ||
                 (selectedMode === 81 && bigState === "X");
  
    if (!winX) {
      if (newGameBtn) newGameBtn.classList.remove("hidden");
      return;
    }
  
    if (levelState.codes[selectedLevel] === null){
      levelState.codes[selectedLevel] = String(randInt(1, 9));
    }
  
    if (selectedLevel === levelState.unlocked && levelState.unlocked < 16){
      levelState.unlocked += 1;
    }
  
    if (codeValueEl) codeValueEl.textContent = levelState.codes[selectedLevel];
    if (codePopup) codePopup.classList.remove("hidden");
  
    updateCodeHud();
    refreshLocks();
  }
  
  function randInt(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  /* ===================== FINAL INPUT UX ===================== */
  function setupCodeInputs(){
    const inputs = [c1,c2,c3,c4].filter(Boolean);
    if (!inputs.length) return;
  
    inputs.forEach((inp, idx) => {
      inp.addEventListener("input", () => {
        inp.value = (inp.value || "").replace(/\D/g, "").slice(0, 1);
        if (inp.value && inputs[idx + 1]) inputs[idx + 1].focus();
      });
  
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !inp.value && inputs[idx - 1]) {
          inputs[idx - 1].focus();
        }
      });
    });
  }
  