// Materiaalitekniikka – kertausvisan kysymykset
// Muoto: Q(aihe, kysymys, [OIKEA vastaus, väärä, väärä, väärä], selitys)
// Oikea vastaus kirjoitetaan aina ensimmäiseksi – sovellus sekoittaa vaihtoehdot.

const AIHEET = [
  { id: "perusteet",  nimi: "Käyttöominaisuudet ja materiaalivalinta", lahde: "Opetuskerta 1: Materiaalitekniikan perusteet" },
  { id: "mekaaniset", nimi: "Mekaaniset ominaisuudet",                  lahde: "Opetuskerta 2: Mekaaniset ominaisuudet" },
  { id: "rakenne",    nimi: "Metallin sisäinen rakenne",                lahde: "Metallin sisäinen rakenne" },
  { id: "olotila",    nimi: "Terästen olotilapiirros",                  lahde: "Terästen olotilapiirros" },
  { id: "mikro",      nimi: "Terästen mikrorakenteet",                  lahde: "Terästen mikrorakenteet" },
  { id: "lampo",      nimi: "Terästen lämpökäsittelyt",                 lahde: "Terästen lämpökäsittelyt (kooste)" },
  { id: "valmistus",  nimi: "Terästen valmistus",                       lahde: "Terästen valmistus" },
  { id: "seos",       nimi: "Seosaineiden vaikutukset",                 lahde: "Seosaineiden vaikutukset teräksessä" },
  { id: "nimike",     nimi: "Terästen nimikejärjestelmät",              lahde: "Terästen nimikejärjestelmät SFS-EN 10027" },
  { id: "kaytto",     nimi: "Teräkset käyttötarkoituksen mukaan",       lahde: "Teräkset käyttötarkoituksen mukaan" },
  { id: "valurauta",  nimi: "Valuraudat",                               lahde: "Valuraudat" },
  { id: "terasvalu",  nimi: "Teräsvalut",                               lahde: "Teräsvalut" },
  { id: "alumiini",   nimi: "Alumiinit",                                lahde: "Alumiinit" },
  { id: "muut",       nimi: "Muut metalliseokset",                      lahde: "Muut metalliseokset – lukupaketti" }
];

const KYSYMYKSET = [];
function Q(aihe, kysymys, vaihtoehdot, selitys) {
  KYSYMYKSET.push({ aihe, kysymys, vaihtoehdot, selitys });
}

/* ============ 1. KÄYTTÖOMINAISUUDET JA MATERIAALIVALINTA ============ */
Q("perusteet", "Miksi koneen kaikkia osia ei kannata valmistaa samasta materiaalista?",
  ["Eri käyttökohteet vaativat erilaisia ominaisuuksia", "Standardit kieltävät saman materiaalin käytön samassa koneessa", "Samaa materiaalia olevia osia ei voi liittää toisiinsa", "Yhden materiaalin käyttö olisi aina kalliimpaa"],
  "Akseli, runko, kulutuslevy ja säiliö kuormittuvat eri tavoin, joten niiltä vaaditaan eri ominaisuuksia. Materiaalin ”hyvyys” riippuu käyttökohteesta.");
Q("perusteet", "Mikä seuraavista on materiaalin teknologinen ominaisuus?",
  ["Hitsattavuus", "Tiheys", "Korroosionkestävyys", "Lämmönjohtavuus"],
  "Teknologiset ominaisuudet kertovat valmistettavuudesta: hitsattavuus, koneistettavuus, muovattavuus, valettavuus ja lämpökäsiteltävyys. Tiheys ja lämmönjohtavuus ovat fysikaalisia, korroosionkestävyys kemiallinen.");
Q("perusteet", "Mikä seuraavista on materiaalin kemiallinen ominaisuus?",
  ["Hapettumisenkestävyys", "Lämpölaajeneminen", "Koneistettavuus", "Sähkönjohtavuus"],
  "Kemiallisia ominaisuuksia ovat korroosionkestävyys, kemiallinen kestävyys ja hapettumisenkestävyys.");
Q("perusteet", "Mikä materiaali sopii parhaiten kulutukselle altistuvaksi levyksi?",
  ["Hardox 400 (kulutusteräs)", "S355J2+N (rakenneteräs)", "EN 1.4307 / 304L (ruostumaton)", "C45 nuorruttamattomana"],
  "Kulutuslevyltä vaaditaan suurta kovuutta ja kulumiskestävyyttä. Hardox 400 on SSAB:n kulutusteräs.");
Q("perusteet", "Säiliö on kloridipitoisessa ympäristössä. Kumpi on perustellumpi valinta ja miksi?",
  ["316L (1.4404), koska sen pistekorroosionkestävyys on parempi kuin 304L:n", "304L (1.4307), koska se on lujempi", "S355J2+N, koska se on edullinen ja hitsattava", "42CrMo4, koska se on nuorrutettavissa"],
  "Haponkestävä 316L sisältää molybdeeniä, mikä parantaa pistekorroosionkestävyyttä klorideja sisältävissä ympäristöissä.");
Q("perusteet", "Pyörivään akseliin kohdistuu suuri vaihteleva kuormitus. Mikä terässuositus on tähän perustelluin?",
  ["42CrMo4 nuorrutettuna (+QT)", "S355J2+N", "Hardox 400", "304L"],
  "42CrMo4 +QT: suuri lujuus, hyvä karkenevuus ja hyvä lähtökohta väsymismitoitukselle. Sopii voimansiirtoakseleihin, suuriin momentteihin ja dynaamisiin kuormiin.");
Q("perusteet", "Mikä teräs sopii hyvin hitsattuun koneen runkoon?",
  ["S355J2+N", "42CrMo4 +QT", "C45", "100Cr6"],
  "S355J2+N on rakenneteräs, jolla on hyvä lujuus, saatavuus ja hitsattavuus. C45:n ja 42CrMo4:n hitsaus vaatii enemmän hallintaa.");
Q("perusteet", "Mikä on materiaalivalinnan prosessin ensimmäinen vaihe?",
  ["Käyttökohteen määrittely", "Kustannusten vertailu", "Materiaalivaihtoehtojen listaus", "Valmistettavuuden arviointi"],
  "Järjestys: 1 käyttökohde, 2 kuormitukset, 3 ympäristö, 4 vaadittavat ominaisuudet, 5 materiaalivaihtoehdot, 6 valmistettavuus ja kustannus, 7 lopullinen valinta.");
Q("perusteet", "Miten S355:n, C45:n ja 42CrMo4:n kimmomoduulit eroavat toisistaan?",
  ["Ne ovat käytännössä samat, noin 210 GPa", "42CrMo4:llä selvästi suurin, koska se on lujin", "S355:llä suurin, koska hiiltä on vähiten", "Ne riippuvat ensisijaisesti lämpökäsittelystä"],
  "Teräksillä E ≈ 210 GPa lujuudesta riippumatta. Lujempi teräs ei siis ole jäykempi.");
Q("perusteet", "Miksi väsymislujuus on tärkeä pyörivän akselin materiaalissa?",
  ["Akselin kuormitus vaihtelee jatkuvasti sen pyöriessä", "Akseli on aina kosketuksissa korroosioympäristöön", "Akseli kuumenee käytössä yli 500 °C:een", "Akseli hitsataan aina runkoon"],
  "Pyörivään akseliin kohdistuu taivutusta ja vääntöä, ja kuormitus vaihtelee – siksi väsymislujuus korostuu.");
Q("perusteet", "Mikä väite alumiinista teräkseen verrattuna pitää paikkansa?",
  ["Alumiinin jäykkyys on pienempi kuin teräksen", "Alumiinin tiheys on suurempi kuin teräksen", "Alumiinin korroosionkestävyys on heikompi kuin seostamattomalla teräksellä", "Alumiini on aina lujempaa kuin rakenneteräs"],
  "Alumiini: pieni tiheys, hyvä korroosionkestävyys ja työstettävyys, mutta pienempi jäykkyys (E ≈ 70 GPa vs. teräs 210 GPa).");
Q("perusteet", "Mikä kuvaa materiaalivalintaa parhaiten?",
  ["Kompromissi: suorituskyky, valmistettavuus, kustannus ja käyttöikä", "Valitaan aina lujin saatavilla oleva materiaali", "Valitaan aina halvin materiaali, joka täyttää standardin", "Valinta tehdään yhden mekaanisen ominaisuuden perusteella"],
  "Yksi ominaisuus ei yksin ratkaise valintaa. Huomioon otetaan myös valmistettavuus, saatavuus ja kustannukset.");
Q("perusteet", "Mikä on titaanin keskeinen etu ja keskeinen haitta?",
  ["Suuri lujuus suhteessa massaan – mutta kallis ja vaativa valmistaa", "Erinomainen jäykkyys – mutta huono korroosionkestävyys", "Helppo hitsata – mutta suuri tiheys", "Halpa – mutta pieni lujuus"],
  "Titaani: suuri ominaislujuus ja hyvä korroosionkestävyys, mutta kallis ja vaativa valmistaa.");

/* ============ 2. MEKAANISET OMINAISUUDET ============ */
Q("mekaaniset", "Mikä suure kuvaa materiaalin jäykkyyttä?",
  ["Kimmomoduuli E", "Myötölujuus Re", "Murtolujuus Rm", "Murtovenymä A"],
  "Jäykkyys kertoo, kuinka paljon kappale muotoutuu kuormituksesta. Materiaalin jäykkyyttä kuvaa kimmomoduuli E (σ = E·ε).");
Q("mekaaniset", "Mitä myötölujuus Re tarkoittaa?",
  ["Jännitystä, jolla plastinen eli pysyvä muodonmuutos alkaa", "Suurinta vetokokeessa saavutettua nimellisjännitystä", "Jännitystä, jolla kappale murtuu", "Kimmoisen venymän ja jännityksen suhdetta"],
  "Re = plastisen muodonmuutoksen alku. Rm = suurin vetokokeessa saavutettu nimellisjännitys.");
Q("mekaaniset", "Mitä murtolujuus Rm tarkoittaa?",
  ["Suurinta vetokokeessa saavutettua nimellisjännitystä", "Jännitystä, jolla pysyvä muodonmuutos alkaa", "Jännitystä, jolla jää 0,2 % pysyvä venymä", "Iskukokeessa mitattua energiaa"],
  "Rm on vetokokeen jännitys–venymäkäyrän huippu (nimellisjännityksenä).");
Q("mekaaniset", "Miten nimellisjännitys lasketaan vetokokeessa?",
  ["σ = F / A₀", "σ = F · A₀", "σ = ΔL / L₀", "σ = E / ε"],
  "Jännitys = voima jaettuna alkuperäisellä poikkipinta-alalla. Venymä ε = ΔL / L₀.");
Q("mekaaniset", "Teräksen (E ≈ 210 GPa) jännitys on elastisella alueella 210 MPa. Kuinka suuri on venymä?",
  ["0,1 %", "1 %", "0,01 %", "10 %"],
  "Hooken laki: ε = σ / E = 210 MPa / 210 000 MPa = 0,001 = 0,1 %.");
Q("mekaaniset", "Teräs- ja alumiinisauvaa kuormitetaan samalla jännityksellä elastisella alueella. Miten venymät eroavat?",
  ["Alumiinisauvan venymä on noin kolminkertainen", "Venymät ovat yhtä suuret", "Teräksen venymä on noin kolminkertainen", "Alumiinisauva myötää aina ennen terästä"],
  "E(teräs) ≈ 210 GPa ja E(Al) ≈ 70 GPa. Samalla jännityksellä ε on kääntäen verrannollinen E:hen, joten alumiini venyy noin 3-kertaisesti.");
Q("mekaaniset", "Mitä venymäraja Rp0,2 tarkoittaa?",
  ["Jännitystä, jolla materiaaliin jää 0,2 %:n pysyvä venymä kuorman poiston jälkeen", "Jännitystä, jolla kokonaisvenymä on 0,2 %", "Murtolujuuden ja myötölujuuden suhdetta 0,2", "0,2 sekunnin iskukuormitusta vastaavaa lujuutta"],
  "Rp0,2 käytetään materiaaleilla, joilla ei ole selvästi havaittavaa myötörajaa.");
Q("mekaaniset", "Kahdella teräksellä on eri lujuus mutta sama kimmomoduuli. Kumpi taipuu enemmän samalla elastisella kuormalla?",
  ["Ne taipuvat yhtä paljon", "Lujempi taipuu vähemmän", "Lujempi taipuu enemmän", "Heikompi murtuu ennen taipumista"],
  "Lujuus ≠ jäykkyys. Elastinen taipuma riippuu kimmomoduulista ja geometriasta, ei lujuudesta.");
Q("mekaaniset", "Mikä on sitkeän murtumisen tunnusmerkki?",
  ["Murtumaa edeltää paljon plastista muodonmuutosta – se antaa varoitusta", "Murtuma tapahtuu nopeasti lähes ilman muodonmuutosta", "Murtuma syntyy vain matalissa lämpötiloissa", "Murtumapinta on aina kiiltävä ja kiteinen"],
  "Sitkeä materiaali sitoo energiaa plastisesti ennen murtumaa. Hauras murtuma tapahtuu vähäisellä plastisella muodonmuutoksella ja nopeasti.");
Q("mekaaniset", "Mikä on Vickers-kovuusmittauksen painin, ja mitä mitataan?",
  ["Timanttipyramidi; mitataan painauman lävistäjät", "Kovametallipallo; mitataan painauman syvyys", "Timanttikartio; mitataan painauman halkaisija", "Teräspallo; mitataan kimmoava korkeus"],
  "Brinell: kovametallipallo, painauman koko. Vickers: timanttipyramidi, lävistäjät. Rockwell: painauman syvyys määrätyllä kuormitusmenettelyllä.");
Q("mekaaniset", "Mitä Rockwell-kovuusmittauksessa mitataan?",
  ["Painauman syvyyttä määrätyllä kuormitusmenettelyllä", "Painauman lävistäjiä", "Painauman halkaisijaa", "Naarmun leveyttä"],
  "Rockwell-arvo ilmoitetaan esim. 60 HRC (C-asteikko).");
Q("mekaaniset", "Miksi kovuusarvon yhteydessä pitää aina ilmoittaa menetelmä ja asteikko (esim. 220 HV tai 200 HBW)?",
  ["Eri menetelmien lukuarvot eivät ole suoraan vertailukelpoisia", "Standardi vaatii sen vain kaupallisissa todistuksissa", "Menetelmä kertoo kappaleen lämpökäsittelyn", "Ilman asteikkoa luku tulkitaan aina Brinelliksi"],
  "Esimerkiksi 200 HBW, 220 HV ja 60 HRC ovat eri asteikoilla – lukuja ei voi verrata suoraan.");
Q("mekaaniset", "Mikä ominaisuus korostuu iskuille altistuvan rakenteen materiaalissa?",
  ["Sitkeys (riittävän lujuuden ohella)", "Mahdollisimman suuri kovuus", "Mahdollisimman suuri kimmomoduuli", "Pieni tiheys"],
  "Isku- ja dynaamisessa kuormituksessa sitkeys on tärkeä turvallisuustekijä. Hyvin kova materiaali ei automaattisesti ole sitkeä.");
Q("mekaaniset", "Mitä tapahtuu, kun kuormitus poistetaan elastisella alueella?",
  ["Kappale palautuu alkuperäiseen muotoonsa", "Kappaleeseen jää pysyvä venymä", "Kappale kuroutuu", "Kappaleen kovuus kasvaa"],
  "Elastisella alueella muodonmuutos on palautuva. Myötämisen jälkeen syntyy pysyvää eli plastista muodonmuutosta.");
Q("mekaaniset", "Halkaisijaltaan 10 mm:n sauvaan (A₀ ≈ 78,5 mm²) kohdistuu 31,4 kN vetovoima. Mikä on nimellisjännitys?",
  ["Noin 400 MPa", "Noin 40 MPa", "Noin 4 000 MPa", "Noin 250 MPa"],
  "σ = F / A₀ = 31 400 N / 78,5 mm² ≈ 400 N/mm² = 400 MPa.");
Q("mekaaniset", "Mitä kovuus kuvaa?",
  ["Pinnan vastustuskykyä paikallista painaumaa ja naarmuuntumista vastaan", "Materiaalin kykyä sitoa energiaa ennen murtumaa", "Kappaleen elastista taipumaa kuormituksessa", "Suurinta jännitystä ennen murtumista"],
  "Kovuutta käytetään paljon laadunvalvonnassa ja lämpökäsittelyn tarkastuksessa. Suuri kovuus voi parantaa kulumiskestävyyttä.");

/* ============ 3. METALLIN SISÄINEN RAKENNE ============ */
Q("rakenne", "Millä suurennoksella makrorakennetta tarkastellaan?",
  ["Paljain silmin tai enintään noin 10-kertaisella suurennoksella", "Satakertaisella mikroskooppisuurennoksella", "Elektronimikroskoopilla yli 10 000-kertaisella suurennoksella", "Vain röntgendiffraktiolla"],
  "Makrorakenteesta nähdään esim. valu- tai muokkausrakenne, hitsin vyöhykkeet, pintakarkaisukerrokset, huokoset ja halkeamat. Mikrorakennetta tutkitaan mikroskoopilla monisatakertaisella suurennoksella.");
