#!/usr/bin/env bash
set -eu
npm run lib
temp=$(mktemp -d)
mkdir "$temp/package" "$temp/app"
cp -r dist package.json "$temp/package"
cd "$temp/package"
npm pkg delete scripts
npm version 1.0.0-rc.1 --no-git-tag-version
npm pack --silent
npm version 1.0.0 --no-git-tag-version
npm pack --silent
cd "$temp/app"
echo '{"name":"smoke","private":true,"type":"module"}' > package.json
npm install --no-audit --no-fund react@18.3.1 react-dom@18.3.1 ../package/*rc.1.tgz
cat > smoke.mjs <<'JS'
import {Button, RecordList} from '@unownone/destiny'
import {createElement as h} from 'react'
import {renderToString} from 'react-dom/server'
import assert from 'node:assert/strict'
import fs from 'node:fs'
assert.match(fs.readFileSync(new URL(import.meta.resolve('@unownone/destiny/style.css')),'utf8'),/@scope \(.destiny\)/)
assert.match(renderToString(h(Button,null,'Apply')),/>Apply</)
assert.match(renderToString(h(RecordList,{label:'Roles',records:[{id:'1',title:'Engineer'}],selected:'1'})),/aria-pressed="true"/)
JS
node smoke.mjs
npm ls @unownone/destiny
npm install --no-audit --no-fund ../package/*-1.0.0.tgz
node smoke.mjs
npm ls @unownone/destiny
echo "Verified in $temp/app"
