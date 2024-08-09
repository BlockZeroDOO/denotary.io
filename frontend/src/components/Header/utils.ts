export const makeTimer = (timer: number) => {
  let timestamp = timer

  const minutes = Math.floor(timestamp / 60) % 60
  timestamp -= minutes * 60
  const seconds = timestamp % 60

  let final = ''
  final += `${("0" + minutes).slice(-2)}:${("0" + seconds).slice(-2)}`
  return final
}
