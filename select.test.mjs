import test from 'node:test';import assert from 'node:assert/strict';import {select} from './select.mjs';
const ids=q=>select({...q,limit:100}).results.map(x=>x.id).sort();
test('37 unique offers and 11 providers',()=>{const r=select({limit:100,allowStarting:true});assert.equal(r.matched_count,37);assert.equal(new Set(r.results.map(x=>x.id)).size,37);assert.equal(new Set(r.results.map(x=>x.provider)).size,11);});
test('USD low price, upfront term and IPv4',()=>{assert.deepEqual(ids({currency:'USD',maxMonthly:3,maxTerm:12,minRam:1,ipv4:true}),['cc-1','rn-1','rn-2']);assert.deepEqual(ids({currency:'USD',maxMonthly:3,maxInitial:25,maxTerm:12,minRam:1,ipv4:true}),['rn-1']);assert.deepEqual(ids({currency:'USD',maxMonthly:3,maxTerm:1,minRam:1,ipv4:true}),[]);});
test('unknown renewal and upfront excluded',()=>{assert.deepEqual(ids({currency:'EUR',maxMonthly:10,maxTerm:1,maxRenewal:10,maxInitial:10}),['t4-2m']);});
test('strict currency and unknown availability',()=>{assert.throws(()=>select({maxMonthly:5}));assert.throws(()=>select({currency:'USD',maxInitial:-1}));assert(select({limit:100}).results.every(x=>x.checkout_total===null&&x.availability===null));});
test('exclude starting price by default',()=>{assert(!ids({currency:'USD'}).includes('ovh-vps1'));assert(ids({currency:'USD',allowStarting:true}).includes('ovh-vps1'));});
