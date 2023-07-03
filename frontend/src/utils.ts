import { FDate } from "library/FDate";

export const formatter = FDate.makeFormatter(import.meta.env.REACT_APP_DATE_FORMAT ?? 'YYYY-MM-DD hh:mm');
