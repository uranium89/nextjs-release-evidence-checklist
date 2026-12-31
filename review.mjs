import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
const evidenceKeys={candidateSha:"Release candidate SHA",buildEvidence:"Production build",testEvidence:"Required tests",stagingEvidence:"Staging smoke",restoreEvidence:"Isolated restore",rollbackEvidence:"Rollback rehearsal"};
export function review(pkg,manifest) {
 const rows=[];
 if(manifest.target==="self-hosted-next-node"){
  const cmd=pkg.scripts?.start;
  if(cmd==="next dev"||typeof cmd==="string"&&/^next dev(?:\s|$)/.test(cmd))rows.push({check:"production startup",status:"BLOCKER",evidence:"package.json scripts.start uses next dev; target is explicitly self-hosted Next.js Node."});
  else if(typeof cmd!=="string"||!cmd.trim())rows.push({check:"production startup",status:"UNKNOWN",evidence:"No start script supplied; deployment might define another command."});
  else rows.push({check:"production startup",status:"RECORDED",evidence:"Start command present; verify target contract and runtime. Not a pass."});
 }else rows.push({check:"production startup",status:"UNKNOWN",evidence:"Target-specific startup contract not assessed by this tool."});
 for(const [key,check] of Object.entries(evidenceKeys)){
  const recorded=typeof manifest[key]==="string"&&!!manifest[key].trim();
  rows.push({check,status:recorded?"RECORDED":"UNKNOWN",evidence:recorded?"Evidence reference provided; inspect artifact, candidate and result. Not verified.":"No evidence reference supplied."});
 }
 return {verdict:rows.some(x=>x.status==="BLOCKER")?"HOLD":"NO VERIFIED RELEASE VERDICT",rows};
}
export async function main(root) {
 const pkg=JSON.parse(await readFile(resolve(root,"package.json"),"utf8"));
 let manifest={};
 try{manifest=JSON.parse(await readFile(resolve(root,"release-evidence.json"),"utf8"))}catch(e){if(e.code!=="ENOENT")throw e}
 return review(pkg,manifest);
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(fileURLToPath(import.meta.url))){
 try{const out=await main(process.argv[2]||".");console.log(JSON.stringify(out,null,2));process.exitCode=out.verdict==="HOLD"?1:0}catch{console.error("Could not read package.json or release-evidence.json. No verdict.");process.exitCode=2}
}
