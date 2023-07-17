import { TagColor } from "../../../../../components";

export const ActionColor = (name: string): TagColor => {
  let color = TagColor.None;

  if (name === 'store' || name === 'transfer' || name === 'deposit' || name === 'update') {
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
  if (name === 'clr') {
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

// function renderItemTrx(trx){
//   var draw = []
//   for (let obj in trx.data) {
//     if (obj === '$$typeof'){
//       return trx.data;
//     }
//     if (typeof trx.data[obj] != 'object'){
//       draw.push(
//         <React.Fragment key={'s_'+draw.length}>
//           <b>{obj}:</b> {trx.data[obj]}<Divider type="horisontal" />
//       </React.Fragment>
//     );
//     }else{
//       try{
//         draw.push(
//           <React.Fragment key={'s_'+draw.length}>
//           <Divider orientation="left" plain="true">{obj}</Divider>
//           </React.Fragment>
//       );
//         if(trx.data[obj].length){
//           for (const it in trx.data[obj]) {
//             draw = renderSubItemTrx(trx.data[obj][it], draw, 15)
//           }
//         }else{
//           draw = renderSubItemTrx(trx.data[obj], draw, 15)
//         }
//       }catch(e){}
//     }
//   }
//   return draw
// }
// function renderSubItemTrx(data, draw, margin){
//   if(typeof data != 'object'){
//     draw.push(
//       <React.Fragment key={'ss_'+draw.length}>
//       <div style={{ marginLeft: margin+"px" }}>
//     <b>{data}</b>
//     </div>
//     </React.Fragment>
//   );
//   }else{
//     for (var [name, value] of Object.entries(data)) {
//       if (typeof value[name] != 'object'){
//         if(typeof value == 'boolean'){
//           if(value){ value = 'true'}
//           else{ value = 'false'}
//         }
//         if(typeof value != 'object'){
//           draw.push(
//             <React.Fragment key={'sss_'+draw.length}>
//             <div key={'ssd_'+draw.length} style={{ marginLeft: margin+"px" }}>
//           <b>{name}:</b> {value}<></>
//           </div>
//           </React.Fragment>
//         );
//         }else{
//           draw.push(
//             <React.Fragment key={'sss_'+draw.length}>
//             <Divider orientation="left" plain="true">{name}</Divider>
//             </React.Fragment>
//         );
//           if(value.length){
//             for (const it in value) {
//               draw = renderSubItemTrx(value[it], draw, margin+15)
//             }
//           }else{
//             draw = renderSubItemTrx(value, draw, margin+15)
//           }
//         }
//       }else{
//         draw.push(
//           <React.Fragment key={'sss_'+draw.length}>
//           <Divider orientation="left" plain="true">{name}</Divider>
//           </React.Fragment>
//       );
//         if(value.length){
//           for (const it in value) {
//             draw = renderSubItemTrx(value[it], draw, margin+15)
//           }
//         }else{
//           draw = renderSubItemTrx(value, draw, margin+15)
//         }
//       }
//     }
//   }
//   return draw
// }
//
// let kkey = 0;
// export const TrxListItem = (trxs, forceUpdate) => {
//   return trxs.map(trx => {
//     kkey++;
//     if(trx.tag_color){
//       return( trx )
//     }
//     trx.trxid = trx.tx.substring(0,10);
//     trx.tag_color = TrxActionColor(trx);
//     if(trx.name === 'transfer' && trx.data.from && trx.data.to && trx.data.quantity){
//       var tt = trx.account+':'+trx.name+' '+trx.data.from+' → '+trx.data.to;
//       trx.data = <React.Fragment key={kkey}>
//       <b><Link onClick={forceUpdate} to={'/account/' + trx.data.from}>{trx.data.from}</Link></b> → <b><Link onClick={forceUpdate} to={'/account/' + trx.data.to}>{trx.data.to}</Link></b>
//       <Divider type="vertical" />
//       <Tooltip placement="topLeft" title={tt} color="#108ee9" arrowPointAtCenter>
//       <Tag>{trx.data.quantity}</Tag>
//       </Tooltip>
//       <Divider type="vertical" />
//         <b>{trx.data.memo}</b>
//         </React.Fragment>
//     }else if(trx.name === 'depositlp' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.contract && trx.data.ticker && trx.data.shares){
//       trx.data = <React.Fragment key={kkey}>
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>ticker:</b> {trx.data.ticker}
//       <Divider type="vertical" />
//         <b>shares:</b> <Tag>{trx.data.shares}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'pool' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.contract && trx.data.token && trx.data.market && trx.data.shares){
//       trx.data = <React.Fragment key={kkey}>
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>token:</b> <Tag>{trx.data.token}</Tag>
//       <Divider type="vertical" />
//         <b>market:</b> <Tag>{trx.data.market}</Tag>
//       <Divider type="vertical" />
//         <b>shares:</b> <Tag>{trx.data.shares}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'lppool' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.account && trx.data.contract && trx.data.ticker && trx.data.quantity){
//       trx.data = <React.Fragment key={kkey}>
//         <b>account:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.account}>{trx.data.account}</Link><br></br>
//       <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link><br></br>
//       <b>ticker:</b> {trx.data.ticker}<br></br>
//       <b>quantity:</b> <Tag>{trx.data.quantity}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'exchange' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.contract && trx.data.target && trx.data.from && trx.data.to){
//       trx.data = <React.Fragment key={kkey}>
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link><br></br>
//       <b>target:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.target}>{trx.data.target}</Link><br></br>
//       <b>from:</b> <Tag>{trx.data.from}</Tag><br></br>
//       <b>to:</b> <Tag>{trx.data.to}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'create' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.account && trx.data.contract && trx.data.ticker && trx.data.price){
//       trx.data = <React.Fragment key={kkey}>
//         <b>account:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.account}>{trx.data.account}</Link><br></br>
//       <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>ticker:</b> {trx.data.ticker}
//       <Divider type="vertical" />
//         <b>price:</b> <Tag>{trx.data.price}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'deposit' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.account && trx.data.contract && trx.data.market){
//       if(trx.data.lp){ trx.data.lp = 'true'; }
//       else{ trx.data.lp = 'false'; }
//       trx.data = <React.Fragment key={kkey}>
//         <b>account:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.account}>{trx.data.account}</Link><br></br>
//       <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>market:</b> <Tag>{trx.data.market}</Tag>
//       <Divider type="vertical" />
//         <b>lp:</b> <Tag>{trx.data.lp}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'fee' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.contract && trx.data.quantity){
//       trx.data = <React.Fragment key={kkey}>
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'close' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.contract && trx.data.token && trx.data.market){
//       trx.data = <React.Fragment key={kkey}>
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>token:</b> <Tag color={trx.tag_color}>{trx.data.token}</Tag>
//       <b>market:</b> <Tag color={trx.tag_color}>{trx.data.market}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'tokenback' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.account && trx.data.contract && trx.data.quantity){
//       trx.data = <React.Fragment key={kkey}>
//         <b>account:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.account}>{trx.data.account}</Link>
//       <Divider type="vertical" />
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'withdraw' && (trx.account === 'coffe.dex' || trx.account === 'coffedextest') && trx.data.account && trx.data.timestamp){
//       trx.data = <React.Fragment key={kkey}>
//         <b>account:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.account}>{trx.data.account}</Link>
//       <Divider type="vertical" />
//         <b>timestamp:</b> {trx.data.timestamp}
//       </React.Fragment>
//     }else if((trx.name === 'fee' || trx.name === 'getfee') && trx.data.issuer && trx.data.from && trx.data.quantity){
//       trx.data = <React.Fragment key={kkey}>
//         <b>issuer:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.issuer}>{trx.data.issuer}</Link><br></br>
//       <b>from:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.from}>{trx.data.from}</Link><br></br>
//       <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag><br></br>
//       <b>memo:</b> {trx.data.memo}
//       </React.Fragment>
//     }else if(trx.name === 'delegatebw' && trx.data.amount && trx.data.stake_cpu_quantity >= 0 && trx.data.stake_net_quantity >= 0 && trx.data.from && trx.data.receiver ){
//       if(trx.data.transfer){ trx.data.transfer = 'true'; }
//       else{ trx.data.transfer = 'false'; }
//       trx.data = <React.Fragment key={kkey}>
//         <b>amount:</b> <Tag color={trx.tag_color}>{trx.data.amount}</Tag>
//       <b>CPU:</b> <Tag color={trx.tag_color}>{trx.data.stake_cpu_quantity}</Tag>
//       <b>NET:</b> <Tag color={trx.tag_color}>{trx.data.stake_net_quantity}</Tag><br></br>
//       <b><Link onClick={forceUpdate} to={'/account/' + trx.data.from}>{trx.data.from}</Link></b> → <b><Link onClick={forceUpdate} to={'/account/' + trx.data.receiver}>{trx.data.receiver}</Link></b>
//       <Divider type="vertical" />
//         <b>transfer:</b> <Tag>{trx.data.transfer}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'buyram' && trx.data.quant && trx.data.payer && trx.data.receiver ){
//       trx.data = <React.Fragment key={kkey}>
//       <b><Link onClick={forceUpdate} to={'/account/' + trx.data.payer}>{trx.data.payer}</Link></b> → <b><Link onClick={forceUpdate} to={'/account/' + trx.data.receiver}>{trx.data.receiver}</Link></b>
//       <Divider type="vertical" />
//       <Tag color={trx.tag_color}>{trx.data.quant}</Tag>
//         </React.Fragment>
//     }else if(trx.name === 'buyrambytes' && trx.data.bytes && trx.data.payer && trx.data.receiver ){
//       trx.data = <React.Fragment key={kkey}>
//       <b><Link onClick={forceUpdate} to={'/account/' + trx.data.payer}>{trx.data.payer}</Link></b> → <b><Link onClick={forceUpdate} to={'/account/' + trx.data.receiver}>{trx.data.receiver}</Link></b>
//       <Divider type="vertical" />
//       <Tag color={trx.tag_color}>{trx.data.bytes}</Tag>
//         </React.Fragment>
//     }else if(trx.name === 'claimrewards' && trx.data.owner ){
//       trx.data = <React.Fragment key={kkey}>
//         <b>owner:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.owner}>{trx.data.owner}</Link>
//       </React.Fragment>
//     }else if(trx.name === 'swapout' && trx.data.from && trx.data.to && trx.data.quantity && trx.data.network){
//       trx.data = <React.Fragment key={kkey}>
//         <b>from:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.from}>{trx.data.from}</Link><br></br>
//       <b>to:</b> {trx.data.to}<br></br>
//       <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag> <b>network:</b> <Tag>{trx.data.network}</Tag><br></br>
//       <b>memo:</b> {trx.data.memo}
//       </React.Fragment>
//     }else if(trx.name === 'swapin' && trx.data.to && trx.data.quantity){
//       trx.data = <React.Fragment key={kkey}>
//         <b>to:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.to}>{trx.data.to}</Link>
//       <Divider type="vertical" />
//         <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag><br></br>
//       <b>memo:</b> {trx.data.memo}
//       </React.Fragment>
//     }else if(trx.name === 'swapin' && trx.data.to && trx.data.quantity && trx.data.network){
//       trx.data = <React.Fragment key={kkey}>
//         <b>to:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.to}>{trx.data.to}</Link>
//       <Divider type="vertical" />
//         <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag><br></br>
//       <b>network:</b> {trx.data.network}<br></br>
//       <b>memo:</b> {trx.data.memo}
//       </React.Fragment>
//     }else if(trx.name === 'issue' && trx.data.to && trx.data.quantity){
//       trx.data = <React.Fragment key={kkey}>
//         <b>to:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.to}>{trx.data.to}</Link>
//       <Divider type="vertical" />
//         <b>quantity:</b> <Tag color={trx.tag_color}>{trx.data.quantity}</Tag><br></br>
//       <b>memo:</b> {trx.data.memo}
//       </React.Fragment>
//     }else if(trx.name === 'update' && trx.account === 'swap.price' && trx.data.contract && trx.data.price){
//       trx.data = <React.Fragment key={kkey}>
//         <b>contract:</b> <Link onClick={forceUpdate} to={'/account/' + trx.data.contract}>{trx.data.contract}</Link>
//       <Divider type="vertical" />
//         <b>price:</b> <Tag color={trx.tag_color}>{trx.data.price}</Tag>
//       </React.Fragment>
//     }else if(trx.name === 'store' && trx.data.base64){
//       trx.data = <React.Fragment key={kkey}>
//         <b>base64:</b> <img alt="base64 store" style={{maxHeight: 192}} src={ 'data:image/png;base64, '+trx.data.base64 }/>
//       </React.Fragment>
//     }else{
//       trx.data = <React.Fragment key={kkey}>
//         {
//           renderItemTrx(trx)
//         }
//         </React.Fragment>
//     }
//     return( trx )
//   });
// };
