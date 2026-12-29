import {dirname, join} from 'node:path';
import {mkdirSync, writeFileSync, readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';

export const scaffold = ['.1c/project.json.example','.1c/project.local.json.example',
  '.1c/README.md','ext/README.md','cfe/README.md','docs/WORKFLOW.md','docs/INITIAL_DUMP.md',
  'docs/ATTRIBUTION.md','AGENTS.md','.gitlab/merge_request_templates/Default.md'];

function put(file, content) {
  mkdirSync(dirname(file), {recursive:true});
  writeFileSync(file,content);
}

// Keep the safety sections inline. Preserve the order of the bootstrap steps.
const split = {
  'std-anti-patterns': /^(Critical|High|Medium|Architectural|Optimized)/,
  'std-platform-solutions': /^\d+\./,
  'std-dcs-design': /^5\./,
  'std-registers-design': /^[5789]\./,
  'std-logging': /^[345]\./,
  '1c-ibcmd-pack': /^(Dump \/|Load \/|Pack \()/,
  '1c-project-bootstrap': /^Шаг (2 |3 |3\.5 )/
};
function shorten(name, home, text) {
  if (!split[name]) return text;
  let index=0;
  return text.replace(/^## (.+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm,(section,title)=>{
    if (!split[name].test(title)) return section;
    const ref='references/section-'+(++index)+'.md';
    put(join(home,ref),section.replace(/\]\((?!#|https?:|\/)/g,'](../'));
    const topics=[...section.matchAll(/^### (.+)$/gm)].map(m=>m[1]).join(', ');
    return '## '+title+'\n\nПри выполнении этого раздела сначала прочитай [инструкцию]('+ref+'). '+topics+'\n\n';
  });
}

function adaptDoc(text) {
  return text.replace(/-File skills\/(?:1c-metadata-manage\/tools\/)?(\S+\.ps1)/g,
      '-File "<SkillHome>/tools/$1"')
    .replace('подключение к базе, check cfe','подключение расширения к базе, check cfe')
    .replace('Use when creating or editing managed forms','Use for оптимизация формы, creating or editing managed forms')
    .replace('| Client-server / round trips |','| Оптимизация формы | Уточни медленную операцию. Проверь число серверных вызовов, передачу контекста и запросы в циклах по std-client-server и std-anti-patterns. Сравни до и после на одном сценарии, если доступен запуск. |\n| Client-server / round trips |')
    .replace('Ответ `code: DB_MISSING` (или MCP не подключён)', 'Если MCP недоступен, проверь Get-1cSyntaxStatus.ps1 и регистрацию сервера. Не перестраивай индекс только из-за ошибки подключения. Ответ `code: DB_MISSING`')
    .replace('собери служебную ИБ, ensure service IB, .1c/ib-ext.', 'собери служебную ИБ (перейди к 1c-runtime, без dump и apply).')

    .replaceAll('→ implementer (объекты','→ правки файлов (объекты')
    .replaceAll('исполнитель файловых правок правит','исправь')
    .replaceAll('TodoWrite-чеклист','чеклист в чате')
    .replaceAll(' или AskQuestion, если доступен','')
    .replaceAll(' (Cursor раскрывает `$`)','')
    .replace(/^…\\(1c-syntax\\scripts\\)?([\w-]+\.ps1)/gm,(_,sibling,file)=>
      'powershell -NoProfile -File "<SkillHome>/'+(sibling?'../1c-syntax/':'')+'scripts/'+file+'"')
    .replace(/^## Ожидание Shell[\s\S]*?(?=^## Жёсткие правила)/m,
      '## Ожидание процесса\n\nДождись завершения текущего процесса. При таймауте продолжай наблюдать за ним без повторного запуска. Проверь код выхода 0 и OK или RESULT со статусом ok. При ошибке сообщи действие и причину без секретов.\n\n')
    .replace(/^5\. Не .*AwaitShell.*$/gm,'5. Не запускай вторую операцию, пока первая выполняется.')
    .replace(/^\*\*Ожидание Shell:.*$/gm,'Дождись завершения текущего процесса по инструкции 1c-dump.')
    .replace(/`block_until_ms` для первого ensure — \*\*180000\*\*/g,'первый ensure может занять до трёх минут')
    .replace(/^Fallback SkillHome:.*$/gm,'Путь бери из расположения загруженного SKILL.md. Соседние навыки доступны в ../<name>/SKILL.md, правила в ../../rules/<name>.mdc относительно SkillHome. Не ищи скрипты в проекте конфигурации.')
    .replaceAll('делегируй `/implementer`','выполни самостоятельно')
    .replaceAll('`/implementer`','исполнитель файловых правок')
    .replaceAll('`/1c-syntax-index`','сборка индекса через Build-1cSyntaxDb.ps1')
    .replaceAll('`/1c-syntax-status`','проверка через Get-1cSyntaxStatus.ps1')
    .replaceAll('`dcs-design.md`','`std-dcs-design`')
    .replaceAll('пока `fail=0` (или спросить пользователя)','до `fail=0`. При повторении той же ошибки без прогресса остановись и покажи диагностику');
}

export function adapt(plugin,files) {
  for (const file of scaffold) assert(files.includes(file),'Missing template '+file);
  for (const file of files) {
    const dest=join(plugin,file);
    if (!file.endsWith('.md') && !file.endsWith('.mdc')) continue;
    if (!/^(skills\/|AGENTS\.md|rules\/|commands\/)/.test(file)) continue;
    let s=adaptDoc(readFileSync(dest,'utf8').replace(/^\uFEFF/,'').replaceAll('\r\n','\n'));
    const match=file.match(/^skills\/([^/]+)\/SKILL\.md$/);
    if (match) {
      const name=match[1], home=dirname(dest);
      assert(s.startsWith('---\nname: '+name+'\n') && s.includes('\ndescription:'),file);
      if (/^disable-model-invocation: true$/m.test(s)) {
        s=s.replace(/^disable-model-invocation: true\n/m,'');
        const policy=join(home,'agents/openai.yaml');
        assert(!existsSync(policy),'Merge policy manually: '+file);
        put(policy,'policy:\n  allow_implicit_invocation: false\n');
      }
      if (name==='tech-decisions') s=s.replace(/\[`docs\/TECH_DECISIONS.md`\]\(.*\)/,
        '`<ProjectRoot>/docs/TECH_DECISIONS.md`. Если файла нет, сообщи об этом. Не используй решения репозитория плагина');
      if (name==='1c-forms') s=s.replace(/`(form-patterns|forms-add|form-module|async-methods)\.md`/g,'[$1](docs/$1.md)');
      if (/^1c-external-/.test(name)) s+='\n## Проверка результата\n\nПосле pack проверь код выхода, путь и ненулевой размер свежего файла. Укажи отдельно, проверялись ли применимость и поведение в 1С. Не считай предыдущий артефакт результатом текущей сборки.\n';
      if (name==='1c-invariants' || name==='1c-external-cfe' || name==='1c-external-epf')
        s=s.replace(/^# .+$/m,'$&\n\nВ Codex основной агент сам выполняет файловые правки, если делегирование не разрешено. Операции с ИБ и упаковку всегда выполняет основной агент.');
      if (name==='1c-project-bootstrap') s+='\nПосле boot-scaffold проверь наличие шаблонов .1c, AGENTS.md, src и .gitignore. При MISSING остановись до записи настроек ИБ.\n';
      s=shorten(name,home,s);
    }
    if (match && /^1c-external-/.test(match[1])) {
      s=s.replace(/^powershell .*External(?:Cfe|Epf)\.ps1" .+$/gm,line=>
        line.includes('-ProjectRoot') || line.endsWith('`') ? line :
          line.replace(/(\s+#.*)?$/, ' -ProjectRoot "<workspace>"$1'));
    }
    if (match && match[1]==='1c-designer-agent')
      s+='\nПри ошибке связи проверь адрес, режим агента и блокировки. Для файловой ИБ укажи путь и попроси владельца закрыть Конфигуратор. Не завершай его процесс. Перед повтором проверь результат предыдущей операции.\n';
    if (file==='AGENTS.md') s+='\n## Codex\n\nИспользуй 1c-agent-designer:1c-invariants. Путь к соседнему навыку относительно его каталога — ../<name>/SKILL.md, к правилу — ../../rules/<name>.mdc. При отсутствии отдельного исполнителя основной агент правит файлы сам. Для операций ИБ, упаковки и проверки запросов сохраняются ограничения выше.\n';
    put(dest,s);
  }
  // The installed copy has its own manifest. Never search another client's cache.
  put(join(plugin,'skills/1c-project-bootstrap/scripts/Get-1cPluginRoot.ps1'),'\uFEFF'+
    readFileSync(new URL('./codex-root.ps1',import.meta.url),'utf8').replace(/^\uFEFF/,''));
}
