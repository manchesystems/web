import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const landing=readFileSync('index.html','utf8'), workspace=readFileSync('workspace.html','utf8');
for(const [name,html] of [['landing',landing],['workspace',workspace]]){
  assert.match(html,/<meta[^>]+name=["']viewport["']/i);
  assert.doesNotMatch(html,/<style(?:\s|>)/i);
  const css=[...html.matchAll(/<link rel="stylesheet" href="(src\/styles\/[^"]+)">/g)].map(m=>m[1]);
  const js=[...html.matchAll(/<script src="(src\/scripts\/[^"]+)"><\/script>/g)].map(m=>m[1]);
  assert.equal(css.length,name==='landing'?9:1);
  assert.equal(js.length,name==='landing'?3:2);
  for(const path of [...css,...js]) assert.ok(existsSync(path),'Missing asset '+path);
  assert.match(readFileSync(css[0],'utf8'),/@media/);
  assert.ok(js[0].endsWith('-theme.js'));
  assert.ok(js[1].endsWith('-app.js'));
  if(name==='landing'){assert.ok(js[2].endsWith('token-ca.js'));assert.match(html,/id="manche-ca"/);}
  for(const path of js)execFileSync(process.execPath,['--check',path],{stdio:'inherit'});
}
for(const name of ['intake','context','agents','docs','connections','security']){
  const css=readFileSync('src/styles/'+name+'.css','utf8');
  assert.ok(css.includes('@scope (svg.sf-'+name+')'),'Missing SVG scope '+name);
}
const ids=new Set([...landing.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]));
for(const [,href] of landing.matchAll(/href="#([^"]+)"/g))assert.ok(ids.has(href),'Missing anchor '+href);
const workspaceApp=readFileSync('src/scripts/workspace-app.js','utf8');
for(const [,href] of landing.matchAll(/href="(workspace\.html[^"]*)"/g)){assert.ok(existsSync('workspace.html'));const hash=href.split('#')[1];if(hash)assert.ok(['graph','signal','lab','record','dev'].includes(hash)&&workspaceApp.includes('"'+hash+'"'),'Missing view '+hash);}
assert.equal(readFileSync('CNAME','utf8').trim(),'manchesystems.pro');
assert.ok(existsSync('LICENSE.md'));
assert.ok(existsSync('assets/banner.svg'));
console.log('Static landing/workspace, extracted CSS/JS, JS syntax, SVG scopes, routes, CNAME and license checks passed.');
