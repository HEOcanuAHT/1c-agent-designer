import {rm} from 'node:fs/promises';
import {discover} from './check-discovery.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync, readdirSync} from 'node:fs';
import {join, resolve, dirname, basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {scaffold} from './codex-adapter.mjs';

process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=f=>readFileSync(f,'utf8');
const run=(exe,args,env=process.env)=>execFileSync(exe,args,{encoding:'utf8',env,timeout:60000});
const out=resolve(process.argv[2] || run(process.execPath,['scripts/build-codex.mjs']).trim());
const temp=mkdtempSync(resolve('artifacts','test-codex-'));
try {
  const pkg=join(temp,'package'), home=join(temp,'home');
  mkdirSync(pkg); mkdirSync(home);
  run('tar.exe',['-xf',out+'.zip','-C',pkg]);
  const env={...process.env,CODEX_HOME:home};
  const cli=(...args)=>run('codex',args,env);
  cli('plugin','marketplace','add',pkg);
  cli('plugin','add','1c-agent-designer@onec-local');
  assert.match(cli('mcp','list'),/bsl-syntax.*enabled/);
  const version=JSON.parse(read(join(pkg,'plugins/1c-agent-designer/.codex-plugin/plugin.json'))).version;
  const root=join(home,'plugins/cache/onec-local/1c-agent-designer',version);
  const skills=join(root,'skills');
  await discover(env,root,process.cwd());
  let count=0, policies=0, commands=0, before=0, after=0;
  for (const name of readdirSync('skills')) {
    const source=join('skills',name,'SKILL.md');
    if (!existsSync(source)) continue;
    const dir=join(skills,name), file=join(dir,'SKILL.md');
    const text=read(file);
    assert(text.startsWith('---\nname: '+name+'\n'),name);
    assert(!/disable-model-invocation|AwaitShell|block_until_ms|TodoWrite|\/implementer/.test(text),name);
    if (/^disable-model-invocation: true/m.test(read(source))) {
      assert.match(read(join(dir,'agents/openai.yaml')), /allow_implicit_invocation: false/);
      policies++;
    }
    for (const [,link] of text.matchAll(/\]\(([^)#\s]+)\)/g)) {
      if (!link.includes(':')) assert(existsSync(resolve(dir,link)),name+' '+link);
    }
    for (const rel of readdirSync(dir,{recursive:true}).filter(x=>x.endsWith('.md'))) {
      const doc=read(join(dir,rel));
      assert(!doc.includes('-File skills/'),rel);
      for(const [,script] of doc.matchAll(/-File "<SkillHome>\/([^"<>…]+\.ps1)"/g)){
        assert(existsSync(resolve(dir,script)),name+' '+script);
        commands++;
      }
    }
    count++; before+=read(source).length; after+=text.length;
  }
  assert(count>=33 && commands>=54);
  for (const rel of readdirSync(join(root,'.1c'))) assert(scaffold.includes('.1c/'+rel));
  for (const client of ['Cursor','Codex']) {
    const project=join(temp,'Проект '+client);
    mkdirSync(project);
    const base=client==='Cursor'?process.cwd():root;
    console.log(client,run('powershell.exe',['-NoProfile','-File','scripts/test-scenarios.ps1','-Skills',join(base,'skills')],env).trim());
    const copy=()=>run('powershell.exe',['-NoProfile','-File',join(base,'skills/1c-project-bootstrap/scripts/Copy-1cProjectScaffold.ps1'),'-ProjectRoot',project],{...env,'1C_PLUGIN_ROOT':''});
    assert.doesNotMatch(copy(),/MISSING/);
    for(const f of [...scaffold,'.gitignore','src']) assert(existsSync(join(project,f)),f);
    const local=join(project,'AGENTS.md');
    writeFileSync(local,'local edits'); copy(); assert.equal(read(local),'local edits');
    assert(!existsSync(join(project,'.1c/project.json')));
  }
  const parse='$ErrorActionPreference="Stop"; Get-ChildItem -LiteralPath $env:PLUGIN_TEST_ROOT -Filter *.ps1 -Recurse | ForEach-Object { $e=$null; $null=[System.Management.Automation.Language.Parser]::ParseFile($_.FullName,[ref]$null,[ref]$e); if($e){throw "$($_.Name) $e"} }';
  run('powershell.exe',['-NoProfile','-Command',parse],{...env,PLUGIN_TEST_ROOT:skills});
  console.log({count,policies,commands,before,after,out});
} finally {
  if (dirname(temp)===resolve('artifacts') && basename(temp).startsWith('test-codex-'))
    await rm(temp,{recursive:true,force:true,maxRetries:8,retryDelay:200});
}
