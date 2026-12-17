import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const landing=readFileSync('index.html','utf8'), workspace=readFileSync('workspace.html','utf8');
for(const html of [landing,workspace]){assert.match(html,/<meta[^>]+name=["']viewport["']/i);assert.match(html,/@media/);}
const ids=new Set([...landing.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]));
for(const [,href] of landing.matchAll(/href="#([^"]+)"/g))assert.ok(ids.has(href),'Missing anchor '+href);
for(const [,href] of landing.matchAll(/href="(workspace\.html[^"]*)"/g)){assert.ok(existsSync('workspace.html'));const hash=href.split('#')[1];if(hash)assert.ok(['graph','signal','lab','record','dev'].includes(hash)&&workspace.includes('"'+hash+'"'),'Missing view '+hash);}
assert.equal(readFileSync('CNAME','utf8').trim(),'manchesystems.pro');
assert.ok(existsSync('LICENSE.md'));
assert.ok(existsSync('assets/banner.svg'));
console.log('Static landing/workspace, routes, CNAME, license and banner checks passed.');