Q("rakenne", "Mitkä ovat kolme tavallisinta metallien hilatyyppiä?",
  ["Tilakeskeinen kuutiollinen, pintakeskeinen kuutiollinen ja heksagonaalinen tiivispakkaus", "Yksinkertainen kuutio, tetragonaalinen ja rombinen", "Pintakeskeinen kuutiollinen, monokliininen ja trikliininen", "Tilakeskeinen kuutiollinen, tetragonaalinen ja amorfinen"],
  "Hilatyyppejä on 14, tavallisimmat ovat tkk (BCC), pkk (FCC) ja tph (HCP).");
Q("rakenne", "Mikä hilatyyppi on alumiinilla, kuparilla, nikkelillä ja austeniitilla?",
  ["Pintakeskeinen kuutiollinen (pkk, FCC)", "Tilakeskeinen kuutiollinen (tkk, BCC)", "Heksagonaalinen tiivispakkaus (tph, HCP)", "Tetragonaalinen"],
  "Pkk-metallit ovat yleensä hyvin muovattavia.");
Q("rakenne", "Mikä hilatyyppi on ferriitillä, kromilla ja volframilla, ja mikä sen ominaispiirre on?",
  ["Tilakeskeinen kuutiollinen; muovattavuus voi heikentyä matalissa lämpötiloissa", "Pintakeskeinen kuutiollinen; hyvä muovattavuus kaikissa lämpötiloissa", "Heksagonaalinen; muovattavuus rajallinen huoneenlämmössä", "Tetragonaalinen; erittäin kova ja hauras"],
  "Tkk-rakenteisilla metalleilla (esim. ferriittinen teräs) on taipumus kylmähaurauteen.");
Q("rakenne", "Mikä hilatyyppi on magnesiumilla, sinkillä ja titaanilla huoneenlämmössä?",
  ["Heksagonaalinen tiivispakkaus – muovattavuus usein rajallisempi", "Pintakeskeinen kuutiollinen – erinomainen muovattavuus", "Tilakeskeinen kuutiollinen – kylmähauras", "Amorfinen – ei kidehilaa"],
  "Tph-metalleissa on vähän liukujärjestelmiä, joten ne muovautuvat huoneenlämmössä huonommin.");
Q("rakenne", "Miksi raudan allotropia on teknisesti tärkeä?",
  ["Se on teräksen karkaisun edellytys", "Se tekee raudasta ruostumattoman", "Se nostaa raudan sulamispistettä", "Se estää raudan magneettisuuden"],
  "Raudan kiderakenne muuttuu lämpötilan mukana. Nopeasti jäähdytettäessä faasimuutos estyy ja teräs karkenee.");
Q("rakenne", "Mihin hilavikojen ryhmään dislokaatiot kuuluvat?",
  ["Yksiulotteisiin (viivamaisiin)", "Pistemäisiin", "Kaksiulotteisiin", "Kolmiulotteisiin"],
  "Pistemäiset: vakanssit, välisija- ja korvausatomit. Yksiulotteiset: dislokaatiot. Kaksiulotteiset: raerajat. Kolmiulotteiset: esim. huokoset.");
Q("rakenne", "Mikä on yleisin kaksiulotteinen hilavika?",
  ["Raeraja", "Vakanssi", "Dislokaatio", "Korvausatomi"],
  "Raeraja on muutaman atomietäisyyden paksuinen epäsäännöllisyysalue kiteiden välissä.");
Q("rakenne", "Miksi hienorakeinen teräs on lujempaa kuin karkearakeinen?",
  ["Raerajoja on enemmän, ja ne estävät plastiseen muodonmuutokseen johtavaa liukumista", "Hienorakeisessa teräksessä on enemmän hiiltä", "Hienot rakeet ovat aina martensiittia", "Raerajoilla ei ole vakansseja"],
  "Raeraja on este dislokaatioiden liukumiselle. Mitä hienorakeisempaa teräs on, sitä enemmän raerajoja ja sitä lujempaa.");
Q("rakenne", "Mikä riski liittyy seos- ja epäpuhtausatomien kertymiseen raerajoille?",
  ["Raerajoille kertyvät epäpuhtaudet voivat aiheuttaa haurautta", "Ne poistavat raerajat kokonaan", "Ne tekevät teräksestä aina sitkeämpää", "Ne nostavat kimmomoduulia merkittävästi"],
  "Raerajat ovat ”väljempiä”, joten vieraita atomeja kertyy niille – ja se voi haurastuttaa.");
Q("rakenne", "Mitä diffuusio tarkoittaa metalleissa?",
  ["Atomien siirtymistä hilapaikalta toiselle, jolloin konsentraatioerot tasoittuvat", "Sulan metallin virtaamista muotissa", "Elektronien liikettä sähkövirrassa", "Kiteiden mekaanista murskaantumista"],
  "Diffuusiota tapahtuu mm. faasimuutoksissa, erkautumisessa, lämpökäsittelyissä, jähmettymisessä ja virumisessa.");
Q("rakenne", "Mitä transitiolämpötila kuvaa?",
  ["Lämpötilaa, jossa murtumatyyppi muuttuu sitkeästä hauraaksi", "Lämpötilaa, jossa teräs sulaa", "Lämpötilaa, jossa martensiitin muodostuminen alkaa", "Lämpötilaa, jossa viruminen alkaa"],
  "Matalissa lämpötiloissa alkaa syntyä kylmähaurautta. Iskusitkeys kuvaa kestävyyttä iskumaista kuormitusta vastaan.");
Q("rakenne", "Mitä viruminen on?",
  ["Pysyvää venymistä, joka syntyy pitkään korkeassa lämpötilassa kuormitettuna", "Väsymismurtuman etenemistä vaihtelevassa kuormituksessa", "Pinnan kulumista hankauksessa", "Kylmähaurautta matalassa lämpötilassa"],
  "Lämpö heikentää lujuusominaisuuksia, ja pitkäaikaisessa korkean lämpötilan kuormituksessa syntyy virumista.");
Q("rakenne", "Miten väsymislujuus suhteutuu myötölujuuteen?",
  ["Väsymislujuus on pienempi kuin myötölujuus", "Väsymislujuus on aina suurempi kuin murtolujuus", "Ne ovat aina yhtä suuret", "Väsymislujuus on suurempi kuin myötölujuus"],
  "Vaihtelevassa kuormituksessa mitoitetaan väsymislujuuden mukaan, joka on myötölujuutta pienempi.");
Q("rakenne", "Miten lämpötilan nousu vaikuttaa metallin lujuusominaisuuksiin?",
  ["Myötö- ja murtolujuus heikkenevät, murtovenymä kasvaa", "Myötö- ja murtolujuus kasvavat, murtovenymä pienenee", "Lujuus ei muutu ennen sulamispistettä", "Vain kimmomoduuli muuttuu"],
  "Lujuus heikkenee lämpötilan noustessa ja häviää kokonaan sulamislämpötilassa.");
Q("rakenne", "Miksi valukappaleeseen voi jäädä kutistumishuokosia?",
  ["Metallin tilavuus pienenee jäähtyessä", "Metallin tilavuus kasvaa jäähtyessä", "Hiili palaa pois jähmettymisessä", "Dislokaatiot kasautuvat pintaan"],
  "Kutistumishuokoset ja kolot ovat kolmiulotteisia vikoja.");
Q("rakenne", "Mitä pistemäisiin hilavikoihin kuuluu?",
  ["Vakanssit, välisija-atomit ja korvausatomit", "Dislokaatiot ja raerajat", "Huokoset ja mikrohalkeamat", "Sulkeumat ja suotaumat"],
  "Esimerkiksi hiiliatomi rautahilan välissä on välisija-atomi.");

/* ============ 4. TERÄSTEN OLOTILAPIIRROS ============ */
Q("olotila", "Mikä hiilipitoisuuden raja erottaa teräkset valuraudoista Fe–C-piirroksessa?",
  ["Noin 2,1 % C", "Noin 0,8 % C", "Noin 4,3 % C", "Noin 6,7 % C"],
  "Teräkset: C alle 2,1 %. Valuraudat: C yli 2,1 % (käytännössä yli n. 2 %).");
Q("olotila", "Mitä Fe–C-tasapainopiirroksen akseleilla esitetään?",
  ["Vaaka-akselilla hiilipitoisuus, pystyakselilla lämpötila", "Vaaka-akselilla aika, pystyakselilla lämpötila", "Vaaka-akselilla lämpötila, pystyakselilla kovuus", "Vaaka-akselilla venymä, pystyakselilla jännitys"],
  "Piirroksesta luetaan, mitä faaseja teräksessä on tietyssä lämpötilassa ja hiilipitoisuudessa tasapainotilassa.");
Q("olotila", "Mitä Fe–C-faasidiagrammi EI kerro suoraan?",
  ["Mitä nopeassa jäähdytyksessä tapahtuu", "Tasapainotilan faaseja eri lämpötiloissa", "Teräsalueen ja valurauta-alueen rajaa", "Austeniittialueen rajoja"],
  "Faasidiagrammi kuvaa tasapainoa. Nopeaan jäähdytykseen käytetään TTT- ja CCT-diagrammeja.");
Q("olotila", "Millainen on alieutektoidisen teräksen (esim. S355, C45) tasapainorakenne huoneenlämmössä?",
  ["Ferriitti + perliitti", "Perliitti + sementiitti", "Pelkkä perliitti", "Austeniitti + ferriitti"],
  "Ennen eutektoidista muutosta muodostuu ferriittiä, loput muuttuvat perliitiksi. Mitä enemmän hiiltä, sitä enemmän perliittiä.");
Q("olotila", "Millainen on ylieutektoidisen teräksen tasapainorakenne huoneenlämmössä?",
  ["Perliitti + ylimääräinen sementiitti", "Ferriitti + perliitti", "Pelkkä ferriitti", "Martensiitti + jäännösausteniitti"],
  "Ylieutektoidisessa teräksessä muodostuu ensin sementiittiä, ja lopullinen rakenne sisältää perliittiä ja sementiittiä.");
Q("olotila", "Millainen on eutektoidisen teräksen rakenne tasapainotilassa?",
  ["Käytännössä kokonaan perliittinen", "Kokonaan ferriittinen", "Kokonaan martensiittinen", "Ferriitti + sementiitti erillisinä rakeina"],
  "Eutektoidisessa koostumuksessa austeniitti muuttuu jäähtyessä kokonaan perliitiksi.");
Q("olotila", "Mitä A₁-lämpötila tarkoittaa?",
  ["Eutektoidista lämpötilaa, jossa austeniitti muuttuu jäähtyessä perliitiksi", "Alieutektoidisen teräksen austeniittialueen ylärajaa", "Austeniitin ja sementiitin välistä rajaa", "Martensiitin muodostumisen alkua"],
  "A₃ = ferriitin ja austeniitin raja (alieutektoidisen teräksen austeniittialueen yläraja). A_cm = austeniitin ja sementiitin raja.");
Q("olotila", "Mitä A₃-viiva kuvaa?",
  ["Ferriitin ja austeniitin välistä rajaa – alieutektoidisen teräksen austeniittialueen ylärajaa", "Austeniitin ja sementiitin rajaa ylieutektoidisella teräksellä", "Eutektoidista lämpötilaa", "Sulamisen alkamista"],
  "A₃ riippuu hiilipitoisuudesta. Karkaisu ja normalisointi tehdään A₃:n yläpuolella.");
Q("olotila", "Mitä A_cm-viiva kuvaa?",
  ["Austeniitin ja sementiitin rajaa ylieutektoidisella teräksellä", "Ferriitin ja austeniitin rajaa", "Eutektisen jähmettymisen lämpötilaa", "Päästöhaurauden aluetta"],
  "A_cm on ylieutektoidisen teräksen austeniittialueen raja.");
Q("olotila", "Eutektoidisen pisteen hiilipitoisuus on kurssin diagrammissa 0,68 %, mutta monissa oppikirjoissa noin 0,76–0,77 %. Mistä ero johtuu?",
  ["Käytetystä diagrammista ja sen termodynaamisesta mallista", "Toinen arvo koskee valurautoja", "Toinen arvo koskee ruostumattomia teräksiä", "Mittausvirheestä, jota ei ole korjattu"],
  "Ero johtuu diagrammista ja sen termodynaamisesta mallista. Tarkista aina, mitä diagrammia käytät.");
Q("olotila", "Mitä tapahtuu Fe–C-piirroksen eutektisessa pisteessä (noin 4,3 % C)?",
  ["Neste jähmettyy kerralla kahdeksi kiinteäksi faasiksi", "Austeniitti muuttuu perliitiksi", "Ferriitti muuttuu austeniitiksi", "Martensiitti hajoaa"],
  "Eutektinen = neste → kaksi kiinteää faasia. Eutektoidinen = kiinteä austeniitti → ferriitti + sementiitti (perliitti).");
Q("olotila", "C45:n ja 42CrMo4:n hiilipitoisuus on suunnilleen sama. Miksi 42CrMo4 voidaan karkaista tehokkaammin suuremmissakin kappaleissa?",
  ["Kromi ja molybdeeni parantavat karkenevuutta", "42CrMo4:n kimmomoduuli on suurempi", "42CrMo4 on ylieutektoidinen", "C45 ei sisällä lainkaan hiiltä"],
  "Pelkkä hiilipitoisuus ei määritä teräksen ominaisuuksia – myös seosaineet, lämpökäsittely ja kappaleen koko vaikuttavat.");
Q("olotila", "Miten hiilipitoisuuden kasvu vaikuttaa teräksen hitsaukseen?",
  ["Taipumus kovaan martensiittiin HAZ:ssa kasvaa → kylmähalkeilun riski ja esilämmityksen tarve", "Hitsattavuus paranee, koska sula juoksee paremmin", "Hiilellä ei ole vaikutusta hitsattavuuteen", "Hitsi pehmenee aina perusainetta pehmeämmäksi"],
  "Seurauksena voi olla kova ja hauras muutosvyöhyke, vedyn aiheuttama kylmähalkeilu sekä esilämmityksen ja jälkilämpökäsittelyn tarve.");
Q("olotila", "Miksi hitsattavuuden arvioinnissa käytetään hiiliekvivalenttia (CEV) eikä pelkkää hiilipitoisuutta?",
  ["CEV huomioi myös seosaineiden vaikutuksen", "CEV kertoo teräksen myötölujuuden", "CEV on teräksen kauppanimi", "CEV korvaa hitsausohjeen (WPS)"],
  "Seosaineet vaikuttavat karkenevuuteen ja sitä kautta HAZ:n kovuuteen.");
Q("olotila", "Mikä on Fe–C-piirroksen suurin hiilipitoisuus, ja mitä siinä on?",
  ["Noin 6,7 % C – sementiitti (Fe₃C)", "Noin 2,1 % C – austeniitti", "Noin 4,3 % C – grafiitti", "Noin 0,02 % C – ferriitti"],
  "Sementiitin hiilipitoisuus on 6,67 %. Se on hauras karbidi.");
Q("olotila", "Sähkömoottorin akseliin kohdistuu vääntöä, taivutusta, vaihtelevaa kuormaa ja laakeripintojen kulumista. Miksi S355 on näistä vaihtoehdoista heikoin valinta raskaaseen kuormaan?",
  ["Sen karkenevuus on heikko, joten lujuutta ja kulumiskestävyyttä ei voi juuri nostaa lämpökäsittelyllä", "Se ei ole hitsattava", "Se on kallein vaihtoehdoista", "Sen kimmomoduuli on vain 70 GPa"],
  "S355 sopii maltillisesti kuormitettuun akseliin. C45 voidaan nuorruttaa ja 42CrMo4 +QT sopii raskaisiin kuormiin.");

/* ============ 5. TERÄSTEN MIKRORAKENTEET ============ */
Q("mikro", "Mikä kuvaa ferriittiä (α)?",
  ["Tkk-rakenteinen, pehmeä ja sitkeä; liuottaa hiiltä vain noin 0,02 %", "Pkk-rakenteinen; liuottaa hiiltä jopa 2,1 %", "Raudan karbidi, jossa on 6,67 % hiiltä", "Ylikyllästetty tetragonaalinen rakenne"],
  "Ferriitti on huoneenlämmössä ferromagneettinen, hyvin muovattava ja suhteellisen matalalujuinen.");
Q("mikro", "Mikä kuvaa austeniittia (γ)?",
  ["Pkk-rakenteinen; liuottaa hiiltä enimmillään noin 2,1 % lämpötilassa 1147 °C", "Tkk-rakenteinen; liuottaa hiiltä enintään 0,02 %", "Ferriitin ja sementiitin lamellirakenne", "Erittäin kova ja hauras karbidi"],
  "Austeniitti on lämpökäsittelyjen lähtörakenne – se voi jäähtyessään muuttua useiksi eri mikrorakenteiksi.");
