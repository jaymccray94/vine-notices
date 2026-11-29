import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const fixture = mkdtempSync(join(tmpdir(), 'documentation-check-'));
const files = ['README.md','AGENTS.md','CONTRIBUTING.md','SECURITY.md','.env.example',
  'docs/index.md','docs/product.md','docs/architecture.md','docs/development.md',
  'docs/operations.md','docs/user-guide.md','docs/troubleshooting.md','docs/documentation-policy.md',
  'docs/features/TEMPLATE.md','docs/decisions/TEMPLATE.md','docs/releases/TEMPLATE.md',
  '.github/pull_request_template.md','.github/ISSUE_TEMPLATE/documentation.yml','.github/workflows/documentation.yml'];
function put(path: string, value: string) {
  const target=join(fixture,path); mkdirSync(dirname(target),{recursive:true});writeFileSync(target,value);
}
const git=(...args: string[])=>execFileSync('git',args,{cwd:fixture,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
const baseEnv={...process.env,GITHUB_EVENT_NAME:'',GITHUB_EVENT_PATH:''};
let passed=0;
function check(expected: boolean, label: string, eventName='', event?: object) {
  if(event)put('event.json',JSON.stringify(event));
  const result=spawnSync(process.execPath,['scripts/check-documentation.mts'],{cwd:fixture,encoding:'utf8',env:{...baseEnv,GITHUB_EVENT_NAME:eventName,GITHUB_EVENT_PATH:join(fixture,'event.json')}});
  assert.equal(result.status===0,expected,`${label}: ${result.stdout} ${result.stderr}`);
  passed++;
}
try {
  for(const file of files)put(file,'# Fixture\n');
  put('.env.example','QA_CONFIG=\n');
  put('package.json',JSON.stringify({scripts:{test:'echo fixture'}}));
  put('docs/documentation-scope.json',JSON.stringify(['docs/product.md']));
  mkdirSync(join(fixture,'scripts'));copyFileSync(resolve('scripts/check-documentation.mts'),join(fixture,'scripts/check-documentation.mts'));
  git('init','-q');git('config','user.name','Documentation fixture');git('config','user.email','qa@example.invalid');
  execFileSync(process.execPath,['scripts/check-documentation.mts','--refresh-map'],{cwd:fixture,env:baseEnv,stdio:'pipe'});
  check(true,'valid baseline');
  rmSync(join(fixture,'docs/product.md'));check(false,'missing required page');
  put('docs/product.md','# Product\n[missing](missing.md)\n');check(false,'broken link');put('docs/product.md','# Product\n');
  put('package.json',JSON.stringify({scripts:{test:'echo changed'}}));check(false,'command drift');put('package.json',JSON.stringify({scripts:{test:'echo fixture'}}));
  put('.env.example','QA_CONFIG=\nQA_NEW=\n');check(false,'configuration drift');put('.env.example','QA_CONFIG=\n');
  git('add','.');git('commit','-qm','fixture');const sha=git('rev-parse','HEAD');
  const pr={pull_request:{base:{sha},head:{sha},body:''}};
  check(false,'missing PR declaration','pull_request',pr);
  pr.pull_request.body='Documentation impact: none - Internal fixture has no user behavior changes.\nSubstantial change: no';
  check(true,'specific no-impact rationale','pull_request',pr);
  pr.pull_request.body='Documentation impact: updated - New workflow needs updated user instructions.\nSubstantial change: yes';
  check(false,'substantial change without feature record','pull_request',pr);
  const release={release:{tag_name:'v1.0.0'}};
  check(false,'missing release evidence','release',release);
  put('docs/releases/v1.0.0.md','Verification: pending\nEvidence: Deployment has not been observed yet.\n');
  check(false,'pending verification is not a pass','release',release);
  put('docs/releases/v1.0.0.md','Verification: not-required\nEvidence: Documentation-only fixture; runtime behavior is unchanged.\n');
  check(true,'documented release exception','release',release);
  console.log(`${passed} documentation validator scenarios passed.`);
} finally { rmSync(fixture,{recursive:true,force:true}); }
