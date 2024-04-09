let socket: WebSocket | null = null

export const setSocket = (s: WebSocket) => {
  socket = s
}

export const getSocket = () => {
  return socket
}
