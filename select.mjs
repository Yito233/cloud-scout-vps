import {readFileSync} from 'node:fs';import {fileURLToPath} from 'node:url';
const data=JSON.parse(readFileSync(new URL('./offers.json',import.meta.url),'utf8'));
export function select(query={},offers=data.offers){
 const {currency,maxMonthly,maxInitial,maxRenewal,maxTerm,minRam=0,minVcpu=0,region,ipv4=false,allowStarting=false,limit=10}=query;
 if(currency!==undefined&&!['USD','EUR'].includes(currency))throw Error('currency must be USD or EUR');
 const money=[maxMonthly,maxInitial,maxRenewal];
 if(money.some(v=>v!==undefined)&&!currency)throw Error('Specify currency for monetary ceilings');
 for(const v of [...money,maxTerm,minRam,minVcpu])if(v!==undefined&&(!Number.isFinite(v)||v<0))throw Error('Invalid numeric constraint');
 if(!Number.isInteger(limit)||limit<1||limit>100)throw Error('limit must be 1–100');
 const ok=(v,cap)=>cap===undefined||(v!==null&&Number.isFinite(v)&&v<=cap);
 const matches=offers.filter(r=>(!currency||r.currency===currency)&&(!region||r.regions.includes(region))&&r.ram>=minRam&&r.vcpu>=minVcpu&&(!ipv4||['included','included_ipv4','default_public_ipv4'].includes(r.ipv4))&&(allowStarting||r.price_basis!=='from_price')&&ok(r.monthly_base,maxMonthly)&&ok(r.known_initial_base,maxInitial)&&ok(r.known_renewal_monthly,maxRenewal)&&ok(r.commitment_months,maxTerm));
 // Do not imply one currency is cheaper than another. Group by currency if unspecified.
 matches.sort((a,b)=>a.currency.localeCompare(b.currency)||a.monthly_base-b.monthly_base||a.id.localeCompare(b.id));
 return {snapshot_utc:data.snapshot_utc,matched_count:matches.length,warning:'Candidate prices only; recheck merchant price, capacity, tax, IP, egress, renewal and term. The human completes any purchase. No affiliate tracking.',results:matches.slice(0,limit)};
}
const keys={'--currency':'currency','--max-monthly':'maxMonthly','--max-initial':'maxInitial','--max-renewal':'maxRenewal','--max-term':'maxTerm','--min-ram':'minRam','--min-vcpu':'minVcpu','--region':'region','--limit':'limit'};
function parse(args){let q={};for(let i=0;i<args.length;i++){let a=args[i];if(a==='--ipv4'){q.ipv4=true;continue}if(a==='--allow-starting'){q.allowStarting=true;continue}if(!(a in keys)||i+1===args.length)throw Error('Unknown or incomplete flag: '+a);let k=keys[a],v=args[++i];if(k==='currency'||k==='region')q[k]=v;else{if(!/^\d+(\.\d+)?$/.test(v))throw Error('Invalid value for '+a);q[k]=Number(v)}}return q}
if(process.argv[1]&&fileURLToPath(import.meta.url)===fileURLToPath(new URL('file:///'+process.argv[1].replaceAll('\\','/')))){try{console.log(JSON.stringify(select(parse(process.argv.slice(2))),null,2))}catch(e){console.error(e.message);process.exitCode=2}}
