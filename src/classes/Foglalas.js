export default class Foglalas {
    #id;
    #vendegNev;
    #szobaSzam;
    #erkezes;
    #tavozas;
    #vendegek;

    constructor(id, vendegNev, szobaSzam, erkezes, tavozas, vendegek) {
        this.setId(id);
        this.setVendegNev(vendegNev);
        this.setSzobaSzam(szobaSzam);
        this.setErkezes(erkezes);
        this.setTavozas(tavozas);
        this.setVendegek(vendegek);
    }

    setId(id) {
        this.#id = id;
    }

    setVendegNev(vendegNev) {
        this.#vendegNev = vendegNev;
    }

    setSzobaSzam(szobaSzam) {
        this.#szobaSzam = szobaSzam;
    }

    setErkezes(erkezes) {
        this.#erkezes = erkezes;
    }

    setTavozas(tavozas) {
        this.#tavozas = tavozas;
    }

    setVendegek(vendegek) {
        this.#vendegek = vendegek;
    }

    getId() {
        return this.#id;
    }

    getVendegNev() {
        return this.#vendegNev;
    }

    getSzobaSzam() {
        return this.#szobaSzam;
    }

    getErkezes() {
        return this.#erkezes;
    }

    getTavozas() {
        return this.#tavozas;
    }

    getVendegek() {
        return this.#vendegek;
    }

    atfed(erkezes, tavozas) {
        return erkezes < this.#tavozas && tavozas > this.#erkezes;
    }

    getAdatok() {
        return {
            id: this.#id,
            vendegNev: this.#vendegNev,
            szobaSzam: this.#szobaSzam,
            erkezes: this.#erkezes,
            tavozas: this.#tavozas,
            vendegek: this.#vendegek
        };
    }

    static fromObject(o) {
        return new Foglalas(o.id, o.vendegNev, o.szobaSzam, o.erkezes, o.tavozas, Number(o.vendegek));
    }
}
