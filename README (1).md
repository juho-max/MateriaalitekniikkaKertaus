# Materiaalitekniikka – kertausvisa

Selaimessa toimiva monivalintavisa SeAMKin Materiaalitekniikka-opintojakson kertaukseen. 279 kysymystä 14 aiheesta.

## Käyttö luokassa (esitystila)

Esitystila on oletuksena päällä. Teksti on isoa, ja vaihtoehdot on merkitty kirjaimilla A–D.

- Kysy luokalta vastaus ja klikkaa luokan valitsemaa vaihtoehtoa (tai paina A–D). Visa näyttää, oliko vastaus oikein, ja kertoo selityksen.
- **Näytä vastaus** (välilyönti) paljastaa oikean vastauksen ilman, että valitset mitään.
- Enter tai → siirtyy seuraavaan kysymykseen, F avaa koko näytön.

Kun esitystilan valinnan poistaa, visaa voi käyttää itsenäiseen kertaukseen.

## Tiedostot

- `index.html` – visan käyttöliittymä
- `kysymykset.js` – kaikki kysymykset ja aiheet

## Julkaisu GitHub Pagesissa

1. Lataa molemmat tiedostot repositorion juureen.
2. Avaa repositoriossa **Settings → Pages**.
3. Valitse kohtaan *Source* **Deploy from a branch**, haaraksi `main` ja kansioksi `/ (root)`.
4. Visa löytyy hetken kuluttua osoitteesta `https://<käyttäjänimi>.github.io/<repositorio>/`.

## Kysymysten muokkaus

Kysymykset ovat tiedostossa `kysymykset.js` muodossa:

```js
Q("aihe-id", "Kysymys?",
  ["OIKEA vastaus", "väärä", "väärä", "väärä"],
  "Selitys, joka näytetään vastauksen jälkeen.");
```

Oikea vastaus kirjoitetaan aina ensimmäiseksi – visa sekoittaa vaihtoehtojen järjestyksen. Aiheiden tunnukset ja nimet ovat `AIHEET`-listassa tiedoston alussa.
