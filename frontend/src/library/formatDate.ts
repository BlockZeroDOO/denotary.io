import { format } from "date-fns";
import { IBlock, IInfo } from "../api/getInfo";

export const formatDate = (date: string, formatString: string) => {
  const newDate = new Date(`${date}Z`)

  try {
    return format(newDate, formatString)
  } catch (e) {
    console.log(e, date)
  }
}

export const formatDateCatchError = (date: string, formatString: string, info: IInfo) => {
  const newDate = new Date(`${date}Z`)

  try {
    return format(newDate, formatString)
  } catch (e) {
    console.log('error', info)
  }
}
