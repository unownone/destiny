#!/usr/bin/env bash
set -eu
npm run lib
temp=$(mktemp -d)
mkdir "$temp/package" "$temp/app"
cp -r dist package.json "$temp/package"
cp consumer.tsx "$temp/app/"
compiler="$PWD/node_modules/.bin/tsc"
check_types() {
  "$compiler" --strict --noEmit --noUncheckedSideEffectImports --jsx react-jsx --target ES2022 --module NodeNext consumer.tsx
}
cd "$temp/package"
npm pkg delete scripts
npm version 1.0.0-rc.1 --no-git-tag-version
npm pack --silent
npm version 1.0.0 --no-git-tag-version
npm pack --silent
cd "$temp/app"
echo '{"name":"smoke","private":true,"type":"module"}' > package.json
npm install --no-audit --no-fund react@18.3.1 react-dom@18.3.1 @types/react@18 @types/react-dom@18 ../package/*rc.1.tgz
cat > smoke.mjs <<'JS'
import {Button, RecordList, GitHubIcon, EditorialCard} from '@unownone/destiny'
import {createElement as h} from 'react'
import {renderToString} from 'react-dom/server'
import assert from 'node:assert/strict'
import fs from 'node:fs'
assert.match(fs.readFileSync(new URL(import.meta.resolve('@unownone/destiny/style.css')),'utf8'),/@scope \(.destiny\)/)
assert.match(renderToString(h(Button,null,'Apply')),/>Apply</)
assert.match(renderToString(h(RecordList,{label:'Roles',records:[{id:'1',title:'Engineer'}],selected:'1'})),/aria-pressed="true"/)
assert.match(renderToString(h(GitHubIcon,{size:16})),/viewBox="0 0 24 24"/)
assert.match(fs.readFileSync(new URL(import.meta.resolve('@unownone/destiny/style.css')),'utf8'),/--motion-ease-spring/)
assert.match(renderToString(h(EditorialCard,{item:{id:'one',href:'/one',image:'/one.png',imageAlt:'One',category:'Product',title:'One',description:'A card.'}})),/destiny-editorial-card/)
JS
check_types
node smoke.mjs
npm ls @unownone/destiny
npm install --no-audit --no-fund ../package/*-1.0.0.tgz
check_types
node smoke.mjs
npm ls @unownone/destiny
npm install --no-audit --no-fund react@19 react-dom@19 @types/react@19 @types/react-dom@19
check_types
node smoke.mjs
echo "Verified in $temp/app"
