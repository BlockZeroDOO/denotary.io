export function make_session() {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789!?@%';
  const charactersLength = characters.length;
  for (let i = 0; i < 24; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

export function auth(desktop: any, sessionId: string, sendMessage: any) {
  const data = { req: true, session: sessionId, action: 'auth' };

  if (desktop) {
    sendMessage(JSON.stringify(data), { binary: false });
  } else {
    window.postMessage(data, '*');
  }
}

export function transaction(desktop: any, formData: any, sessionId: string, sendMessage: any) {
  const data = { req: true, session: sessionId, action: 'transaction', data: formData };

  if (desktop) {
    sendMessage(JSON.stringify(data), { binary: false });
  } else {
    window.postMessage(data, '*');
  }
}