Q("mikro", "Mikä kuvaa sementiittiä?",
  ["Raudan karbidi Fe₃C, 6,67 % C – erittäin kova ja hauras", "Ferriitin ja sementiitin lamellimainen seos", "Pehmeä ja sitkeä raudan faasi", "Huoneenlämpöön jäänyt austeniitti"],
  "Suuret tai yhtenäiset sementiittialueet voivat heikentää sitkeyttä.");
Q("mikro", "Mikä seuraavista väitteistä perliitistä pitää paikkansa?",
  ["Se on ferriitin ja sementiitin lamellimainen mikrorakenne – ei oma faasi", "Se on oma faasinsa, jolla on pkk-hila", "Se syntyy vain erittäin nopeassa jäähdytyksessä", "Se on pehmeämpää kuin ferriitti"],
  "Perliitti syntyy eutektoidisessa muutoksessa. Hienojakoinen perliitti on lujempaa kuin karkea.");
Q("mikro", "Miten martensiitti syntyy?",
  ["Austeniitista riittävän nopeassa jäähdytyksessä ilman diffuusiota", "Ferriitistä hitaassa jäähdytyksessä", "Perliitistä päästettäessä", "Sementiitistä hehkutettaessa"],
  "Hiili jää ylikyllästyneeseen kiinteään liuokseen, ja hila muuttuu tetragonaaliseksi. Martensiitti on kova ja luja mutta karkaisutilassa usein hauras.");
Q("mikro", "Millä parannetaan martensiitin sitkeyttä?",
  ["Päästöllä", "Nopeammalla sammutuksella", "Hiilipitoisuuden nostamisella", "Pakkaskäsittelyllä"],
  "Päästö (kuumennus A₁:n alapuolelle) lisää sitkeyttä ja vähentää jännityksiä.");
Q("mikro", "Missä lämpötila-alueessa bainiitti muodostuu austeniitista?",
  ["Perliitin muodostumisalueen alapuolella mutta martensiitin muodostumisalueen yläpuolella", "Austeniittialueen yläpuolella", "Martensiitin muodostumisalueen alapuolella", "Vain sulassa tilassa"],
  "Bainiitti on ferriitin ja sementiitin ei-lamellaarinen seos – luja ja kohtuullisen sitkeä. Se muodostuu helposti myös seosterästen hitsauksessa.");
Q("mikro", "Miten alabainiitti eroaa yläbainiitista?",
  ["Alabainiitti muodostuu matalammassa lämpötilassa, karbidit ovat ferriittisäleiden sisällä ja se on yleensä kovempaa ja lujempaa", "Alabainiitti muodostuu korkeammassa lämpötilassa ja on pehmeämpää", "Alabainiitissa ei ole lainkaan karbideja", "Alabainiitti on lamellimaista kuten perliitti"],
  "Yläbainiitissa karbideja on tyypillisesti ferriittisäleiden välissä.");
Q("mikro", "Mikä haitta jäännösausteniitista voi seurata?",
  ["Se voi myöhemmin muuttua martensiitiksi ja aiheuttaa mittamuutoksia", "Se tekee teräksestä magneettisen", "Se estää kaiken päästön vaikutuksen", "Se nostaa sulamispistettä"],
  "Jäännösausteniittia esiintyy erityisesti runsashiilisissä ja seostetuissa teräksissä. Sitä voidaan vähentää päästöillä (ja pakkaskarkaisulla).");
Q("mikro", "Mikä mikrorakenne on austeniitin hajaantumistuotteista kovin ja samalla haurain?",
  ["Martensiitti", "Perliitti", "Alabainiitti", "Ferriitti"],
  "Martensiitti on kovin ja haurain austeniitin hajaantumistuote.");
Q("mikro", "Mikä rakenne on lämpökäsittelyjen lähtörakenne, josta muut rakenteet muodostuvat jäähtyessä?",
  ["Austeniitti", "Ferriitti", "Sementiitti", "Perliitti"],
  "Karkaisua, nuorrutusta ja normalisointia edeltää aina austenitointi.");

/* ============ 6. TERÄSTEN LÄMPÖKÄSITTELYT ============ */
Q("lampo", "Mitä austenitointi (karkaisuhehkutus) tarkoittaa?",
  ["Kuumennusta austeniittialueelle, jotta hiili liukenee", "Nopeaa jäähdytystä veteen tai öljyyn", "Kuumennusta A₁:n alapuolelle sitkeyden lisäämiseksi", "Jäähdytystä alle Mf-lämpötilan"],
  "Austenitoinnissa karbidit liukenevat ja hiili siirtyy diffuusiolla austeniitin pkk-hilaan.");
Q("lampo", "Mikä on alieutektoidisen teräksen tavallinen karkaisulämpötila?",
  ["A₃ + 30–50 °C (C45: noin 820–860 °C)", "A₁ − 20 °C", "180–200 °C", "Noin 1200 °C"],
  "Ylieutektoidiset karkaistaan hieman A₁:n yläpuolelta.");
Q("lampo", "Mihin lämpötilaan karkaistu kappale tavallisesti päästetään, kun halutaan säilyttää suuri kovuus?",
  ["180–200 °C", "450–680 °C", "550–650 °C", "Yli 900 °C"],
  "Karkaisun päästö 180–200 °C noin 1 h: jännitykset laskevat ja kovuus säilyy. 450–680 °C on nuorrutuksen päästö.");
Q("lampo", "Mitä nuorrutus on?",
  ["Karkaisu ja sen jälkeinen päästö noin 450–680 °C:ssa", "Karkaisu ja päästö 180–200 °C:ssa", "Hehkutus hieman A₁:n alapuolella yli 10 h", "Jäähdytys alle Mf-lämpötilan"],
  "Nuorrutuksella saadaan lujuuden ja sitkeyden yhdistelmä: korkea myötölujuus (Re/Rm > 0,8), hyvä väsymislujuus ja alhainen transitiolämpötila.");
Q("lampo", "Miksi karkaistua terästä ei päästetä noin 250–370 °C:ssa?",
  ["Alue aiheuttaa päästöhaurautta", "Martensiitti ei muodostu tällä alueella", "Teräs austenitoituu uudelleen", "Kovuus nousisi liian suureksi"],
  "Päästöhauraus = haurastuminen tietyllä päästölämpötila-alueella.");
Q("lampo", "Miten ylempää päästöhaurautta (noin 450–600 °C) torjutaan nuorrutuksessa?",
  ["Jäähdyttämällä nopeasti päästölämpötilasta ja seostamalla noin 0,25 % molybdeeniä", "Päästämällä mahdollisimman hitaasti jäähtyen uunin mukana", "Nostamalla hiilipitoisuutta", "Jättämällä päästö kokonaan pois"],
  "Mo vähentää päästöhauraustaipumusta.");
Q("lampo", "Mitä kriittinen jäähtymisnopeus tarkoittaa?",
  ["Hitainta jäähtymisnopeutta, jolla austeniitti muuttuu kokonaan martensiitiksi", "Nopeinta jäähtymisnopeutta, jolla teräs ei vielä säröile", "Jäähtymisnopeutta, jolla perliitti muodostuu", "Uunin suurinta sallittua jäähtymisnopeutta"],
  "Mitä paremmin teräs karkenee, sitä hitaampi sammutus riittää.");
Q("lampo", "Mitä karkenevuus tarkoittaa?",
  ["Kuinka syvälle ja helposti teräs karkenee", "Kuinka kovaksi pinta voidaan saada", "Kuinka nopeasti teräs jäähtyy ilmassa", "Kuinka paljon teräs kutistuu karkaisussa"],
  "Karkenevuutta mitataan Jominy-kokeella. Mn, Cr, Ni, Mo ja B parantavat karkenevuutta.");
Q("lampo", "Miten Jominy-koe tehdään?",
  ["Austenitoitu Ø 25 × 100 mm sauva sammutetaan vesisuihkulla vain otsapinnasta ja kovuus mitataan etäisyyden funktiona", "Sauva upotetaan kokonaan öljyyn ja mitataan keskikovuus", "Sauvaa isketään heilurivasaralla eri lämpötiloissa", "Sauvaa vedetään kunnes se murtuu ja mitataan kuroutuma"],
  "Tulos on Jominy-käyrä. Mitä hitaammin kovuus laskee etäisyyden kasvaessa, sitä parempi karkenevuus (SFS-EN ISO 642).");
Q("lampo", "Mikä sammutusaine jäähdyttää nopeimmin, ja mikä on sen haitta?",
  ["Vesi (suolavesi) – suurin säröriski", "Öljy – suurin säröriski", "Ilma – suurin vetely", "Suolakylpy – epätasainen jäähtyminen"],
  "Järjestys nopeimmasta: vesi > öljy > suolakylpy (~200 °C) > ilma/typpi. Öljy on yleisin, erityisesti seostetuille teräksille.");
Q("lampo", "Mitä sammutusaineen H-arvo (Grossmannin luku) kertoo?",
  ["Sammutusaineen jäähdytystehoa – suurempi H-arvo tarkoittaa tehokkaampaa sammutusta", "Teräksen kovuutta karkaisun jälkeen", "Uunin lämpötilan tasaisuutta", "Teräksen hiilipitoisuutta"],
  "Sekoitus voi helposti kaksinkertaistaa tehon. Esim. sekoittamaton öljy n. 0,25–0,30, vesi n. 0,9–1,0.");
Q("lampo", "Täysin martensiittisen teräksen kovuuden voi arvioida kaavalla H = (20 + 60·√C%) HRC. Mikä on kovuus, kun C = 0,25 %?",
  ["Noin 50 HRC", "Noin 35 HRC", "Noin 60 HRC", "Noin 65 HRC"],
  "√0,25 = 0,5 → 20 + 60 · 0,5 = 50 HRC. Kaava pätee 0,6 % hiileen asti.");
Q("lampo", "Mikä selittää, ettei 1,0 % C:n hiiliteräs karkene täysin martensiittiseksi nopeassakaan sammutuksessa?",
  ["Mf-lämpötila laskee huoneenlämmön alapuolelle, joten osa austeniitista jää muuttumatta", "Sementiitti estää jäähtymisen", "Teräs ei austenitoidu lainkaan", "Hiili palaa pois sammutuksessa"],
  "Yli n. 0,7 % C:llä karkaistuun rakenteeseen jää jäännösausteniittia. Korjaus: pakkaskarkaisu alle Mf:n (−80 … −196 °C).");
Q("lampo", "Miten seosaineet vaikuttavat Ms- ja Mf-lämpötiloihin?",
  ["Kaikki seosaineet laskevat niitä", "Kaikki seosaineet nostavat niitä", "Vain kromi vaikuttaa niihin", "Seosaineilla ei ole vaikutusta"],
  "Ms ja Mf = martensiitin muodostumisen alku- ja loppulämpötila.");
Q("lampo", "Mitkä seosaineet stabiloivat austeniittia (laskevat A₃:a)?",
  ["C, N, Ni, Mn, Cu", "Cr, Mo, V, W", "Al, Si, Cr", "Mo, W, Ti"],
  "Ferriittiä stabiloivat (nostavat A₃:a): Cr, Mo, V, W, Al, Si.");
Q("lampo", "Mikä on mikroseosaineiden (Al, Ti, Nb, V noin 0,03–0,1 %) tehtävä austenitoinnissa ja hitsauksessa?",
  ["Niiden karbidit ja nitridit lukitsevat raerajat ja hidastavat austeniitin rakeenkasvua", "Ne laskevat sulamispistettä", "Ne parantavat korroosionkestävyyttä passivoimalla pinnan", "Ne lisäävät jäännösausteniittia"],
  "Erkaumat estävät rakeenkasvua 900–1200 °C:een saakka – hyödyksi esim. HAZ:ssa.");
Q("lampo", "Mitä tapahtuu, jos pikaterästä austenitoidaan vain noin 28 °C liian kuumassa?",
  ["Kovuus ei nouse, mutta rae kasvaa selvästi ja sitkeys heikkenee", "Kovuus nousee selvästi ja sitkeys paranee", "Teräs ei karkene lainkaan", "Mitään merkittävää ei tapahdu"],
  "Austenitoinnissa lämpötila ja pitoaika ratkaisevat.");
Q("lampo", "Mitä sekundäärinen karkeneminen (punakovuus) on?",
  ["Kovuuden nousua päästössä noin 450–550 °C:ssa, kun seoskarbidit (Cr, Mo, W) erkautuvat", "Pinnan kovettumista iskujen vaikutuksesta", "Toisen kerran karkaistun kappaleen kovuutta", "Hiilenkadon aiheuttamaa pehmenemistä"],
  "Pikateräksille tehdään tyypillisesti 2–3 päästöä.");
Q("lampo", "Mihin pakkaskarkaisua käytetään?",
  ["Muuttamaan jäännösausteniitti martensiitiksi jäähdyttämällä alle Mf-lämpötilan", "Pehmentämään teräs lastuamista varten", "Poistamaan hitsausjännitykset", "Hienontamaan raekoko"],
  "Jäähdytys pakastimessa n. −80 °C tai nestetypessä −196 °C heti sammutuksen jälkeen. Kovuus, kulumiskestävyys ja mittapysyvyys paranevat.");
Q("lampo", "Mikä on etappikarkaisun (lämpökylpykarkaisun) idea?",
  ["Sammutus pysäytetään kylpyyn hieman Ms:n yläpuolelle, jotta pinnan ja sisuksen lämpötilat tasaantuvat ennen martensiitin muodostumista", "Kappale pidetään kylvyssä kunnes austeniitti muuttuu alabainiitiksi", "Kappale karkaistaan useaan kertaan peräkkäin", "Kappale jäähdytetään uunin mukana"],
  "Tulos: martensiitti ilman suuria lämpöjännityksiä → vähemmän repeilyä ja vetelyä.");
Q("lampo", "Mikä on bainiittikarkaisun tulos ja etu?",
  ["Sitkeä alabainiitti, joka on sitkeämpää kuin samankovuinen päästetty martensiitti", "Kova martensiitti, jolla on erittäin suuri kovuus", "Pehmeä ferriitti-perliittirakenne", "Karkea perliitti"],
  "Isoterminen pito suolakylvyssä Ms:n yläpuolella (n. 260–400 °C). Päästö ei ole välttämätön. Käyttö: lapionterät, kypärät, kiviseinänaulat.");
Q("lampo", "Miten päästölämpötilan nosto vaikuttaa nuorrutetun teräksen ominaisuuksiin?",
  ["Rm ja Re laskevat, murtovenymä A ja kuroutuma Z kasvavat", "Rm ja Re kasvavat, A ja Z pienenevät", "Kaikki ominaisuudet paranevat", "Vain kovuus muuttuu"],
  "Päästölämpötila valitaan nuorrutuspiirroksesta halutun lujuuden ja sitkeyden mukaan.");
Q("lampo", "Miten kappaleen paksuus vaikuttaa 42CrMo4:n nuorrutuslujuuteen?",
  ["Mitä paksumpi kappale, sitä pienempi lujuus", "Paksuus ei vaikuta lujuuteen", "Mitä paksumpi kappale, sitä suurempi lujuus", "Vain yli 160 mm kappaleet voidaan nuorruttaa"],
  "Esim. Rp0,2 vähintään 885 N/mm² (Ø ≤ 16 mm), mutta 560 N/mm² (100–160 mm).");
Q("lampo", "Teräs 2C45 (Ø 16 mm): normalisoituna KV(−20 °C) = 27 J, karkearaehehkutettuna 5 J. Mitä tämä osoittaa?",
  ["Karkea raekoko romahduttaa iskusitkeyden", "Karkea raekoko parantaa iskusitkeyttä", "Normalisointi heikentää iskusitkeyttä", "Raekoolla ei ole vaikutusta"],
  "Samassa vertailussa nuorrutus antoi parhaan lujuuden ja iskusitkeyden.");
Q("lampo", "Mikä on pintakarkaisun tavoite?",
  ["Kova, kulutusta kestävä pinta ja sitkeä sisus", "Koko kappaleen läpikarkaisu", "Pehmeä pinta ja kova sisus", "Pelkkä jännitysten poisto"],
  "Pinnan puristusjännitys parantaa lisäksi väsymiskestävyyttä.");
Q("lampo", "Miten induktiokarkaisussa säädetään karkaistun kerroksen syvyyttä?",
  ["Taajuudella – pienempi taajuus antaa syvemmän kerroksen", "Sammutusveden lämpötilalla", "Hiilipotentiaalilla", "Typetysajalla"],
  "Induktori synnyttää pyörrevirrat, ja pinta austenitoituu 10–20 s:ssa. Kerros on tavallisesti 2–3 mm.");
Q("lampo", "Miksi induktiokarkaisussa käytetään noin 30–50 °C tavallista karkaisua korkeampaa lämpötilaa?",
  ["Nopeassa kuumennuksessa austeniittimuutos tapahtuu korkeammalla lämpötilalla", "Jotta sisus austenitoituisi myös", "Jotta pinta hiilettyisi", "Jotta vältetään sammutus kokonaan"],
  "Austenitointi perustuu diffuusioon. Nopeassa kuumennuksessa (induktio, hitsaus) muutos tapahtuu korkeammalla.");
