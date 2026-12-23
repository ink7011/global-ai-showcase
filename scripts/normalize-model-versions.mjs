import { readFile, writeFile } from 'node:fs/promises';
const models = JSON.parse(await readFile('data/models.json','utf8'));
const aliases = {
  claude: [
    ['claude-opus-5-6','Claude Opus 5.6','Claude',false],
    ['claude-sonnet-5-6','Claude Sonnet 5.6','Claude',false],
    ['claude-haiku-5-5','Claude Haiku 5.5','Claude',false]
  ],
  mistral: [
    ['mistral-5-flash','Mistral 5 Flash','Mistral',null],
    ['mistral-5-nano','Mistral 5 Nano','Mistral',null],
    ['mistral-small-4','Mistral Small 4','Mistral',null],
    ['mistral-large-4','Mistral Large 4','Mistral',null]
  ],
  nova: [['nova-2-lite','Nova 2 Lite','Nova',false],['nova-2-sonic','Nova 2 Sonic','Nova',false]],
  command: [['command-a-plus','Command A+','Command',null],['command-a-reasoning','Command A Reasoning','Command',null],['command-a-vision','Command A Vision','Command',null]],
  minimax: [['minimax-m4','MiniMax M4','MiniMax',null],['minimax-m31-flash','MiniMax M3.1 Flash','MiniMax',null],['minimax-m3','MiniMax M3','MiniMax',null]]
};
const next=[];
for(const model of models){
 if(aliases[model.id]){for(const [id,name,family,openWeight] of aliases[model.id]) next.push({...model,id,name,family,version:name,open_weight:openWeight,observation_status:'active',release_date:'2026-12-23'});continue}
 const signal=(await readFile('data/model-signals.json','utf8'),JSON.parse(await readFile('data/model-signals.json','utf8')).signals.find(x=>x.model_id===model.id));
 if(signal){model.name=signal.latest_version;model.version=signal.latest_version;model.observation_status=['version_needs_verification','older_observed_version'].includes(signal.version_status)?'watchlist':'active';if(signal.version_date)model.release_date=signal.version_date;}
 next.push(model);
}
await writeFile('data/models.json',JSON.stringify(next,null,2)+'\n');
console.log('Model records:',next.length);
