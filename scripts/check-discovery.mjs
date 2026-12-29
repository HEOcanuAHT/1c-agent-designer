import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import assert from 'node:assert/strict';
import {resolve,relative} from 'node:path';
import {readdirSync,existsSync} from 'node:fs';

// Query local discovery only. No chat, API calls or 1C session required.
export async function discover(env, root, cwd) {
  const proc=spawn('codex',['app-server'],{env,cwd,stdio:['pipe','pipe','ignore']});
  const lines=createInterface({input:proc.stdout});
  function send(id,method,params) {
    proc.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n');
  }
  const timer=setTimeout(()=>proc.kill(),30000);
  try {
    send(1,'initialize',{clientInfo:{name:'onec_test',version:'1.0.0'}});
    for await(const line of lines){
      const msg=JSON.parse(line);
      if(msg.error) throw Error(JSON.stringify(msg.error));
      if(msg.id===1){
        send(undefined,'initialized',{});
        send(2,'skills/list',{cwds:[cwd],forceReload:true});
      }
      if(msg.id===2) {
        const data=msg.result.data[0];
        const local=data.skills.filter(s=>!relative(root,s.path).startsWith('..'));
        const names=new Set(local.filter(s=>s.enabled).map(s=>s.name));
        for(const name of readdirSync(resolve(root,'skills'))) {
          if(existsSync(resolve(root,'skills',name,'SKILL.md')))
            assert(names.has('1c-agent-designer:'+name),'Not discovered: '+name+' '+JSON.stringify(data.errors));
        }
        console.log('Discovered by Codex:',names.size);
        return;
      }
    }
    throw Error('Codex ended before skills/list');
  } finally {
    clearTimeout(timer);
    lines.close();
    proc.stdin.end();
    if(proc.exitCode===null) await new Promise(done=>{proc.once('close',done); setTimeout(()=>{proc.kill();done()},2000).unref()});
  }
}