Q("lampo", "Hiiletyskarkaisussa käytetään hiiletysterästä (C 0,12–0,23 %). Mikä on pinnan tyypillinen hiilipitoisuus hiiletyksen jälkeen?",
  ["Noin 0,8 %", "Noin 0,2 %", "Noin 2,1 %", "Noin 4,3 %"],
  "Hiiletys yleensä 920 °C, 5–10 h. Tulos: pinta n. 60 HRC (700 HV), sisus 35–40 HRC.");
Q("lampo", "Hiiletyssyvyys noudattaa riippuvuutta s = k·√t. Kuinka pitkä hiiletysaika tarvitaan kaksinkertaiseen syvyyteen?",
  ["Nelinkertainen aika", "Kaksinkertainen aika", "Puolet ajasta", "Kahdeksankertainen aika"],
  "Jos s kaksinkertaistuu, √t kaksinkertaistuu → t nelinkertaistuu.");
Q("lampo", "Mitä hiiletyskarkaisun merkinnän DC tarkoittaa?",
  ["Syvyyttä, jossa kovuus on 550 HV", "Pinnan hiilipitoisuutta", "Sammutusaineen tehoa", "Päästölämpötilaa"],
  "Esim. hammaspyörille DC ≈ 0,2 × moduuli. Hiontavara n. 0,2 mm lisätään syvyyteen.");
Q("lampo", "Mikä on typetyksen (nitrauksen) keskeinen etu muihin pintakarkaisuihin verrattuna?",
  ["Ei austenitointia eikä sammutusta, joten mittamuutokset ovat hyvin pienet", "Kerros on paksuin, jopa 5 mm", "Se tehdään noin 920 °C:ssa", "Se ei vaadi lainkaan seosaineita"],
  "Kaasutypetys NH₃:ssa 500–530 °C, 10–90 h. Kovuus 900–1200 HV nitrideistä; mitat kasvavat vain 0,02–0,05 mm.");
Q("lampo", "Miksi typetetty pinta mitataan Vickers-mikrokovuutena (HV) eikä HRC-asteikolla?",
  ["Kerros on niin ohut ja kova", "HRC-asteikko ei sovellu teräksille", "Typetys tehdään vain ruostumattomille", "Typetetty pinta on pehmeä"],
  "Typetetty kerros on vain 0,1–0,6 mm.");
Q("lampo", "Miksi typetettävä kappale yleensä nuorrutetaan ensin, ja millä päästölämpötilalla?",
  ["Sisus saadaan lujaksi ja sitkeäksi; päästö tehdään typetyslämpötilaa korkeammassa lämpötilassa, jotta mitat pysyvät typetyksessä", "Nuorrutus poistaa hiilen pinnasta; päästö 180–200 °C", "Nuorrutus on välttämätön typen liukenemiselle; päästö alle 300 °C", "Nuorrutus pehmentää kappaleen koneistusta varten; päästö 900 °C"],
  "Nuorrutus edeltää usein typetystä ja induktiokarkaisua.");
Q("lampo", "Miksi ruostumaton teräs vaatii esikäsittelyn ennen typetystä?",
  ["Passiivikalvo estää typen pääsyn pintaan", "Ruostumaton ei sisällä nitridinmuodostajia", "Ruostumaton sulaa typetyslämpötilassa", "Typpi aiheuttaa ruostumattomassa aina säröjä"],
  "Kromi muodostaa pintaan passiivikalvon.");
Q("lampo", "Mikä on normalisoinnin tavoite ja tavallinen suoritus?",
  ["Hieno ja tasainen raekoko: A₃ + 30–50 °C, jäähdytys ilmassa", "Kova martensiitti: A₃ + 30–50 °C, sammutus veteen", "Pallomaiset karbidit: A₁ − 20 °C, uunijäähdytys", "Jännitysten poisto: 550 °C, uunijäähdytys"],
  "Normalisointi uusii rakenteen kahdessa faasimuutoksessa. Käyttö: valu- ja takokappaleet, hitsit, paineastioiden osat.");
Q("lampo", "Miksi termomekaanisesti valssattua (TM) terästä, esim. S420M, ei normalisoida esimerkiksi hitsauksen jälkeen?",
  ["TM-teräksen lujuus perustuu hienoon raekokoon; kuumennus yli noin 600–650 °C heikentää myötölujuutta ja iskusitkeyttä", "TM-teräs sulaa normalisointilämpötilassa", "Normalisointi lisäisi TM-teräksen hiilipitoisuutta", "TM-teräkset eivät austenitoidu lainkaan"],
  "Esim. RAEX 420 M:n normalisointi pudottaa myötölujuuden noin 355 N/mm²:iin.");
Q("lampo", "Mikä on pehmennyshehkutuksen tavoite ja tulos?",
  ["Hyvä lastuttavuus: ferriitti + pallomaiset karbidit, noin 180–230 HB", "Suuri kovuus: martensiitti, noin 60 HRC", "Hieno rae: ferriitti + perliitti", "Jännitysten poisto ilman rakennemuutosta"],
  "Alieutektoidiset 10–20 °C alle A₁ yli 10 h; kannattaa erityisesti yli 0,5 % C teräksille.");
Q("lampo", "Mikä väite myöstöstä (jännitystenpoistohehkutuksesta) pitää paikkansa?",
  ["Jännitykset laukeavat, mutta mikrorakenne ja ominaisuudet eivät muutu – lämpötila on aina selvästi A₁:n alapuolella", "Rakenne muuttuu austeniitiksi ja jäähdytetään ilmassa", "Kovuus nousee sekundäärisen karkenemisen ansiosta", "Se tehdään aina A₃:n yläpuolella"],
  "Seostamattomat 550–650 °C, pito 1–2 h, jäähdytys uunin mukana n. 500 °C:seen.");
Q("lampo", "Mitä rekristallisaatiohehkutus tekee kylmämuokatulle teräkselle?",
  ["Poistaa muokkauslujittumisen: syntyy uudet tasakokoiset rakeet", "Karkaisee pinnan", "Nostaa hiilipitoisuutta", "Muuttaa rakenteen martensiitiksi"],
  "Tavallisesti 600 °C – A₁, usein 700 °C, 0,5–1 h. Käyttö esim. syvävedon välihehkutuksena.");
Q("lampo", "Mitä tapahtuu rekristallisaatiohehkutuksessa, jos kylmämuokkausaste on vain 5–20 %?",
  ["Rae kasvaa karkeaksi – normalisointi on parempi vaihtoehto", "Rekristallisaatio tuottaa erittäin hienon raekoon", "Teräs karkenee", "Mitään ei tapahdu"],
  "Alle 5 %:n muokkauksella rekristallisaatio ei ala lainkaan.");
Q("lampo", "Mikä erottaa kuumamuokkauksen kylmämuokkauksesta?",
  ["Rekristallisaatiolämpötila – sen yläpuolella ei jää muokkauslujittumista", "A₁-lämpötila", "Sulamislämpötila", "Huoneenlämpötila"],
  "Rekristallisaatiolämpötilan alapuolella teräs muokkauslujittuu (kylmämuokkaus).");
Q("lampo", "Mihin patentointia käytetään?",
  ["Lujan teräslangan valmistukseen hienoksi perliitiksi (esim. teräsköydet, pianolanka)", "Ruostumattomien levyjen kiiltohehkutukseen", "Valurautojen pallottamiseen", "Alumiinin vanhentamiseen"],
  "Austenitointi n. 1000 °C → suola- tai lyijykylpy n. 500 °C → hieno perliitti. Vedettynä jopa 2000 N/mm².");
Q("lampo", "Mikä seuraavista vähentää vedyn aiheuttaman kylmähalkeaman riskiä hitsauksessa?",
  ["Niukkavetyiset ja kuivatut lisäaineet sekä esikuumennus", "Lisäaineiden säilytys kosteassa tilassa", "Mahdollisimman nopea jäähdytys hitsin jälkeen", "Hiilipitoisuuden nostaminen"],
  "Vetyhalkeamat syntyvät usein viiveellä ja ilman ulkoista kuormaa. Esikuumennus hidastaa jäähtymistä ja auttaa vetyä poistumaan.");
Q("lampo", "Mikä on hitsauksen HAZ:n kovuuden tyypillinen yläraja ja hitsattavien terästen hiilipitoisuus kurssimateriaalin mukaan?",
  ["Enintään 400 HV; hitsattavat C < 0,25 %", "Enintään 200 HV; hitsattavat C < 0,8 %", "Enintään 700 HV; hitsattavat C < 2,1 %", "Ei rajoitusta; kaikki teräkset hitsattavia"],
  "Runsas hiili → martensiitti ja vetyhalkeamat.");
Q("lampo", "Mikä päästöväri vastaa noin 290 °C:tta?",
  ["Tummansininen", "Kellertävä", "Ruskeanpunainen", "Kirsikanpunainen"],
  "Päästövärit: 220 °C kellertävä, 260 °C ruskeanpunainen, 290 °C tummansininen, 350 °C siniharmaa. Ne syntyvät ohuesta oksidikerroksesta.");
Q("lampo", "Mitä hiilenkato lämpökäsittelyssä aiheuttaa, ja miten se estetään?",
  ["Pinnan hiili palaa pois ja pinta jää pehmeäksi – estetään suojakaasulla tai alipaineuunilla", "Pinnan hiili lisääntyy ja pinta haurastuu – estetään vesisammutuksella", "Rae kasvaa – estetään mikroseostuksella", "Syntyy jäännösausteniittia – estetään pakkaskarkaisulla"],
  "Kuumennus ilmassa aiheuttaa hilsettä ja hiilenkatoa.");
Q("lampo", "Mitä vetely tarkoittaa lämpökäsittelyssä?",
  ["Kappaleen mittojen ja muodon muuttumista", "Langan vetämistä patentoinnin jälkeen", "Vedyn imeytymistä teräkseen", "Hiilen diffuusiota pintaan"],
  "Vetelyä vähennetään mm. hitaammalla sammutuksella, etappikarkaisulla ja hyvällä karkenevuudella.");
Q("lampo", "Mikä on yleinen järjestys valmiin kappaleen valmistuksessa?",
  ["Ensin koneistus, sitten karkaisu", "Ensin karkaisu, sitten kaikki koneistus", "Ensin typetys, sitten nuorrutus", "Ensin päästö, sitten sammutus"],
  "Normalisointi ja nuorrutus voidaan tehdä jo aihiolle.");
Q("lampo", "Miksi kovuusmittausta ei tehdä jännityksen kannalta kriittisiin kohtiin?",
  ["Mittausjälki voi aloittaa väsymismurtuman", "Kovuusmittari voi rikkoutua", "Kriittisissä kohdissa kovuus on aina sama", "Mittaus muuttaisi kappaleen mikrorakennetta"],
  "Piirustukseen merkitään tila, kovuus toleransseineen, karkaisusyvyys ja mittauskohta.");
Q("lampo", "Mitä standardi SFS-EN ISO 17663 käsittelee?",
  ["Hitsaukseen liittyvän lämpökäsittelyn laatuvaatimuksia", "Jominy-koetta", "Terästen nimikejärjestelmää", "Alumiinin toimitustiloja"],
  "Se kattaa mm. vaatimusten ja teknisen katselmuksen, henkilöstön, uunien lämpötilan tasaisuuden ja lämpökäsittelytodistukset.");

/* ============ 7. TERÄSTEN VALMISTUS ============ */
Q("valmistus", "Mikä on masuunin tuote, ja miksi sitä ei käytetä sellaisenaan?",
  ["Raakarauta, jossa on noin 4 % hiiltä – liian hauras", "Teräs, jossa on noin 0,2 % hiiltä – liian pehmeä", "Ferrokromi – liian kallis", "Kuona – liian epäpuhdas"],
  "Masuunin panos: rautamalmi, koksi ja kalkkikivi. Hiili ja CO pelkistävät raudan oksideista.");
Q("valmistus", "Mitä pelkistys tarkoittaa raudan valmistuksessa?",
  ["Hapen poistamista metallioksidista", "Hiilen poistamista sulasta hapettamalla", "Hapen sitomista alumiinilla", "Rikin sitomista kuonaan"],
  "Masuunissa hiili ja CO vievät raudan hapen.");
Q("valmistus", "Mitä mellotus tarkoittaa?",
  ["Hiilen poistamista sulasta hapettamalla (CO ja CO₂)", "Hapen sitomista sulasta alumiinilla tai piillä", "Sulan valamista jatkuvana juosteena", "Kuonan poistamista senkasta"],
  "Mellotus on terässulaton tehtäviä yhdessä S- ja P-poiston ja deoksidaation kanssa.");
Q("valmistus", "Mitä deoksidaatio eli tiivistys tarkoittaa?",
  ["Sulaan liuenneen hapen sitomista esim. alumiinilla tai piillä", "Hiilen poistamista hapettamalla", "Vedyn poistamista alipaineessa", "Aihion puristamista tiiviiksi valssaamalla"],
  "Al- tai Si-tiivistys parantaa teräksen puhtautta.");
Q("valmistus", "Mihin AOD-konvertteria käytetään?",
  ["Ruostumattoman teräksen mellotukseen happi-argonpuhalluksella", "Kierrätysteräksen sulatukseen sähköenergialla", "Raakaraudan valmistukseen malmista", "Aihioiden kuumennukseen valssausta varten"],
  "LD-konvertteri: raakaraudan hiilenpoisto happipuhalluksella. Valokaariuuni: kierrätysteräksen sulatus sähköllä.");
Q("valmistus", "Mikä on senkka-aseman tyhjökäsittelyn tehtävä?",
  ["Poistaa sulaan liuenneita kaasuja, kuten vetyä", "Lisätä sulaan hiiltä", "Jäähdyttää sula nopeasti", "Muuttaa austeniitti martensiitiksi"],
  "Senkka-asemalla tehdään myös mikroseostus, deoksidointi, sulkeumien modifiointi ja lämpötilan säätö valua varten.");
Q("valmistus", "Millä menetelmällä lähes kaikki teräsaihiot nykyään valetaan?",
  ["Jatkuvavaluna (yleisimmin kaarevavalukoneella)", "Valannevaluna rautakokilleihin", "Painevaluna", "Hiekkavaluna"],
  "Sula kulkee senkasta välialtaaseen ja vesijäähdytettyyn kuparikokilliin. Sekvenssivalussa useita senkallisia valetaan keskeytyksettä.");
Q("valmistus", "Mitä seuraa, jos jatkuvavalun valulämpötila on liian korkea?",
  ["Suuri raekoko ja puhkeamisvaara", "Huono pinnanlaatu", "Liian pieni raekoko", "Aihio ei jähmety lainkaan"],
  "Liian matala lämpötila taas heikentää pinnanlaatua. Siksi välialtaan lämpötila on vain muutamia kymmeniä asteita sulamispisteen yläpuolella.");
Q("valmistus", "Mikä on kvarto-valssain?",
  ["Valssain, jossa on kaksi työvalssia ja niiden takana kaksi tukivalssia", "Neljän valssaimen peräkkäinen linja", "Valssain, jossa on 20 pientä valssia", "Valssain, joka toimii neljässä lämpötilassa"],
  "Sendzimir-valssaimessa on pienet työvalssit ja yhteensä 20 valssia.");
Q("valmistus", "Mikä on termomekaaninen valssaus?",
  ["Kontrolloitu valssaus yhdistettynä hallittuun jäähdytykseen, jotta syntyy hieno raekoko", "Kylmävalssaus ja välihehkutus", "Kuumavalssaus ilman lämpötilan säätöä", "Valssaus sulassa tilassa"],
  "Mikrorakenne ja ominaisuudet saadaan valssauksessa ilman erillistä lämpökäsittelyä. Suorasammutus korvaa erillisen karkaisun.");
Q("valmistus", "Miksi austeniittisten ruostumattomien terästen kylmävalssauksessa käytetään Sendzimir-valssainta?",
  ["Ne muokkauslujittuvat voimakkaasti, ja pienillä työvalsseilla saadaan suuri pintapaine", "Ne ovat liian pehmeitä kvartovalssaimelle", "Sendzimir kuumentaa nauhan austeniittialueelle", "Ruostumaton ei kestä vetojännitystä"],
  "SZ-valssaimessa tukivalssit tukevat pieniä (70–110 mm) työvalsseja.");
Q("valmistus", "Mitä seuraa, jos kylmävalssauksen reduktio on kriittisellä alueella noin 5–15 %?",
  ["Rekristallisaatiohehkutuksessa syntyy hyvin suuri raekoko", "Syntyy erittäin hieno raekoko", "Nauha karkenee", "Nauha ei muokkauslujitu"],
  "Pieni raekoko vaatii yli 5–15 %:n reduktion.");
Q("valmistus", "Mitä EN 10204 -ainestodistus 3.1 tarkoittaa?",
  ["Vastaanottotodistus: toimituserän koetulokset, jotka valmistajan tuotannosta riippumaton vastuuhenkilö vahvistaa", "Laatuvakuutus ilman koetuloksia", "Koetustodistus, jossa tulokset eivät välttämättä ole toimitetusta erästä", "Todistus, jonka vahvistaa aina viranomainen"],
  "2.1 laatuvakuutus, 2.2 koetustodistus, 3.1 vastaanottotodistus, 3.2 lisäksi ostajan tai viranomaisen tarkastaja. Painelaiteteräksille tyypillisesti 3.1.");
