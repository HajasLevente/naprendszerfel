export interface Bolygo {
    bolygo_id: number;
    neve: string;
    tipus_id: number;
    tipus_neve?: string;
    tomeg: number;
    egyenlitori_sugar: number;
    holdak_szama: number;
    nap_tavolsag: number;
    fold_tavolsag: number;
    leiras: string;
    url?: string;
}

export interface BolygoTipus {
    tipus_id: number;
    tipus_neve: string;
}

export interface UjBolygoInput {
    neve: string;
    tipus_id: number;
    tomeg: number;
    egyenlitori_sugar: number;
    holdak_szama: number;
    nap_tavolsag: number;
    fold_tavolsag: number;
    leiras: string;
    url?: string;
}