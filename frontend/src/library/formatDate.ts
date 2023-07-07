import { format } from "date-fns";

export const formatDate = (date: string, formatString: string) => {
  const newDate = new Date(`${date}Z`)

  try {
    return format(newDate, formatString)
  } catch (e) {
    console.log(e, date)
  }
}