Q("valmistus", "Mitkä kierrätysteräksen epäpuhtaudet jäävät teräkseen sulatuksessa?",
  ["Lyijy ja kupari", "Sinkki", "Hiili ja pii", "Happi ja typpi"],
  "Sinkki höyrystyy sulasta, mutta lyijy ja kupari jäävät teräkseen. Yli puolet maailmassa käytetystä raudasta on kierrätysterästä.");
Q("valmistus", "Missä muodossa kromi on luonnossa, ja mikä on ferrokromin tyypillinen kromipitoisuus?",
  ["Kromiittina FeCr₂O₄; ferrokromissa Cr 40–70 %", "Hematiittina Fe₂O₃; ferrokromissa Cr 5–10 %", "Puhtaana metallina; ferrokromissa Cr 100 %", "Bauksiittina; ferrokromissa Cr 18 %"],
  "Ferrokromi valmistetaan valokaariuunissa, jossa koksin hiili pelkistää Cr- ja Fe-oksidit n. 1600–1700 °C:ssa.");
Q("valmistus", "Miten saumaton putki valmistetaan?",
  ["Kuuma aihiotanko lävistetään tuurnalla, ja vinot valssit pyörittävät aihiota (Mannesmann)", "Nauha muovataan rullilla ja hitsataan pituussaumalla", "Nauha kierretään ja hitsataan kierresaumalla", "Putki valetaan jatkuvavaluna"],
  "Saumatonta putkea käytetään vaativiin kohteisiin, joissa putken on oltava täysin tasa-aineinen.");
Q("valmistus", "Mikä on kierresaumahitsatun putken etu?",
  ["Samasta nauhaleveydestä voidaan tehdä eri halkaisijoita – soveltuu suuriin halkaisijoihin", "Se on täysin tasa-aineinen ilman hitsiä", "Se ei vaadi lainkaan lämpökäsittelyä", "Se voidaan valmistaa vain kylmänä"],
  "Suurin osa putkista hitsataan nauhasta.");
Q("valmistus", "Mitä peittaus on?",
  ["Hilseen poistoa teräksen pinnasta happokylvyssä", "Kuonan lisäämistä sulan pinnalle", "Nauhan leikkaamista pituussuunnassa", "Pinnan maalaamista"],
  "Hilse on kuumassa teräksen pintaan syntyvä oksidikerros.");
Q("valmistus", "Missä vaiheessa malmista raakarautaan liuennut fosfori poistetaan?",
  ["Vasta terässulatossa", "Jo kaivoksella rikastuksessa", "Masuunin kuonaan", "Kylmävalssauksessa"],
  "Rikkiä voidaan säätää jo masuunin kuonalla, mutta fosfori poistetaan terässulatossa.");

/* ============ 8. SEOSAINEIDEN VAIKUTUKSET ============ */
Q("seos", "Mikä on niukka- ja runsasseosteisen teräksen raja?",
  ["Seosaineita yhteensä 5 %", "Seosaineita yhteensä 1 %", "Kromia 10,5 %", "Hiiltä 2,1 %"],
  "Niukkaseosteinen: seosaineita yhteensä alle 5 %. Runsasseosteinen: vähintään 5 %. Seostamaton: kaikki seosaineet alle SFS-EN 10020:n raja-arvojen.");
Q("seos", "SFS-EN 10020:n mukaan boorin raja-arvo seostamattomassa teräksessä on vain 0,0008 %. Mitä pieni raja-arvo kertoo?",
  ["Boorin vaikutus on voimakas jo hyvin pieninä pitoisuuksina", "Boori on haitta-aine, jota pitää välttää", "Booria ei voi mitata tarkemmin", "Boori on kallein seosaine"],
  "Boori lisää karkenemissyvyyttä jo hyvin pieninä pitoisuuksina; sitä hyödynnetään suorasammutetuissa ja kulutusta kestävissä teräksissä.");
Q("seos", "Mitä hiilipitoisuuden kasvattaminen tekee teräkselle?",
  ["Lujuus, kovuus ja karkenevuus kasvavat, mutta hitsattavuus, muovattavuus ja sitkeys heikkenevät", "Kaikki ominaisuudet paranevat", "Lujuus laskee, mutta hitsattavuus paranee", "Vaikuttaa vain korroosionkestävyyteen"],
  "Hiili on teräksen tärkein seosaine. Yli 0,7 % C:llä karkaistuun rakenteeseen jää jäännösausteniittia.");
Q("seos", "Mikä on typen rooli teräksissä?",
  ["Ferriittisissä pääasiassa haitta-aine (myötövanheneminen), austeniittisissa ja duplex-teräksissä hyödyllinen seosaine", "Aina hyödyllinen seosaine kaikissa teräksissä", "Ainoastaan tiivistysaine", "Ei vaikutusta teräksen ominaisuuksiin"],
  "Austeniittisissa typpi lisää lujuutta ja korroosionkestävyyttä ja stabiloi austeniittia. Alumiini sitoo typpeä.");
Q("seos", "Laske pistekorroosion kestävyysindeksi PRE = %Cr + 3,3·%Mo + 16·%N, kun Cr 17 %, Mo 2 % ja N 0,1 %.",
  ["Noin 25,2", "Noin 20,3", "Noin 23,6", "Noin 35,0"],
  "17 + 3,3·2 + 16·0,1 = 17 + 6,6 + 1,6 = 25,2.");
Q("seos", "Mikä on piin tehtävä teräksessä?",
  ["Tiivistysaine, joka sitoo happea; lisää ferriitin lujuutta ja sähköistä ominaisvastusta", "Pääasiallinen ruostumattomuuden lähde", "Haitta-aine, joka aiheuttaa kylmähaurautta", "Parantaa lastuttavuutta MnS-sulkeumien avulla"],
  "Piitä käytetään esim. dynamo- ja muuntajalevyissä sekä halpana lujittajana jousiteräksissä yhdessä mangaanin kanssa.");
Q("seos", "Miksi mangaania on jokaisessa teräksessä?",
  ["Sitä tulee raaka-aineista, ja se sitoo happea ja rikkiä (MnS)", "Se on ainoa keino nostaa hiilipitoisuutta", "Se on välttämätön ruostumattomuudelle", "Se on aina lisätty haitta-aineena"],
  "Kaikissa teräksissä on vähintään n. 0,30 % Mn. Mangaani lisää myös kovuutta, lujuutta ja kulumiskestävyyttä.");
Q("seos", "Milloin Hadfield-mangaaniteräs EI ole hyvä valinta kulutusosaan?",
  ["Kun rasitus on pelkkää hankaavaa kulumista (esim. hiekka) ilman iskuja", "Kun osaan kohdistuu kovia iskuja", "Kivenmurskaimen kulutusosissa", "Rautatien vaihteiden risteyskappaleissa"],
  "Pinta kovettuu vain iskevässä rasituksessa. Pelkässä hankauksessa tavallinen karkaistu kulutusteräs on parempi.");
Q("seos", "Mitä pitää huomioida Hadfield-teräksen hitsauksessa?",
  ["Pieni lämmöntuonti ja matala välipalkolämpötila – pitkä aika yli noin 300 °C:ssa erkauttaa karbideja raerajoille ja haurastuttaa", "Korkea esilämmitys noin 600 °C:een", "Hitsaus tehdään aina ilman lisäainetta", "Hitsin jälkeen sammutus öljyyn"],
  "Lastuaminenkin on vaikeaa, koska teräs kovettuu työkalun alla – siksi osat tehdään yleensä valamalla.");
Q("seos", "Paljonko kromia ruostumattomassa teräksessä on vähintään?",
  ["10,5 %", "5 %", "1,5 %", "18 %"],
  "Kromi passivoi pinnan. Se lisää myös karkenevuutta, muodostaa karbideja ja parantaa kuumalujuutta ja hilseilynkestävyyttä.");
Q("seos", "Mikä on nikkelin keskeinen vaikutus teräkseen?",
  ["Parantaa sitkeyttä erityisesti alle 0 °C:n lämpötiloissa ja stabiloi austeniittia", "Parantaa lastuttavuutta", "Sitoo happea tiivistysaineena", "Aiheuttaa kylmähaurautta"],
  "Nikkeli lisää myös karkenevuutta. Runsaasti seostettuna: maraging-teräkset (n. 18,5 % Ni).");
Q("seos", "Mikä molybdeenin vaikutus on erityisen tärkeä nuorrutusteräksissä?",
  ["Vähentää päästöhauraustaipumusta", "Lisää lastuttavuutta", "Laskee sulamispistettä", "Tekee teräksestä epämagneettisen"],
  "Mo parantaa myös ruostumattomien korroosionkestävyyttä (PRE-kerroin 3,3) ja on karbidinmuodostaja työkalu- ja pikateräksissä.");
Q("seos", "Mikä on niobin tehtävä mikroseosaineena?",
  ["Sitoo hiiltä karbideiksi ja estää rakeenkasvua; ruostumattomissa estää raerajakorroosiota", "Parantaa sähkönjohtavuutta", "Toimii pääasiallisena austeniitin stabiloijana", "Lisää rikin haitallisuutta"],
  "Nb ohjaa myös rekristallisaatiota kontrolloidussa kuumavalssauksessa (hienoraeteräkset, stabiloidut ruostumattomat).");
Q("seos", "Miksi alumiinilla tiivistetty teräs on vähemmän altis myötövanhenemiselle?",
  ["Alumiini sitoo typpeä", "Alumiini sitoo hiiltä", "Alumiini nostaa sulamispistettä", "Alumiini muodostaa pintaan passiivikalvon"],
  "Alumiini on myös tiivistysaine ja estää rakeenkasvua kuumavalssauksessa.");
Q("seos", "Miksi automaattiteräksiin seostetaan rikkiä?",
  ["MnS-sulkeumat katkaisevat lastun ja parantavat lastuttavuutta", "Rikki parantaa hitsattavuutta", "Rikki lisää kylmäsitkeyttä", "Rikki parantaa korroosionkestävyyttä"],
  "Rikki on yleensä haitta-aine: se lisää kuumamurtumisvaaraa ja ruostumattomissa piste- ja rakokorroosioriskiä.");
Q("seos", "Mikä on fosforin tärkein haitta teräksessä?",
  ["Huonontaa kylmäsitkeyttä (kylmähauraus)", "Huonontaa lastuttavuutta", "Laskee karkenevuutta", "Tekee teräksestä epämagneettisen"],
  "Fosfori lisää myös kuumamurtumisvaaraa. Pitoisuus minimoidaan sulametallurgisesti terässulatossa.");
Q("seos", "Mikä on maraging-teräksen etu karkaistavaan teräkseen verrattuna?",
  ["Sammutusta ei tarvita, joten ei synny sammutussäröjä tai suurta vetelyä; mitat muuttuvat vanhennuksessa vain vähän", "Se on erittäin halpaa", "Se sisältää paljon hiiltä ja on siksi kova", "Se ei vaadi lämpökäsittelyä lainkaan"],
  "Nimi: martensite + aging. Teräs työstetään pehmeänä ja vanhennetaan (erkautuskarkaistaan) vasta sitten. Haittana korkea hinta (Ni, Co).");
Q("seos", "Mitkä seosaineet lisäävät erityisesti lujuutta ja karkenevuutta kurssin yhteenvedon mukaan?",
  ["C, B, Mn, Cr, Mo", "S, P, N", "Nb, Al", "Si, Al tiivistäjinä"],
  "Sitkeys: Ni. Hieno raekoko: Nb, Al. Korroosionkestävyys: Cr, Mo, Ni, N. Haitta-aineet: S, P (ja N ferriittisissä).");

/* ============ 9. NIMIKEJÄRJESTELMÄT ============ */
Q("nimike", "Mitä nimike S355J2+N tarkoittaa?",
  ["Rakenneteräs, vähimmäismyötölujuus 355 MPa, iskuenergia vähintään 27 J −20 °C:ssa, normalisoitu", "Ruostumaton teräs, 3,55 % C, J2-laatu, nitrattu", "Rakenneteräs, murtolujuus 355 MPa, 2 J iskuenergia, nuorrutettu", "Jousiteräs, 355 HB, normalisoitu"],
  "S = rakenneteräs, 355 = ReH min (ohuin paksuusalue), J2 = 27 J / −20 °C, +N = normalisoitu toimitustila.");
Q("nimike", "Mitä iskusitkeysluokka K2 tarkoittaa rakenneteräksen nimikkeessä?",
  ["Vähintään 40 J lämpötilassa −20 °C", "Vähintään 27 J lämpötilassa −20 °C", "Vähintään 40 J lämpötilassa +20 °C", "Vähintään 60 J lämpötilassa −20 °C"],
  "Kirjain = iskuenergia (J = 27 J, K = 40 J, L = 60 J). Numero = koelämpötila (R = +20 °C, 0 = 0 °C, 2 = −20 °C, 3 = −30 °C …).");
Q("nimike", "Mitä JR tarkoittaa nimikkeessä S235JR?",
  ["Vähintään 27 J huoneenlämmössä (+20 °C)", "Vähintään 27 J −20 °C:ssa", "Ruostumaton laatu", "Rullamuovattava laatu"],
  "R = huoneenlämpö (+20 °C).");
Q("nimike", "Mitä P265GH tarkoittaa?",
  ["Painelaiteteräs, vähimmäismyötölujuus 265 MPa, korkea käyttölämpötila", "Putkiteräs, murtolujuus 265 MPa, galvanoitu", "Paalutuslevy, kovuus 265 HB", "Pikateräs, 2,65 % C"],
  "P = painelaiteteräs. H = korkea lämpötila (ryhmä 2 lisätunnus).");
Q("nimike", "Mitä nimike 42CrMo4 kertoo koostumuksesta?",
  ["Noin 0,42 % C ja noin 1 % Cr (4/4); molybdeeniä vähän", "4,2 % C ja 4 % Cr", "0,42 % C ja 4 % Mo", "42 % Cr ja 4 % Mo"],
  "Niukkaseosteisessa luku = 100 × C-%. Seosainenumerot jaetaan kertoimilla: Cr, Co, Mn, Ni, Si, W → 4; Mo, V, Ti … → 10; B → 1000.");
Q("nimike", "Mitä nimike 13CrMo4-5 tarkoittaa?",
  ["0,13 % C, Cr noin 1 %, Mo noin 0,5 %", "13 % Cr, 4 % Mo, 5 % Ni", "1,3 % C, 4 % Cr, 5 % Mo", "0,13 % C, 4 % Cr, 5 % Mo"],
  "Cr: 4/4 = 1 %. Mo: 5/10 = 0,5 %. Numerot erotetaan väliviivalla.");
Q("nimike", "Mitä nimike X5CrNi18-10 tarkoittaa?",
  ["Runsasseosteinen teräs: 0,05 % C, 18 % Cr, 10 % Ni", "Niukkaseosteinen: 0,5 % C, 4,5 % Cr, 2,5 % Ni", "Pikateräs: 5 % W, 18 % Cr, 10 % Ni", "Rakenneteräs: 5 MPa, 18 J, 10 °C"],
  "X = jokin seosaine ≥ 5 %. X-teräksissä seosaineprosentit ilmoitetaan suoraan ilman kertoimia.");
Q("nimike", "Mitä pikateräksen nimike HS6-5-2-5 kertoo?",
  ["W 6 %, Mo 5 %, V 2 %, Co 5 %", "C 6 %, Cr 5 %, Mo 2 %, V 5 %", "Cr 6 %, Ni 5 %, Mo 2 %, W 5 %", "Myötölujuus 6 525 MPa"],
  "Järjestys on aina W – Mo – V – Co. Hiilipitoisuutta ei ilmoiteta.");
Q("nimike", "Mitä nimike C45E tarkoittaa?",
  ["Seostamaton teräs, 0,45 % C, rikkipitoisuudelle enimmäisarvo", "Rakenneteräs, 450 MPa, E-laatu", "Kylmämuokattava teräs, 4,5 % C", "Koneteräs, myötölujuus 45 MPa"],
  "C = seostamaton (Mn < 1 %), luku = 100 × C-%. E = rikki enintään; R = rikki tietyllä alueella.");
Q("nimike", "Mitä numerotunnuksen 1.4301 osat kertovat?",
  ["1 = teräs, 43 = teräsryhmä (ruostumaton, Ni ≥ 2,5 %, ei Mo), 01 = järjestysluku", "1 = laatuluokka, 43 = myötölujuus, 01 = iskusitkeys", "1 = hiilipitoisuus, 4301 = kromipitoisuus", "1. = valuteräs, 43 = kovuus"],
  "Numerotunnus on rekisterinumero – se ei kuvaa ominaisuuksia suoraan, mutta teräsryhmä kertoo tyypin.");
Q("nimike", "Mihin teräsryhmään numerotunnuksen teräsryhmät 40–49 kuuluvat?",
  ["Ruostumattomat ja kuumalujat teräkset", "Seostamattomat laatuteräkset", "Pikateräkset", "Seostetut työkaluteräkset"],
  "Esim. 1.4301 (X5CrNi18-10) ja 1.4404 (X2CrNiMo17-12-2).");
