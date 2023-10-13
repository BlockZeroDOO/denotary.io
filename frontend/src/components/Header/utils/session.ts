export function make_session() {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789!?@%';
  const charactersLength = characters.length;
  for (let i = 0; i < 24; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}
