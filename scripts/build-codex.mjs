import {adapt, scaffold} from './codex-adapter.mjs';
import {execFileSync} from 'node:child_process';
import {readFileSync, mkdirSync, copyFileSync, writeFileSync, existsSync} from 'node:fs';
import {resolve, dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const read = file => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const {name, author, homepage, keywords, version} = read('.cursor-plugin/plugin.json');
const market = 'onec-local';
const out = resolve('artifacts', 'codex-' + Date.now());
const plugin = join(out, 'plugins', name);
function json(file, data) {
  mkdirSync(dirname(file), {recursive:true});
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
const files = execFileSync('git', ['ls-files','-z','--','skills','rules','commands',
  ...scaffold,'docs','LICENSE','mcp.json','AGENTS.md'], {encoding:'utf8'}).split('\0').filter(Boolean);
for (const file of files) {
  const dest = join(plugin, file);
  mkdirSync(dirname(dest), {recursive:true});
  copyFileSync(file, dest);
}
adapt(plugin,files);
const skills = files.filter(f => /^skills\/[^/]+\/SKILL\.md$/.test(f));
if (!skills.length || !existsSync(join(plugin,'skills/1c-invariants/SKILL.md')) ||
    !read(join(plugin,'mcp.json')).mcpServers['bsl-syntax']) throw Error('Incomplete plugin');
json(join(plugin,'.codex-plugin/plugin.json'), {
  name, version:version.replace(/\.0*(\d+)/g,'.$1').replace(/\.(\d+)$/, '-$1.codex.4'),
  author, homepage, keywords, description:'Разработка 1С на Windows. BSL, XML, ibcmd, EPF, CFE и справка bsl-syntax.',
  skills:'./skills', mcpServers:'./mcp.json',
  interface:{displayName:'1C Agent Designer',shortDescription:'Разработка конфигураций 1С и работа с BSL',category:'Developer Tools'}
});
json(join(out,'.agents/plugins/marketplace.json'), {
  name:market, interface:{displayName:'1C Local'},
  plugins:[{name,source:{source:'local',path:'./plugins/'+name},
    policy:{installation:'AVAILABLE',authentication:'ON_INSTALL'},category:'Developer Tools'}]
});
execFileSync('tar.exe',['-a','-cf',out+'.zip','-C',out,'.agents','plugins']);
console.error(skills.length + ' skills');
if (process.argv.includes('--tokens')) {
  const i=process.argv.indexOf('--previous');
  const b=process.argv.indexOf('--base');
  const base=b<0 ? [] : ['--base',process.argv[b+1]];
  const previous=i<0 ? [] : ['--previous',process.argv[i+1]];
  execFileSync('uv',['run','--script','scripts/skill-tokens.py','--package',out,
    '--output',out+'.tokens.json',...base,...previous],{stdio:['ignore','ignore','inherit']});
}
console.log(out);