Q("nimike", "Mitä terästuotteen lisätunnus +QT tarkoittaa?",
  ["Nuorrutettu", "Kuumasinkitty", "Pehmeäksi hehkutettu", "Valssaustilainen"],
  "+A pehmeäksi hehkutettu, +AR valssaustilainen, +N normalisoitu, +QT nuorrutettu, +C työstökarkaistu, +Z kuumasinkitty.");
Q("nimike", "Mitä tunnus +Z tarkoittaa nimikkeessä S350GD+Z?",
  ["Kuumasinkitty pinnoite", "Paksuussuunnan murtokurouma", "Nuorrutettu", "Sähkösinkitty"],
  "+ZE = sähkösinkitty, +AZ = alumiini-sinkki, +ZM = sinkki-magnesium. Paksuussuunnan ominaisuudet merkitään +Z15/Z25/Z35.");
Q("nimike", "Mitä kirjain G tarkoittaa teräksen nimikkeen edessä (esim. GP240GH)?",
  ["Teräsvalu", "Galvanoitu", "Hienoraeteräs", "Jauhemetallurginen"],
  "Jauhemetallurgisen teräksen etuliite on PM.");
Q("nimike", "Mitä nimike S460QL tarkoittaa?",
  ["Rakenneteräs 460 MPa, nuorrutettu, matala käyttölämpötila", "Rakenneteräs 460 MPa, normalisoitu, laivanrakennus", "Painelaiteteräs 460 MPa, korkea lämpötila", "Putkiteräs 460 MPa, säänkestävä"],
  "Q = nuorrutettu, L = matala käyttölämpötila.");
Q("nimike", "Mitä nimike S355MC tarkoittaa?",
  ["Termomekaanisesti valssattu rakenneteräs, joka on tarkoitettu kylmämuovaukseen", "Mangaaniseosteinen teräs, joka on kromattu", "Martensiittinen kulutusteräs", "Merivettä kestävä teräs"],
  "M = termomekaanisesti valssattu, C = erikoiskylmämuokkaus.");
Q("nimike", "Mitä nimikkeen alkukirjain B tarkoittaa (esim. B500A)?",
  ["Betoniteräs – numero on myötölujuuden ominaisarvo", "Boorilla seostettu teräs", "Bainiittinen teräs", "Valuteräs"],
  "Muita: E koneteräs, L putkiteräs, R ratakiskoteräs (vähimmäiskovuus HBW), Y jänneteräs (nimellinen Rm), M sähkötekninen teräs.");
Q("nimike", "Mihin nimikkeiden kaksi luokkaa perustuvat?",
  ["Luokka 1: käyttötarkoitus ja ominaisuudet (esim. S355J2); luokka 2: kemiallinen koostumus (esim. 42CrMo4)", "Luokka 1: valuteräkset; luokka 2: valssatut teräkset", "Luokka 1: seostamattomat; luokka 2: ruostumattomat", "Luokka 1: eurooppalaiset; luokka 2: amerikkalaiset"],
  "Lisäksi numerotunnus 1.xxxx (SFS-EN 10027-2) sopii tietojärjestelmiin.");
Q("nimike", "Mikä on nimikkeen 34CrNiMo6 hiili- ja kromipitoisuus?",
  ["Noin 0,34 % C ja noin 1,5 % Cr (6/4)", "3,4 % C ja 6 % Cr", "0,34 % C ja 6 % Cr", "34 % Cr ja 6 % Mo"],
  "Kromin kerroin on 4, joten 6/4 ≈ 1,5 %.");

/* ============ 10. TERÄKSET KÄYTTÖTARKOITUKSEN MUKAAN ============ */
Q("kaytto", "Miksi yleiset rakenneteräkset (C noin 0,12–0,20 %) ovat hyvin hitsattavia ja muovattavia?",
  ["Matalan hiilipitoisuuden vuoksi ne ovat pääosin ferriittiä", "Ne ovat austeniittisia", "Niissä on runsaasti kromia", "Ne toimitetaan aina nuorrutettuina"],
  "Esim. S235JR ja S355J2 (EN 10025-2). Puhtaampi teräs → korkeampi laatuluokka.");
Q("kaytto", "Miten hienoraeteräksiin saadaan pieni raekoko?",
  ["Kontrolloidulla kuumavalssauksella ja mikroseostuksella (Nb, V, Ti, Al)", "Suurella hiilipitoisuudella", "Hidastetulla uunijäähdytyksellä", "Kylmävalssauksella ilman hehkutusta"],
  "Normalisoituja tai termomekaanisesti valssattuja, esim. S355N … S700MC. Riski: karkearakeisuus hitsauksessa 1000–1400 °C:ssa.");
Q("kaytto", "Mihin säänkestävän teräksen (esim. S355J2W, COR-TEN) korroosionkestävyys perustuu?",
  ["Kromin ja kuparin ansiosta pintaan muodostuu tiivis suojaava patina", "Yli 10,5 % kromin passiivikalvoon", "Sinkkipinnoitteeseen", "Alumiinioksidikerrokseen"],
  "Patina vaatii vaihtelevat märät ja kuivat olosuhteet. Korroosio on n. 3–5 kertaa hitaampaa kuin seostamattomalla.");
Q("kaytto", "Mikä on seostamattomien valuterästen yleisin lämpökäsittely?",
  ["Normalisointi", "Typetys", "Pakkaskarkaisu", "Patentointi"],
  "Normalisointi poistaa jännitykset ja tasoittaa raerakenteen. Valuteräksen tunnus G, esim. G20Mn5.");
Q("kaytto", "Miksi rikkiseosteiset automaattiteräkset (esim. 11SMn30) eivät sovellu hitsattaviksi?",
  ["Rikki aiheuttaa kuumahalkeilua", "Niiden hiilipitoisuus on yli 1 %", "Ne ovat austeniittisia", "Ne sisältävät paljon kromia"],
  "MnS-sulkeumat katkaisevat lastun. Kalsiumkäsitellyt keskirikkiset (n. 0,025 % S) ovat kompromissi.");
Q("kaytto", "Mikä on hiiletysterästen tyypillinen hiilipitoisuus ennen hiiletystä?",
  ["Noin 0,16–0,22 %", "Noin 0,6 %", "Noin 1,0 %", "Noin 0,03 %"],
  "Esim. 16MnCr5. Pinnan hiiltä nostetaan → kova pinta (n. 58–62 HRC), sisus jää sitkeäksi.");
Q("kaytto", "Miksi paksuihin nuorrutettaviin kappaleisiin valitaan seostetumpi teräs?",
  ["Läpikarkenevuus paranee seostuksella", "Seostus pienentää kappaleen painoa", "Seostus parantaa hitsattavuutta", "Paksut kappaleet eivät tarvitse sitkeyttä"],
  "Nuorrutusteräkset ovat keskihiilisiä (n. 0,2–0,5 % C), useimmat seostettuja Mn:llä, Cr:llä, Mo:llä ja tarvittaessa Ni:llä.");
Q("kaytto", "Mitä jousiteräkseltä vaaditaan?",
  ["Korkea kimmo- ja myötöraja sekä väsymiskestävyys", "Suuri murtovenymä ja pieni lujuus", "Hyvä sähkönjohtavuus", "Matala hiilipitoisuus hitsattavuuden vuoksi"],
  "Tyypillinen C n. 0,6 %. Pii ja mangaani ovat halpoja lujittajia. Esim. 51CrV4, käytetään karkaistuna ja päästettynä.");
Q("kaytto", "Mikä on erkautuskarkaistavien terästen etu?",
  ["Erkautus tehdään matalassa lämpötilassa, joten mittamuutokset ovat pieniä", "Ne ovat halvimpia rakenneteräksiä", "Ne eivät sisällä seosaineita", "Ne karkaistaan vesisammutuksella"],
  "Seosaineet muodostavat hienojakoisia erkaumia, jotka nostavat kovuutta. Esim. Uddeholm Corrax, 17-4 PH.");
Q("kaytto", "Mikä kuvaa maraging-terästä?",
  ["Lähes hiilettömiä (C ≤ 0,03 %) ja erittäin runsasseosteisia (esim. Ni 18,5 %); vanhennus n. 480 °C, Rp0,2 n. 1600–1800 MPa", "Runsashiilisiä (C 1,0 %) ja niukkaseosteisia; sammutus veteen", "Austeniittisia mangaaniteräksiä", "Rikkiseosteisia automaattiteräksiä"],
  "Liuotushehkutettuna pehmeä Ni-martensiitti on helppo työstää.");
Q("kaytto", "Miksi kulutusteräkset (esim. Hardox) ovat kovuuteensa nähden hyvin hitsattavia?",
  ["Hiilipitoisuus on melko matala (enintään n. 0,30 %)", "Ne ovat austeniittisia", "Ne eivät sisällä lainkaan seosaineita", "Ne hitsataan aina ennen karkaisua"],
  "Kova martensiitti saadaan karkaisulla (seosaineina Cr, Ni, Mo ja B). Kovuusluokat 400–600 HBW.");
Q("kaytto", "Mikä on yleisin kuulalaakeriteräs, ja mikä on sen koostumus?",
  ["100Cr6: C noin 1,0 % ja Cr noin 1,5 %", "16MnCr5: C 0,16 %, Mn 1,1 %", "42CrMo4: C 0,42 %, Cr 1 %", "X5CrNi18-10: C 0,05 %, Cr 18 %"],
  "Laakeriteräkset ovat runsashiilisiä, ja niiltä vaaditaan tarkkaa puhtautta (tyhjökäsittely ja suojattu valu).");
Q("kaytto", "Mikä kuvaa Hadfieldin austeniittista mangaaniterästä?",
  ["C 1,0–1,4 % ja Mn 10–14 %; epämagneettinen; iskut muokkauslujittavat pinnan noin 200 HB:stä jopa 500 HB:hen", "C 0,2 % ja Mn 1 %; ferriittinen ja hitsattava", "Lähes hiiletön ja nikkelillä seostettu", "Ruostumaton 18/8-teräs"],
  "Kova pinta ja sitkeä sisus kestävät iskevää kulutusta: kivenmurskaimet, telaketjut, rautatievaihteet.");
Q("kaytto", "Millä seosaineilla parannetaan korkean lämpötilan terästen kuumalujuutta (esim. 13CrMo4-5, P91)?",
  ["Kromilla ja molybdeenillä", "Rikillä ja lyijyllä", "Kuparilla ja sinkillä", "Hiilellä yli 1 %"],
  "Korkeissa lämpötiloissa tapahtuu virumista. Käyttö: voimalaitosten kattilat, höyryputkistot.");
Q("kaytto", "Mitä tulenkestävyys tarkoittaa terästen yhteydessä?",
  ["Hilseilynkestävyyttä korkeissa lämpötiloissa", "Kykyä kestää avotulta palamatta", "Iskusitkeyttä matalissa lämpötiloissa", "Sähköistä eristyskykyä"],
  "Cr parantaa hilseilyn- ja korroosionkestävyyttä, Ni suosii austeniittia ja Si parantaa tulenkestävyyttä. Esim. 253 MA jopa 1150 °C.");
Q("kaytto", "Mitkä ovat ruostumattomien terästen neljä pääryhmää?",
  ["Austeniittiset, ferriittiset, duplex ja martensiittiset", "Seostamattomat, niukkaseosteiset, runsasseosteiset ja pikateräkset", "Kylmätyö-, kuumatyö-, pika- ja muottiteräkset", "Valssatut, valetut, taotut ja sintratut"],
  "Esim. austeniittinen Core 304 (18 % Cr, 8 % Ni), ferriittinen Moda 430 (16 % Cr, ei nikkeliä), duplex Forta LDX 2101.");
Q("kaytto", "Miksi kuumatyöteräksissä on matala hiilipitoisuus?",
  ["Jotta ne eivät säröile lämpöshokeissa", "Jotta ne olisivat erittäin kovia", "Jotta ne olisivat epämagneettisia", "Jotta ne kestäisivät korroosiota"],
  "Työkalu on kosketuksessa kuumaan työkappaleeseen. Esim. SFS 913 ≈ H13 (1.2344).");
Q("kaytto", "Mihin lämpötilaan asti pikateräs säilyy käyttökelpoisena?",
  ["Noin 600 °C:een", "Noin 200 °C:een", "Noin 1000 °C:een", "Noin 100 °C:een"],
  "Korkea hiili ja karbidinmuodostajat → kovia karbideja; osa erkautuu 500–600 °C:n päästössä ja kovuus nousee.");
Q("kaytto", "Mitkä ovat työkaluterästen kolme luokkaa?",
  ["Kylmätyö-, kuumatyö- ja pikateräkset", "Hiiletys-, nuorrutus- ja jousiteräkset", "Austeniittiset, ferriittiset ja duplex", "Valu-, takomo- ja valssiteräkset"],
  "Kaikkia vaatimuksia (kulumiskestävyys, sitkeys, kuumalujuus, lämpöshokkien kesto) ei saada samaan teräkseen – aina kompromissi.");
Q("kaytto", "Miksi ruostumattomiin teräksiin seostetaan titaania tai niobia?",
  ["Ne sitovat hiilen, jolloin raerajakorroosiota ei synny", "Ne nostavat hiilipitoisuutta", "Ne tekevät teräksestä magneettisen", "Ne parantavat lastuttavuutta"],
  "Stabiloidut ruostumattomat, esim. X6CrNiTi18-10.");

/* ============ 11. VALURAUDAT ============ */
Q("valurauta", "Mikä ratkaisee valuraudan ominaisuudet ensisijaisesti?",
  ["Grafiitin muoto, koko ja jakautuminen", "Pelkkä hiilipitoisuus", "Valumuotin väri", "Valukappaleen paino"],
  "Grafiitilla on pieni vetolujuus ja sitkeys. Valurauta = grafiitti + metallinen matriisi.");
Q("valurauta", "Mitä merkintä EN-GJL tarkoittaa?",
  ["Suomugrafiittirautaa (harmaarautaa)", "Pallografiittirautaa", "Tylppägrafiittirautaa", "Valkoista valurautaa"],
  "G = valettu, J = rauta (järn), L = lamellar eli suomugrafiitti. GJS = pallo, GJV = tylppä, GJMB/GJMW = adusoitu, GJN = valkoinen.");
Q("valurauta", "Mikä saa grafiitin jähmettymään palloiksi pallografiittiraudassa?",
  ["Noin 0,04 % magnesiumia sulassa", "Noin 1 % kromia", "Noin 4 % hiiltä", "Nopea jäähdytys rautakokillissa"],
  "Haitta-aineet S, Ti ja Al estävät palloutumista, joten raaka-ainevalvonnan on oltava tarkkaa.");
Q("valurauta", "Mitä merkintä EN-GJS-400-18 kertoo?",
  ["Pallografiittirauta, vetomurtolujuus vähintään 400 N/mm² ja murtovenymä vähintään 18 %", "Suomugrafiittirauta, kovuus 400 HB, 18 % hiiltä", "Pallografiittirauta, 4,0 % C ja 1,8 % Si", "Valuteräs, myötölujuus 400 MPa, 18 J"],
  "GJS-400-18:n matriisi on ferriittinen. Käyttö: kotelot, vivut, jousituet.");
Q("valurauta", "Mitä luku 200 tarkoittaa merkinnässä EN-GJL-200?",
  ["Ø 30 mm koesauvan vetomurtolujuus on vähintään 200 N/mm²", "Kovuus on enintään 200 HB", "Hiilipitoisuus on 2,00 %", "Valulämpötila on 1200 °C"],
  "Merkintä -HB215 tarkoittaa kovuutta enintään 215 HB.");
Q("valurauta", "Mikä on ymppäyksen tarkoitus?",
  ["Juuri ennen valua lisätty aine edistää grafiitin syntymistä → vähemmän valkoista rakennetta ja seinämäherkkyyttä", "Poistaa sulasta rikki", "Tehdä valurauta ruostumattomaksi", "Nopeuttaa jäähtymistä muotissa"],
  "Ymppäysaine on esim. Al- ja Ca-pitoista ferropiitä. Valu tehtävä 10–15 minuutin kuluessa.");
Q("valurauta", "Mitä seinämäherkkyys tarkoittaa?",
  ["Ohuet kohdat jäähtyvät nopeammin ja tulevat kovemmiksi ja lujemmiksi kuin paksut kohdat", "Valuraudan seinämät eivät kestä painetta", "Paksut kohdat jäähtyvät nopeammin kuin ohuet", "Valurautaa ei voi valaa alle 10 mm seinämiksi"],
  "Samassa kappaleessa voi olla kaikki neljä rakennetta. Ohuisiin osiin valitaan pehmeämpää, paksuihin lujempaa rautalajia.");
Q("valurauta", "Millä saadaan pehmeä valurautarakenne?",
  ["Hitaalla jäähtymisellä ja suurella C- ja Si-pitoisuudella", "Nopealla jäähtymisellä ja Mn- tai Cr-lisäyksellä", "Rautakokillilla", "Vähentämällä hiiltä alle 1 %:iin"],
  "Kova ja luja rakenne syntyy nopeassa jäähtymisessä ja suuremmalla Mn- tai Cr-pitoisuudella.");
