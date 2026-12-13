import {GameType, type Character, type DamageTrack} from '../types';
export const EMPTY_DAMAGE:DamageTrack={superficial:0,aggravated:0};
export function validDamage(value:unknown,capacity:number):value is DamageTrack{if(!value||typeof value!=='object'||Array.isArray(value))return false;const track=value as DamageTrack;return Number.isInteger(track.superficial)&&Number.isInteger(track.aggravated)&&track.superficial>=0&&track.aggravated>=0&&track.superficial+track.aggravated<=capacity;}
/** Amount is final damage after resistance and any halving determined at the table. */
export function applyDamage(track:DamageTrack,capacity:number,kind:'superficial'|'aggravated',amount:number):DamageTrack{
 if(!Number.isInteger(capacity)||capacity<0||!validDamage(track,capacity)||!Number.isInteger(amount)||amount<0||amount>100)throw new Error('Dano ou capacidade inválidos.');
 let {superficial,aggravated}=track;
 for(let i=0;i<amount;i++){
  if(aggravated===capacity)break;
  if(kind==='aggravated'){if(superficial+aggravated===capacity)superficial--;aggravated++;}
  else if(superficial+aggravated<capacity)superficial++;
  else if(superficial>0){superficial--;aggravated++;}
 }
 return {superficial,aggravated};
}
function healthBonus(c: Character) {
 if (c.gameType === GameType.Vampire) {
  const tough = c.advantages.some(advantage => advantage.id === 'tough_merit' && advantage.cost === 4);
  const resilience = c.disciplinePowers.fortitude?.includes('resilience') ? c.disciplines.fortitude ?? 0 : 0;
  return Number(tough) + resilience;
 }
 return Number(c.gameType === GameType.Werewolf &&
  c.advantages.some(advantage => advantage.id === 'heritage_thickSkin' && advantage.cost === 3));
}

export function trackCapacity(c:Character,key:'health'|'willpower'){
 if(c.npcTemplate){const n=c.npcTemplate;return n.kind==='spirit'?n.power*2:n[key];}
 return key==='health'?c.attributes.Stamina+3+healthBonus(c):c.attributes.Composure+c.attributes.Resolve;
}

export function lunaFormHealth(c: Character) {
 if (c.npcTemplate || c.gameType !== GameType.Werewolf ||
     !c.advantages.some(advantage => advantage.id === 'metamorphosis_lunaResilience' && advantage.cost === 2)) return;
 const base = trackCapacity(c, 'health');
 return { Glabro: base + 2, Hispo: base + 2, Crinos: base + 4 };
}

/** Prefer explicit damage tracks; interpret legacy resource counters only when no track exists. */
export function characterDamage(c:Character,key:'health'|'willpower'):DamageTrack {
 if(c.damage?.[key])return c.damage[key];
 // Simplified NPCs inherited unused legacy counters from their base character.
 if(c.npcTemplate)return {...EMPTY_DAMAGE};
 // Legacy health counters did not include the additional boxes.
 const cap=trackCapacity(c,key)-(key==='health'?healthBonus(c):0),remaining=c[key]??cap;
 return {superficial:Math.max(0,cap-Math.min(cap,remaining)),aggravated:0};
}
export function trackRemaining(c:Character,key:'health'|'willpower') {
 const d=characterDamage(c,key);return Math.max(0,trackCapacity(c,key)-d.superficial-d.aggravated);
}
export function synchronizeDamage(c:Character,damage:NonNullable<Character['damage']>):Character {
 return {...c,damage,health:trackCapacity(c,'health')-damage.health.superficial-damage.health.aggravated,willpower:trackCapacity(c,'willpower')-damage.willpower.superficial-damage.willpower.aggravated};
}
export function setRemaining(c:Character,key:'health'|'willpower',remaining:number):Character {
 const cap=trackCapacity(c,key);
 if(!Number.isInteger(remaining)||remaining<0||remaining>cap)return c;
 let track={...characterDamage(c,key)};
 const delta=remaining-trackRemaining(c,key);
 if(delta<0)track=applyDamage(track,cap,'superficial',-delta);
 else {const heal=Math.min(delta,track.superficial);track.superficial-=heal;track.aggravated=Math.max(0,track.aggravated-(delta-heal));}
 return synchronizeDamage(c,{health:characterDamage(c,'health'),willpower:characterDamage(c,'willpower'),[key]:track});
}
