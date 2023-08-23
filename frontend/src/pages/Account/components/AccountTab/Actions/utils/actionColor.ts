import { TagColor } from "../../../../../../components";

export const actionColor = (name: string): TagColor => {
  let color = TagColor.None;

  if (name === 'store' || name === 'transfer' || name === 'deposit') {
    color = TagColor.BlueInverse;
  }
  if (name === 'fee' || name === 'getfee') {
    color = TagColor.Gold
  }
  if (name === 'claim' || name === 'stake') {
    color = TagColor.Geekblue
  }
  if (name === 'withdraw' || name === 'tokenback' || name === 'depositlp' || name === 'pool' || name === 'close' || name === 'lppool' || name === 'exchange' || name === 'create' || name === 'deposit' || name === 'withdraw') {
    color = TagColor.Purple
  }
  if (name === 'clr' || name === 'update') {
    color = TagColor.Red
  }
  if (name === 'newaccount') {
    color = TagColor.Lime
  }
  if (name === 'buyram' || name === 'buyrambytes' || name === 'delegatebw' || name === 'claimrewards' || name === 'voteproducer' || name === 'sellram' || name === 'withdraw' || name === 'updateauth' || name === 'voteproducer' || name === 'unregprod' || name === 'undelegatebw') {
    color = TagColor.Lightgreen
  }
  if (name === 'swapin' || name === 'issue') {
    color = TagColor.Darkgreen
  }
  if (name === 'swapout') {
    color = TagColor.Blue
  }

  return color;
};
