import rosetta from "rosetta";
import ru from "./ru.json";
import en from "./en.json";

export const i18n = new rosetta({ en, ru });

const mylangs = ['en', 'ru'];

const short = (str) => str.split('-')[0];

const needle = str => mylangs.includes(short(str));

const lang = navigator.languages.find(needle) || 'ru';

i18n.locale(short(lang));
