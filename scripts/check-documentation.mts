import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';

// Runs without application dependencies or production credentials on Node 22+.
const root = process.cwd();
const required = ['README.md','AGENTS.md','CONTRIBUTING.md','SECURITY.md','.env.example',
  'docs/index.md','docs/product.md','docs/architecture.md','docs/development.md',
  'docs/operations.md','docs/user-guide.md','docs/troubleshooting.md',
  'docs/documentation-policy.md','docs/features/TEMPLATE.md','docs/decisions/TEMPLATE.md',
  'docs/releases/TEMPLATE.md','.github/pull_request_template.md',
  '.github/ISSUE_TEMPLATE/documentation.yml','.github/workflows/documentation.yml'];
const errors: string[] = [];
const read = (p: string) => readFileSync(resolve(root,p),'utf8');
const files = execFileSync('git',['ls-files','--cached','--others','--exclude-standard'],{encoding:'utf8'}).trim().split('\n');
const packages = [...new Set(files.filter(p => /(^|\/)package\.json$/.test(p) && !p.includes('node_modules/'))) ].sort();
const envFiles = [...new Set(files.filter(p => /(^|\/)\.env[^/]*(example|sample)$/.test(p)))].sort();
const map = {
  packages: Object.fromEntries(packages.map(p=>{const pkg=JSON.parse(read(p)); return [p,{scripts:pkg.scripts??{},packageManager:pkg.packageManager??null,engines:pkg.engines??{}}];})),
  configuration: Object.fromEntries(envFiles.map(p=>[p,[...new Set([...read(p).matchAll(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)].map(m=>m[1]))].sort()]))
};
const serialized = JSON.stringify(map,null,2)+'\n';
if (process.argv.includes('--refresh-map')) {
  writeFileSync(resolve(root,'docs/repository-map.json'),serialized);
  console.log('Updated command and configuration-name inventory. Review and update the corresponding prose.');
  process.exit(0);
}
for (const p of required) if (!existsSync(resolve(root,p)) || !read(p).trim()) errors.push(`Missing or empty required file: ${p}`);
if (!existsSync(resolve(root,'docs/repository-map.json')) || read('docs/repository-map.json')!==serialized) errors.push('Commands/configuration names changed: update docs and run node scripts/check-documentation.mts --refresh-map');
// Only validate the baseline and its explicitly maintained pages; legacy manuals retain their own checks.
const maintained = JSON.parse(read('docs/documentation-scope.json')) as string[];
for (const p of maintained) {
  if (!existsSync(resolve(root,p))) {errors.push(`Missing maintained page: ${p}`); continue;}
  const prose=read(p).replace(/```[\s\S]*?```/g,'');
  for (const match of prose.matchAll(/\[[^\]]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
    const link=match[1]; if (/^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(link)) continue;
    let target: string; try {target=decodeURIComponent(link.split('#')[0]);} catch {errors.push(`Invalid link in ${p}`);continue;}
    if (target && !existsSync(resolve(dirname(resolve(root,p)),target))) errors.push(`Broken local link in ${p}: ${target}`);
  }
}
if (process.env.GITHUB_EVENT_NAME==='pull_request' && process.env.GITHUB_EVENT_PATH) {
  const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
  const pr=event.pull_request;
  const body=pr?.body??'';
  const impact=body.match(/Documentation impact:\s*(updated|none)\s*[-–:]\s*(.+)/i);
  if (!impact || impact[2].trim().length<20 || /<|describe|explain here/i.test(impact[2])) errors.push('PR body needs Documentation impact: updated|none - specific explanation (20+ characters).');
  const substantial=body.match(/Substantial change:\s*(yes|no)\b/i);
  if (!substantial) errors.push('PR body needs Substantial change: yes|no.');
  const changed=execFileSync('git',['diff','--name-only',`${pr.base.sha}...${pr.head.sha}`],{encoding:'utf8'}).trim().split('\n');
  if (impact?.[1].toLowerCase()==='updated' && !changed.some(p=>/^(docs\/|README\.md|CONTRIBUTING\.md|SECURITY\.md|AGENTS\.md|\.env.*example$)/.test(p))) errors.push('PR claims updated documentation but changes no documentation files.');
  if (substantial?.[1].toLowerCase()==='yes' && !changed.some(p=>/^docs\/features\/(?!TEMPLATE\.md$).+\.md$/.test(p))) errors.push('Substantial changes require a feature design/implementation/verification document.');
}
if (process.env.GITHUB_EVENT_NAME==='release' && process.env.GITHUB_EVENT_PATH) {
  const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
  const tag=event.release?.tag_name??'';
  const safeTag=tag.replace(/[^A-Za-z0-9._-]/g,'-');
  const record=`docs/releases/${safeTag}.md`;
  if (!safeTag || !existsSync(resolve(root,record))) errors.push(`Release needs verification record: ${record}`);
  else if (!/^Verification: (passed|not-required)\s*$/m.test(read(record)) || !/^Evidence: .{20,}$/m.test(read(record))) errors.push('Release record requires explicit verification status and evidence/rationale.');
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Documentation baseline, local links, command/configuration inventory and applicable PR declarations passed. Human review and live verification are still required.');