Q("valurauta", "Miten suomugrafiittivalurautainen kannatin kannattaa muotoilla?",
  ["Niin, että rivat ovat puristuksella", "Niin, että rivat ovat vedolla", "Niin, että kaikki kuormat ovat taivutusta", "Muotoilulla ei ole merkitystä"],
  "Suomugrafiitti katkaisee matriisin vetosuunnassa. Puristuslujuus on lähes yhtä hyvä kuin yhtä kovalla teräksellä.");
Q("valurauta", "Miksi valuraudan loviherkkyys on pieni?",
  ["Grafiitti on jo täynnä pieniä lovia, joten pintaviat eivät juuri lisää jännityksiä", "Valurauta on erittäin sitkeää", "Valuraudassa ei ole raerajoja", "Valuraudan kimmomoduuli on suuri"],
  "Siksi lovet ja karheus eivät heikennä väsymiskestävyyttä samalla tavalla kuin teräksessä.");
Q("valurauta", "Miksi valurauta on huonosti hitsattavaa?",
  ["Hitsi jäähtyy nopeasti, jolloin syntyy kovaa ja haurasta valkoista rautaa", "Valurauta ei sula hitsauslämpötilassa", "Grafiitti palaa ja syntyy huokosia, joita ei voi välttää", "Valuraudassa on liian vähän hiiltä"],
  "Teräsvalua sen sijaan voidaan korjaushitsata.");
Q("valurauta", "Miksi työstökoneiden rungot valmistetaan usein valuraudasta?",
  ["Valurauta vaimentaa värähtelyjä selvästi paremmin kuin teräs → tarkempi koneistus", "Valurauta on sitkeämpää kuin teräs", "Valurauta on kevyempää kuin alumiini", "Valurauta on hyvin hitsattavaa"],
  "Lisäksi hinta, valettavuus, mittapysyvyys ja lämmönjohtavuus puoltavat valurautaa.");
Q("valurauta", "Mikä on ADI-rauta?",
  ["Austemperoitu pallografiittirauta: suolakylpy n. 350 °C; paras lujuuden, sitkeyden ja kulumiskestävyyden yhdistelmä", "Adusoitu valkoinen rauta", "Austeniittinen Ni-Resist-valurauta", "Alumiinilla seostettu suomugrafiittirauta"],
  "Esim. EN-GJS-1000-5. Uranuurtaja Suomessa oli Högforsin valimo Karkkilassa.");
Q("valurauta", "Mihin tylppägrafiittirauta (EN-GJV) soveltuu erityisen hyvin?",
  ["Lämpövaihtorasitukseen, esim. dieselmoottorien sylinterinkannet ja jarrulevyt", "Jauhinkuuliin", "Sähköjohtimiin", "Kryogeenisiin säiliöihin"],
  "Ominaisuudet ovat suomu- ja pallografiittiraudan välissä.");
Q("valurauta", "Miten adusoitu rauta (temperrauta) valmistetaan?",
  ["Valkoisena jähmettynyt rauta hehkutetaan noin 950 °C:ssa, jolloin eutektinen sementiitti hajoaa temperhiileksi", "Sulaan lisätään magnesiumia", "Pallografiittirauta austemperoidaan", "Valurauta jäähdytetään rautakokillissa"],
  "Blackheart (B): adusointi suojakaasussa. Whiteheart (W): adusointi hiiltä poistaen.");
Q("valurauta", "Mikä on Ni-Resist-valurauta?",
  ["Austeniittinen valurauta (n. Cr 3 %, Ni 20 %) kemianteollisuuden pumppuihin ja putkiin", "Kulutusta kestävä valkoinen rauta", "Pallografiittirauta autoteollisuuteen", "Ferriittinen tulipesärauta"],
  "Ni-Hard (Cr 2 %, Ni 4 %) on puolestaan martensiitti + karbidi -rakenteinen kulutusrauta.");
Q("valurauta", "Kuinka suuri valuraudan hiili- ja piipitoisuuden muutosten vaikutus on toisiinsa nähden nyrkkisäännön mukaan?",
  ["Hiilen muutos vaikuttaa noin 3 kertaa voimakkaammin kuin yhtä suuri piin muutos", "Piin muutos vaikuttaa 3 kertaa voimakkaammin", "Vaikutus on yhtä suuri", "Piillä ei ole vaikutusta"],
  "Suomugrafiittiraudoissa keskimäärin C 3,4 % ja Si 2,2 %.");
Q("valurauta", "Miten samasta pallografiittiraudasta saadaan eri lajeja lämpökäsittelyllä (pito n. 870 °C)?",
  ["Hidas jäähdytys → ferriittinen GJS-400-18; ilmajäähdytys → perliittinen GJS-700-2", "Hidas jäähdytys → perliittinen GJS-700-2; ilmajäähdytys → ferriittinen GJS-400-18", "Lämpökäsittely muuttaa grafiitin suomuiksi", "Lämpökäsittely ei vaikuta matriisiin"],
  "Öljysammutus ja päästö → GJS-800-2. Grafiitin muotoa ei voi muuttaa lämpökäsittelyllä.");
Q("valurauta", "Mikä valuraudan hiilipitoisuus on käytännössä?",
  ["Noin 2,0–4,1 %", "Noin 0,1–0,5 %", "Noin 6,7 %", "Alle 0,02 %"],
  "Määritelmä: rautaseos, jossa Fe ≥ 50 % ja C ≥ 2,0 %.");

/* ============ 12. TERÄSVALUT ============ */
Q("terasvalu", "Miten seostamattoman teräsvalun valulämpötila eroaa valuraudasta?",
  ["Teräs valetaan noin 220 °C kuumempana (n. 1565–1700 °C vs. 1340–1480 °C)", "Teräs valetaan noin 300 °C kylmempänä", "Valulämpötilat ovat samat", "Teräs valetaan yli 2000 °C:ssa"],
  "Kuumempi sula kuluttaa muottia ja uunia enemmän ja aiheuttaa suuria lämpöjännityksiä.");
Q("terasvalu", "Kuinka suuri on teräsvalun kutistumavara verrattuna harmaaseen valurautaan?",
  ["Teräs noin 2 %, valurauta noin 1 %", "Teräs noin 1 %, valurauta noin 2 %", "Molemmilla noin 6 %", "Kumpikaan ei kutistu"],
  "Mangaaniteräksellä n. 2,6 %.");
Q("terasvalu", "Mikä on syöttökupu?",
  ["Muotin lisätila, joka jähmettyy viimeisenä ja syöttää sulaa valuun", "Sulatusuunin kansi", "Valuun jäävä kutistumishuokonen", "Valukappaleen kiinnitysosa"],
  "Teräsvalimo sulattaa n. kaksi kertaa toimitettavan määrän – ylimäärä on pääosin syöttökuvuissa.");
Q("terasvalu", "Mikä on Widmanstätten-rakenne teräsvalussa, ja miten se korjataan?",
  ["Karkeaan valurakenteeseen syntyvä neulamainen ferriitti, joka heikentää iskusitkeyttä – korjataan normalisoinnilla", "Hienojakoinen perliitti, joka parantaa lujuutta – ei vaadi korjausta", "Pinnan hiilenkato – korjataan hiiletyksellä", "Grafiittisuomut – korjataan ymppäyksellä"],
  "Siksi teräsvalu toimitetaan lähes aina lämpökäsiteltynä.");
Q("terasvalu", "Mitä nimike GE240 tarkoittaa?",
  ["Valettu koneenrakennusteräs, myötölujuus 240 N/mm² (EN 10293)", "Galvanoitu teräs, murtolujuus 240 MPa", "Valurauta, kovuus 240 HB", "Pallografiittirauta, 240 N/mm²"],
  "G = valettu, E = koneenrakennus. Vanha DIN-merkintä on GS-45.");
Q("terasvalu", "Mikä standardi koskee korroosionkestäviä teräsvaluja (esim. GX5CrNi19-10)?",
  ["EN 10283", "EN 10293", "EN 10213", "EN 10349"],
  "EN 10293 yleinen konerakennus, EN 10213 painelaitteet, EN 10283 korroosionkestävät, EN 10295 tulenkestävät, EN 10349 austeniittinen mangaaniteräs.");
Q("terasvalu", "Mikä on GX120Mn13-teräsvalun lämpökäsittely?",
  ["Liuotushehkutus vähintään 1040 °C:ssa ja sammutus veteen → austeniittinen rakenne", "Normalisointi 900 °C:ssa ilmaan", "Nuorrutus ja päästö 650 °C:ssa", "Typetys 520 °C:ssa"],
  "Austeniittinen mangaaniteräs lujittuu iskuista: murskaimet, kulutusosat.");
Q("terasvalu", "Miksi offshore-jacket-rakenteen solmu kannattaa valaa, vaikka valu on kalliimpi kuin hitsattu liitos?",
  ["Valusolmu väsyy hitaammin – hitsit siirtyvät pienemmän jännityksen alueelle", "Valu on aina kevyempi", "Valusolmu ei ruostu", "Hitsaus on offshore-rakenteissa kielletty"],
  "Valssatut putket hitsataan kiinni valuun kauemmaksi jännityskeskittymästä.");
Q("terasvalu", "Kauhan hampaan kiinnitysosa (28–34 HRC) ja kärki (47–50 HRC) ovat samaa valuterästä. Miten kovuusero syntyy?",
  ["Eri päästölämpötilalla", "Eri hiilipitoisuudella", "Kärki on hiiletetty", "Kiinnitysosa on valurautaa"],
  "Sama valuteräs nuorrutetaan eri päästölämpötiloilla.");
Q("terasvalu", "Valitse materiaali: työstökoneen runko ja murskaimen vaippa.",
  ["Runko suomugrafiittivaluraudasta, vaippa austeniittisesta mangaaniteräsvalusta", "Runko mangaaniteräsvalusta, vaippa suomugrafiittivaluraudasta", "Molemmat suomugrafiittivaluraudasta", "Molemmat alumiinivalusta"],
  "Runko tarvitsee värähtelyn vaimennusta ja mittapysyvyyttä (valurauta). Vaippaan kohdistuu iskevää kulutusta (Mn-teräs).");
Q("terasvalu", "Milloin teräsvalu on perustellumpi valinta kuin valurauta?",
  ["Kun osaan kohdistuu iskuja, vaaditaan sitkeyttä kylmässä tai osa hitsataan muuhun rakenteeseen", "Kun tarvitaan paras värähtelyn vaimennus", "Kun hinta ratkaisee ja kuormitus on puristusta", "Kun muoto on ohutseinämäinen ja monimutkainen"],
  "Valurauta on hyvä valinta, kun tarvitaan vaimennusta, mittapysyvyyttä tai halpaa ohutseinäistä valua.");
Q("terasvalu", "Mitä suunnittelijan pitää huomioida teräsvalun muotoilussa?",
  ["Tasaiset seinämät ja pyöristykset – terävät nurkat altistavat kuumarepeämille", "Mahdollisimman terävät nurkat lujuuden lisäämiseksi", "Äkilliset paksuusmuutokset syöttökupujen välttämiseksi", "Teräsvalua ei tarvitse koneistaa"],
  "Paksut kohdat jähmettyvät viimeisinä ja tarvitsevat syöttöä. Tarkkoihin pintoihin varataan koneistus.");
Q("terasvalu", "Mikä standardi koskee painelaitteiden teräsvaluja, esim. GP240GH?",
  ["EN 10213", "EN 10283", "EN 10349", "EN 1563"],
  "P = painelaite, GH = korkeisiin lämpötiloihin. Esim. venttiilinpesät ja pumppujen kotelot.");

/* ============ 13. ALUMIINIT ============ */
Q("alumiini", "Mikä on alumiinin tiheys?",
  ["Noin 2700 kg/m³", "Noin 7850 kg/m³", "Noin 1700 kg/m³", "Noin 4500 kg/m³"],
  "Kevytmetalleiksi kutsutaan metalleja, joiden tiheys on alle 5000 kg/m³.");
Q("alumiini", "Mihin alumiinin hyvä korroosionkestävyys perustuu?",
  ["Ohueen, kovaan oksidikerrokseen (0,01–0,1 µm), joka muodostuu vaurioituessa välittömästi uudelleen", "Kromin muodostamaan passiivikalvoon", "Sinkkipinnoitteeseen", "Alumiinin suureen tiheyteen"],
  "Kosteassa ja kohonneessa lämpötilassa oksidikerros kasvaa nopeammin ja paksummaksi.");
Q("alumiini", "Miksi alumiini sopii nesteytettyjen kaasujen (esim. LNG, −163 °C) säiliöihin?",
  ["Pkk-hilan ansiosta sillä ei ole haurasmurtumataipumusta, ja iskusitkeys säilyy kylmässä", "Se on halvin metalli", "Se muuttuu kylmässä austeniittiseksi", "Sen kimmomoduuli kasvaa kolminkertaiseksi"],
  "Alumiinin lujuus jopa kasvaa lämpötilan laskiessa −200 °C:een asti.");
Q("alumiini", "Miksi alumiinia ei voi karkaista martensiittisesti kuten terästä?",
  ["Sen hila pysyy pkk-rakenteisena kaikissa lämpötiloissa (monoforminen metalli)", "Sen sulamispiste on liian korkea", "Se ei johda lämpöä", "Siinä on liikaa hiiltä"],
  "Alumiinia lujitetaan seostamalla, kylmämuokkaamalla tai erkautuskarkaisemalla.");
Q("alumiini", "Mikä on muokattavien alumiiniseosten 6xxx-sarjan pääseosaine?",
  ["Magnesium ja pii", "Kupari", "Sinkki", "Mangaani"],
  "1xxx ≥ 99 % Al, 2xxx Cu, 3xxx Mn, 4xxx Si, 5xxx Mg, 6xxx Mg+Si, 7xxx Zn, 8xxx muut.");
Q("alumiini", "Mikä on 7xxx-sarjan pääseosaine?",
  ["Sinkki", "Magnesium", "Pii", "Kupari"],
  "Usein seosaineena on myös magnesiumia, ja laadut saadaan karkaistua hyvin lujiksi.");
Q("alumiini", "Mitkä sarjat ovat karkenevia (lämpökäsiteltäviä) alumiiniseoksia?",
  ["2xxx, 6xxx ja 7xxx (sekä osa 8xxx-sarjasta)", "1xxx, 3xxx ja 5xxx", "3xxx, 4xxx ja 5xxx", "Kaikki sarjat"],
  "Karkenemattomien lujuutta voidaan nostaa vain muokkaamalla.");
Q("alumiini", "Mitkä ovat erkautuskarkaisun kolme vaihetta oikeassa järjestyksessä?",
  ["Liuotushehkutus → nopea jäähdytys → vanhentaminen", "Vanhentaminen → liuotushehkutus → jäähdytys", "Austenitointi → sammutus → päästö", "Kylmämuokkaus → rekristallisaatio → jäähdytys"],
  "Liuotushehkutus n. 470–540 °C, nopea jäähdytys (seosaineet jäävät liuokseen), vanhentaminen huoneenlämmössä tai korotetussa lämpötilassa → erkaumat estävät dislokaatioita.");
Q("alumiini", "Mitä toimitustila T6 tarkoittaa?",
  ["Liuotushehkutettu ja keinovanhennettu", "Pehmeäksi hehkutettu", "Kylmämuokattu", "Valmistustila ilman käsittelyä"],
  "F valmistustila, O pehmeäksi hehkutettu, H kylmämuokkauksella lujitettu, W liuotushehkutettu epästabiiliin tilaan, T liuotuskäsitelty (esim. T6).");
Q("alumiini", "Mitä merkinnän EN AW-5052 kirjaimet A ja W tarkoittavat?",
  ["A = alumiini, W = muokattu tuote", "A = anodisoitu, W = hitsattava", "A = valuseos, W = säänkestävä", "A = karkaistu, W = lanka"],
  "Valuseoksissa W:n tilalla on C, esim. EN AC-4200…");
Q("alumiini", "Mikä kuvaa 2xxx-sarjan duralumiineja?",
  ["Erittäin lujia ja karkaistavia, mutta huono korroosionkesto ja hitsattavuus – liitokset niitataan tai liimataan", "Paras korroosionkesto ja hitsattavuus – merialumiini", "Puhdasta alumiinia sähköjohtimiin", "Valuseoksia, joissa on 25 % piitä"],
  "Korroosionkestoa voidaan parantaa pinnoittamalla puhtaalla alumiinilla.");
Q("alumiini", "Mikä kuvaa 5xxx-sarjan merialumiineja?",
  ["Al–Mg-seoksia, joilla on puhdasta alumiinia parempi korroosionkesto ja hyvä hitsautuvuus", "Al–Cu-seoksia, jotka ovat huonosti hitsattavia", "Al–Zn-seoksia, joita käytetään vain ilmailussa", "Valuseoksia, jotka sisältävät litiumia"],
  "Magnesiumpitoisuus 0,5–5,5 %. Mg parantaa lujuutta mutta heikentää muovautuvuutta.");
