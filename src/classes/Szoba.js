export default class Szoba {
    #szam;
    #tipus;
    #ferohely;
    #ar;

    constructor(szam, tipus, ferohely, ar) {
        this.setSzam(szam);
        this.setTipus(tipus);
        this.setFerohely(ferohely);
        this.setAr(ar);
    }

    setSzam(szam) {
        this.#szam = szam;
    }

    setTipus(tipus) {
        this.#tipus = tipus;
    }

    setFerohely(ferohely) {
        this.#ferohely = ferohely;
    }

    setAr(ar) {
        this.#ar = ar;
    }

    getSzam() {
        return this.#szam;
    }

    getTipus() {
        return this.#tipus;
    }

    getFerohely() {
        return this.#ferohely;
    }

    getAr() {
        return this.#ar;
    }
}