Q("alumiini", "Miten hitsaus vaikuttaa alumiinirakenteen mitoitukseen?",
  ["Hitsit mitoitetaan pehmeäksi hehkutetun alumiinin lujuusarvoilla", "Hitsaus nostaa lujuutta, joten mitoitus voidaan keventää", "Hitsauksella ei ole vaikutusta lujuuteen", "Hitsatut alumiinirakenteet on aina erkautuskarkaistava uudelleen ennen käyttöä"],
  "Hitsausliitokset heikentävät alumiinin ominaisuuksia aina. Muokkauslujitettu alumiini pehmenee muokkausta edeltäneelle tasolle.");
Q("alumiini", "Kuinka paljon alumiinirakenne joustaa teräkseen verrattuna samalla kuormalla ja geometrialla?",
  ["Noin kolminkertaisesti", "Yhtä paljon", "Puolet vähemmän", "Kymmenkertaisesti"],
  "Alumiinin kimmomoduuli on noin kolmannes teräksen kimmomoduulista.");
Q("alumiini", "Miksi alumiinin hitsauksessa syntyy herkästi muodonmuutoksia?",
  ["Lämpölaajenemiskerroin on n. 2-kertainen ja jähmettymiskutistuma n. 6 % (teräs 3 %)", "Alumiinin sulamispiste on korkeampi kuin teräksen", "Alumiini ei johda lämpöä", "Alumiini on monoforminen"],
  "Muodonmuutoksia vähentävät mm. nopeat hitsausprosessit, pieni lämmöntuonti, esitaivutus, hitsit neutraaliakselille ja taka-askellus.");
Q("alumiini", "Mikä on alumiinin MIG-hitsauksen suurin vedynlähde huokosten kannalta?",
  ["Lisäainelanka, jonka pinnalle kertyy kosteutta", "Argon-suojakaasu", "Perusaineen pii", "Hitsausvirta"],
  "MIG on tässä huonompi kuin TIG, koska ohuemmassa langassa on enemmän kosteutta keräävää pinta-alaa. Oksidikalvo poistetaan ja railot puhdistetaan.");
Q("alumiini", "Millainen halkeilu on lähes poikkeuksetta tyypillistä alumiinin hitsauksessa?",
  ["Kuumahalkeilu jähmettymisen kutistumisjännityksistä", "Vedyn aiheuttama kylmähalkeilu", "Lamellirepeily", "Päästöhauraus"],
  "Halkeamat ovat rakeiden välisiä ja esiintyvät hitsipalon keskellä, reunalla ja lopetuskohdassa.");
Q("alumiini", "Mitä liuoslujittaminen tarkoittaa alumiinin yhteydessä?",
  ["Seosatomit (esim. Mg, Si, Mn) sijoittuvat alumiiniatomien paikoille ja vaikeuttavat dislokaatioiden kulkua", "Alumiini liuotetaan happoon ja saostetaan uudelleen", "Pinta anodisoidaan", "Alumiini muuttuu martensiitiksi"],
  "Lujuus kasvaa, mutta sitkeys heikkenee seostuksen kasvaessa.");
Q("alumiini", "Miten alumiinin hitsauslisäaineet tulee varastoida?",
  ["Alkuperäispakkauksissa, 18–25 °C, suhteellinen kosteus alle 50 % (mieluiten alle 30 %)", "Kylmässä ulkovarastossa", "Avattuina, jotta kosteus haihtuu", "Kosteassa tilassa, jotta oksidikalvo ei kasva"],
  "Yli 12 kk vanhaa lisäainetta ei suositella käytettäväksi.");
Q("alumiini", "Mitä pitää huomioida, kun alumiinia liitetään ruuveilla tai niiteillä?",
  ["Ruuvit ja niitit eivät saa olla liitettävää ainetta epäjalompia (korroosio)", "Ruuvien on oltava aina alumiinia", "Ruuviliitokset ovat alumiinissa kiellettyjä", "Niitit on hitsattava kiinni"],
  "Liimaus on korroosion kannalta hyvä, koska toisiaan koskettavia pintoja ei jää avoimiksi.");
Q("alumiini", "Miksi silumiineilla ja kusiaaleilla on parhaat valuominaisuudet?",
  ["Pii parantaa valuominaisuuksia: jähmettymiskutistuma on vain noin puolet puhtaan alumiinin vastaavasta ja kuumahalkeamaherkkyys on pieni", "Ne sisältävät paljon sinkkiä", "Niiden sulamispiste on yli 1000 °C", "Ne ovat karkenemattomia"],
  "Karkenevia Al–Si–Cu-seoksia kutsutaan karkaistuina gammasilumiiniksi.");
Q("alumiini", "Mikä on argon–helium-suojakaasun vaikutus alumiinin hitsauksessa puhtaaseen argoniin verrattuna?",
  ["Nostaa kaarijännitettä", "Poistaa oksidikalvon kemiallisesti", "Estää kuumahalkeilun kokonaan", "Laskee lämmöntuontia"],
  "Esilämmitys alumiinin hitsauksessa on tyypillisesti 100–120 °C.");

/* ============ 14. MUUT METALLISEOKSET ============ */
Q("muut", "Mikä seuraavista metalleista on kevein (tiheys noin 1,7 g/cm³)?",
  ["Magnesium", "Titaani", "Alumiini", "Sinkki"],
  "Tiheyksiä: Mg ≈ 1,7, Al ≈ 2,7, Ti ≈ 4,5, Zn ≈ 7,1, Fe ≈ 7,9, Cu ja Ni ≈ 8,9 g/cm³.");
Q("muut", "Miksi kuparia, nikkeliä ja alumiinia voidaan käyttää kryogeenisissa säiliöissä, mutta tavallista rakenneterästä ei?",
  ["Pkk-metalleilla ei ole teräksen tapaista sitkeä–hauras-transitiota", "Ne ovat halvempia kuin teräs", "Niiden kimmomoduuli on suurempi kuin teräksen", "Ne eivät johda lämpöä"],
  "Ferriittinen rakenneteräs (tkk) muuttuu kylmässä hauraaksi.");
Q("muut", "Miksi magnesium, sinkki ja α-titaani muovautuvat huoneenlämmössä huonosti?",
  ["Tpt-rakenteessa on vähän liukujärjestelmiä", "Niissä on liikaa hiiltä", "Ne ovat amorfisia", "Niiden sulamispiste on liian korkea"],
  "Muovaus tehdään usein lämpimänä (Mg tyypillisesti 200–400 °C) tai kappaleet valetaan.");
Q("muut", "Miksi titaania voidaan lämpökäsitellä teräksen tapaan, mutta kuparia ei?",
  ["Titaanilla on allotropia (α → β noin 880 °C:ssa), kuparilla ei", "Kupari sulaa lämpökäsittelylämpötilassa", "Titaanissa on hiiltä", "Kupari on liian kovaa"],
  "Cu, Ni, Mg ja Zn eivät karkene martensiittisesti – niitä lujitetaan muokkaamalla, seostamalla tai erkautuskarkaisemalla.");
Q("muut", "Mikä kupariaine sopii vesi- ja lämmitysputkiin, mutta ei sähköjohtimiksi?",
  ["Cu-DHP (fosforideoksidoitu) – fosfori heikentää sähkönjohtavuutta", "Cu-ETP (sähkökupari)", "Cu-OF (hapeton kupari)", "CuBe2 (berylliumkupari)"],
  "Cu-ETP: johtimet ja käämit. Cu-OF: elektroniikka ja tyhjiötekniikka, kestää vetyhaurautta.");
Q("muut", "Mitä merkinnät CW614N ja CuZn39Pb3 tarkoittavat?",
  ["Lastuttava lyijymessinki (muokattu tuote), n. 39 % Zn ja 3 % Pb", "Valettu tinapronssi, 6,14 % Sn", "Kupari-nikkeli, 39 % Ni", "Berylliumkupari, 3 % Be"],
  "CW = muokattu tuote, CC = valu. Lyijyn vuoksi materiaali ei enää sovi juomavesikäyttöön – siirrytään lyijyttömiin messinkeihin (esim. CW724R).");
Q("muut", "Mitä sinkinkato (dezinkifikaatio) tarkoittaa?",
  ["Sinkki liukenee messingistä esim. vedessä, ja jäljelle jää huokoinen, heikko kuparikerros", "Sinkkipinnoite irtoaa teräksestä", "Sinkki höyrystyy hitsauksessa", "Sinkki muuttuu oksidiksi kuumassa"],
  "Sinkinkatoa kestävät messingit merkitään lyhenteellä DZR.");
Q("muut", "Mikä aiheuttaa messingin jännityskorroosiota?",
  ["Ammoniakki tai ammoniumyhdisteet vetojännityksen alaisessa messingissä", "Kloridit ruostumattomassa teräksessä", "Hiilidioksidi kuivassa ilmassa", "Liian alhainen sinkkipitoisuus"],
  "Jännitysten poistohehkutus vähentää riskiä.");
Q("muut", "Mikä kupariseos sopii kipinöimättömiin työkaluihin räjähdysvaarallisissa tiloissa?",
  ["Berylliumkupari (tai alumiinipronssi)", "Lyijymessinki", "Cu-ETP", "Tinapronssi CuSn8"],
  "Berylliumkupari on erkautuskarkaistava ja kupariseoksista lujimpia. Hionta- ja hitsauspöly on vaarallista hengitettynä.");
Q("muut", "Mitä tapahtuu, kun kupari ja alumiini ovat märässä kosketuksessa toisiinsa?",
  ["Epäjalompi alumiini syöpyy (galvaaninen korroosio)", "Kupari syöpyy", "Kumpikaan ei syövy", "Ne hitsautuvat yhteen"],
  "Kupari on alumiinia, sinkkiä ja terästä jalompi.");
Q("muut", "Mikä on yleisin titaaniseos?",
  ["Ti-6Al-4V (Grade 5)", "Grade 2 (kaupallisesti puhdas)", "Ti-10V-2Fe-3Al", "Ti-5Al-2,5Sn"],
  "Ti-6Al-4V on α+β-seos: lämpökäsiteltävä ja luja. Implanteissa käytetään ELI-laatua (Grade 23).");
Q("muut", "Mitkä seosaineet stabiloivat titaanin α-faasia?",
  ["Alumiini, happi ja typpi", "Vanadiini, molybdeeni ja rauta", "Kupari ja sinkki", "Nikkeli ja koboltti"],
  "β-stabilointiaineita ovat vanadiini, molybdeeni, rauta ja kromi.");
Q("muut", "Titaaniputken hitsisauma on värjäytynyt siniseksi. Mitä se kertoo?",
  ["Hitsi on kontaminoitunut – titaani on imenyt happea/typpeä, mikä haurastuttaa", "Hitsi on täydellinen", "Hitsausvirta oli liian pieni, mutta sauma on kunnossa", "Sininen väri on titaanin normaali passiivikalvo"],
  "Kirkas hopea tai vaalea olki on yleensä hyväksyttävä. Titaani imee O, N ja H jo n. 400–500 °C:sta alkaen, joten suojakaasua tarvitaan myös takapuolelle ja jäähtyvälle saumalle.");
Q("muut", "Mitä magnesiumseoksen merkintä AZ91 tarkoittaa?",
  ["Noin 9 % alumiinia (A) ja noin 1 % sinkkiä (Z)", "Noin 91 % alumiinia", "Alumiini-zirkonium, lujuus 91 MPa", "9 % Zn ja 1 % Al"],
  "Muita kirjaimia: M = mangaani, E = harvinaiset maametallit, K = zirkonium, W = yttrium. AZ91 on yleisin painevaluseos.");
Q("muut", "Magnesiumlastut syttyvät palamaan. Miten toimitaan?",
  ["Sammutetaan D-luokan metallipalosammuttimella tai kuivalla hiekalla – ei vettä", "Sammutetaan runsaalla vedellä", "Sammutetaan hiilidioksidisammuttimella ja vedellä", "Annetaan palaa loppuun ilman toimenpiteitä"],
  "Vesi reagoi palavan magnesiumin kanssa ja voi kiihdyttää paloa.");
Q("muut", "Missä lämpötilassa tavalliset AZ-magnesiumseokset alkavat menettää lujuuttaan?",
  ["Noin 120–150 °C:ssa", "Noin 600 °C:ssa", "Noin 400 °C:ssa", "Vasta sulamispisteessä"],
  "Paremman kuumalujuuden seokset sisältävät harvinaisia maametalleja ja yttriumia (esim. WE43).");
Q("muut", "Miten sinkki suojaa terästä naarmun kohdalta, vaikka pinnoite on rikki?",
  ["Sinkki on terästä epäjalompi ja uhrautuu suojaten terästä katodisesti", "Sinkki muodostaa naarmuun uuden maalikalvon", "Sinkki tekee teräksestä ruostumatonta", "Sinkki ei suojaa rikkoutuneesta kohdasta"],
  "Maali suojaa vain niin kauan kuin kalvo on ehjä.");
Q("muut", "Mikä terveysriski liittyy sinkityn teräksen hitsaukseen?",
  ["Sinkkioksidihuurut voivat aiheuttaa sinkkikuumeen (metallikuumeen)", "Sinkki aiheuttaa nikkeliallergiaa", "Sinkki syttyy palamaan kuten magnesium", "Riskiä ei ole"],
  "Torjunta: kohdepoisto, hengityksensuojaus ja tarvittaessa sinkin poisto hitsauskohdasta.");
Q("muut", "Miksi sinkkiseoksia (esim. Zamak) ei käytetä jatkuvasti kuormitetuissa kantavissa osissa?",
  ["Ne viruvat jo huoneenlämmössä pitkäaikaisessa kuormituksessa", "Ne ovat liian raskaita", "Niitä ei voi valaa", "Ne ovat liian kovia"],
  "Sinkin matala sulamispiste (n. 420 °C) tekee siitä kuitenkin erinomaisen painevalumateriaalin.");
Q("muut", "Mikä lujittaa nikkelisuperseoksia korkeissa lämpötiloissa?",
  ["γ′-erkaumat Ni₃(Al,Ti), jotka estävät dislokaatioiden liikettä", "Martensiitti", "Grafiittipallot", "Sementiitti"],
  "Inconel 718 lujittuu pääosin γ″-erkaumilla (Ni₃Nb).");
Q("muut", "Miksi kuumimmat turbiinin siivet valetaan yksikiteisinä?",
  ["Raerajat ovat virumisessa heikko kohta – yksikiteisessä siivessä niitä ei ole", "Yksikiteinen valu on halvin menetelmä", "Yksikiteinen siipi on kevyempi", "Raerajat estävät jäähdytyksen"],
  "Vaihtoehtona suunnatusti jähmettyneet siivet, joissa rakeet ovat kuormituksen suuntaisia.");
Q("muut", "Mihin Invaria (Fe–36Ni) käytetään?",
  ["Kohteisiin, joissa tarvitaan mittapysyvyyttä lämpötilan muuttuessa", "Kipinöimättömiin työkaluihin", "Sähköjohtimiin", "Painevaluihin"],
  "Esim. mittalaitteet, LNG-säiliöiden kalvot ja tarkkuuslaitteet.");
Q("muut", "Mikä on metallien kierrätyksen suurin haaste?",
  ["Seosaineet ja epäpuhtaudet – sekaisin sulatettu romu ei täytä tarkkojen seosten koostumusvaatimuksia", "Metallien ominaisuudet heikkenevät aina kierrätyksessä", "Metalleja ei voi sulattaa uudelleen", "Kierrätys on aina energiankulutukseltaan raskaampaa kuin neitseellinen tuotanto"],
  "Metallit voidaan pääosin kierrättää ominaisuuksien heikkenemättä, kunhan lajittelu onnistuu.");
Q("muut", "Mitä elinkaariajattelu tarkoittaa kevyiden metallien (titaani, magnesium) valinnassa?",
  ["Käytön aikainen polttoainesäästö punnitaan energiaintensiivistä valmistusta ja kierrätystä vastaan koko elinkaaren yli", "Valitaan aina kevein materiaali", "Huomioidaan vain valmistusvaiheen päästöt", "Huomioidaan vain kierrätettävyys"],
  "Kokonaisvaikutus arvioidaan: valmistus, käyttö ja kierrätys.");
Q("muut", "Mikä materiaali sopii parhaiten sähkökeskuksen virtakiskoon?",
  ["Cu-ETP (sähkökupari)", "Ti-6Al-4V", "AZ91", "Inconel 625"],
  "Kuparin tärkein ominaisuus on erinomainen sähkönjohtavuus. Hehkutettu puhdas kupari on IACS-asteikon vertailukohta (100 % IACS).");
Q("muut", "Mikä materiaali sopii merivesiputkistoihin ja lauhduttimiin?",
  ["Kupari-nikkeli, esim. CuNi10Fe1Mn", "Lyijymessinki CuZn39Pb3", "Magnesium AZ91", "Zamak 3"],
  "CuNi: erinomainen merivedenkesto ja vähäinen biofouling. Myös alumiinipronssi, titaani ja Monel kestävät merivettä.");
