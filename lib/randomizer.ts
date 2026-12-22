import { W5_GIFTS, W5_TRIBES, W5_RITES, w5GiftIdentity } from '../data/w5';

import { Character, Clan, Attribute, Skill, DisciplineDetail, PredatorTypeDetail, AdvantageFlaw, GameType, Tribe, Auspice } from '../types';
import { oInitialCharacter, fnGetClanDetails, fnGetPredatorTypes, fnGetDisciplineDetails, aAttributeList, aSkillList, fnGetTribeDetails, fnGetAuspiceDetails, fnGetAdvantagesAndFlaws, fnGetLoresheets } from '../constants';
import { fnGenerateIdentity } from './generators';

export interface RandomCharacterOptions {clan?:Clan;tribe?:Tribe;auspice?:Auspice;attributes?:Attribute[];skills?:Skill[];predators?:string[];disciplines?:string[];}

type XPLevel = 'fledgling' | 'neonate' | 'ancilla';

// Archetypes define priorities for attributes and skills
const ARCHETYPES = {
    PHYSICAL: {
        attributes: [Attribute.Strength, Attribute.Dexterity, Attribute.Stamina],
        skills: [Skill.Brawl, Skill.Athletics, Skill.Melee, Skill.Larceny, Skill.Survival, Skill.Drive, Skill.Stealth, Skill.Firearms]
    },
    SOCIAL: {
        attributes: [Attribute.Charisma, Attribute.Manipulation, Attribute.Composure],
        skills: [Skill.Persuasion, Skill.Subterfuge, Skill.Intimidation, Skill.Leadership, Skill.Etiquette, Skill.Streetwise, Skill.Performance, Skill.Insight]
    },
    MENTAL: {
        attributes: [Attribute.Intelligence, Attribute.Wits, Attribute.Resolve],
        skills: [Skill.Investigation, Skill.Academics, Skill.Science, Skill.Technology, Skill.Finance, Skill.Medicine, Skill.Occult, Skill.Politics, Skill.Awareness]
    }
};

// Map Role Keys to Archetypes and preferred Predator Types
const ROLE_INTEL: Record<string, { archetype: keyof typeof ARCHETYPES, predators: string[] }> = {
    "Detective": { archetype: "MENTAL", predators: ["Sandman", "Bagger"] },
    "Surgeon": { archetype: "MENTAL", predators: ["Consensualist", "Sandman"] },
    "Hacker": { archetype: "MENTAL", predators: ["Sandman", "Bagger"] },
    "Influencer": { archetype: "SOCIAL", predators: ["Siren", "Osiris"] },
    "Drug Dealer": { archetype: "SOCIAL", predators: ["Alleycat", "Siren"] },
    "CEO": { archetype: "SOCIAL", predators: ["Siren", "Osiris"] },
    "Artist": { archetype: "SOCIAL", predators: ["Siren", "Osiris"] },
    "Musician": { archetype: "SOCIAL", predators: ["Siren", "Osiris"] },
    "Bouncer": { archetype: "PHYSICAL", predators: ["Alleycat"] },
    "Professor": { archetype: "MENTAL", predators: ["Osiris", "Consensualist"] },
    "Student": { archetype: "MENTAL", predators: ["Sandman", "Siren"] },
    "Politician": { archetype: "SOCIAL", predators: ["Osiris", "Siren"] },
    "Lawyer": { archetype: "SOCIAL", predators: ["Siren", "Consensualist"] },
    "Criminal": { archetype: "PHYSICAL", predators: ["Alleycat", "Bagger"] },
    "Thief": { archetype: "PHYSICAL", predators: ["Sandman", "Bagger"] },
    "Assassin": { archetype: "PHYSICAL", predators: ["Alleycat", "Sandman"] },
    "Soldier": { archetype: "PHYSICAL", predators: ["Alleycat"] },
    "Mercenary": { archetype: "PHYSICAL", predators: ["Alleycat"] },
    "Priest": { archetype: "SOCIAL", predators: ["Osiris", "Consensualist"] },
    "Occultist": { archetype: "MENTAL", predators: ["Osiris", "Sandman"] },
    "Model": { archetype: "SOCIAL", predators: ["Siren"] },
    "Writer": { archetype: "MENTAL", predators: ["Sandman", "Bagger"] },
    "Journalist": { archetype: "MENTAL", predators: ["Sandman", "Bagger"] },
    "Activist": { archetype: "SOCIAL", predators: ["Osiris", "Alleycat"] },
    "Anarchist": { archetype: "SOCIAL", predators: ["Alleycat", "Bagger"] },
    "Sire": { archetype: "SOCIAL", predators: ["Osiris"] },
    "Fixer": { archetype: "SOCIAL", predators: ["Bagger", "Alleycat"] },
    "Driver": { archetype: "PHYSICAL", predators: ["Alleycat", "Sandman"] },
    "Chef": { archetype: "PHYSICAL", predators: ["Consensualist", "Sandman"] },
    "Socialite": { archetype: "SOCIAL", predators: ["Siren", "Osiris"] },
    "Spy": { archetype: "MENTAL", predators: ["Sandman", "Bagger"] },
    "Escort": { archetype: "SOCIAL", predators: ["Siren", "Consensualist"] },
    "Graverobber": { archetype: "PHYSICAL", predators: ["Bagger", "Farmer"] },
    "Cultist": { archetype: "SOCIAL", predators: ["Osiris", "Sandman"] }
};

// Generic flavor names used for the one "bonus" specialty auto-granted by the randomizer
// on a character's best skill (there's no per-skill flavor specialty list to draw from).
const GENERIC_SPECIALTY_NAMES: Record<string, string[]> = {
    en: ['Instinctive', 'Precise', 'Relentless', 'Focused', 'Adaptive', 'Efficient'],
    pt: ['Instintivo', 'Preciso', 'Implacável', 'Focado', 'Adaptável', 'Eficiente']
};

const shuffle = <T>(array: T[]): T[] => {
    return array.map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value);
};

// Ancilla-level XP grants a Resources bump and an Enemy flaw. If the character already has one
// (e.g. from their Predator Type), bump its existing cost instead of adding a duplicate line item.
const fnGrantAncillaBonus = (aAdvantages: AdvantageFlaw[], aFlaws: AdvantageFlaw[], fnT: (k: string) => string) => {
    const oExistingResources = aAdvantages.find(a => a.id === 'resources' || a.id === 'resources_bonus');
    if (oExistingResources) {
        oExistingResources.cost = Math.min(5, oExistingResources.cost + 2);
    } else {
        aAdvantages.push({ id: 'resources_bonus', name: fnT('advantages.resources.name'), description: fnT('advantages.resources.description'), cost: 2, type: 'advantage', levels: [2] });
    }

    const oExistingEnemy = aFlaws.find(f => f.id === 'enemy' || f.id === 'enemy_bonus');
    if (oExistingEnemy) {
        oExistingEnemy.cost = Math.min(5, oExistingEnemy.cost + 1);
    } else {
        aFlaws.push({ id: 'enemy_bonus', name: fnT('flaws.enemy.name'), description: fnT('flaws.enemy.description'), cost: 1, type: 'flaw', levels: [1] });
    }
};

export const fnCreateRandomCharacter = (sLocale: string, sLevel: XPLevel, fnT: (k: string) => string, gameType: GameType, options:RandomCharacterOptions={}): Character => {
    const identity = fnGenerateIdentity(sLocale, gameType);
    const sRoleKey = identity.roleKey;
    const intel = ROLE_INTEL[sRoleKey] || { 
        archetype: (Object.keys(ARCHETYPES)[Math.floor(Math.random() * 3)] as keyof typeof ARCHETYPES), 
        predators: ["Alleycat", "Siren", "Sandman", "Bagger", "Farmer", "Osiris", "Consensualist"]
    };
    const archetype = ARCHETYPES[intel.archetype];
    const preferredAttributes=options.attributes||archetype.attributes;
    const urbanSkills = [Skill.Technology,Skill.Science,Skill.Drive,Skill.Firearms,Skill.Finance];
    const urbanRole = options.skills?.slice(0,3).some(skill => urbanSkills.includes(skill));
    const tribes = Object.values(Tribe).filter(tribe => !urbanRole || tribe !== Tribe.RedTalons);
    const selectedTribe = gameType === GameType.Werewolf
        ? options.tribe || tribes[Math.floor(Math.random() * tribes.length)]
        : undefined;
    const natureOriented = selectedTribe === Tribe.RedTalons;
    const fieldSkills = [Skill.Survival,Skill.AnimalKen,Skill.Awareness,Skill.Investigation,Skill.Stealth,Skill.Athletics,
        Skill.Brawl,Skill.Occult,Skill.Insight,Skill.Leadership,Skill.Intimidation];
    const excludedSkills = natureOriented ? urbanSkills : [];
    const preferredSkills = (options.skills || archetype.skills).filter(skill => !excludedSkills.includes(skill));
    const defaults = gameType === GameType.Werewolf ? fieldSkills :
        [Skill.Awareness,Skill.Insight,Skill.Investigation,Skill.Stealth,Skill.Streetwise,Skill.Subterfuge];
    const supportingSkills = natureOriented || options.skills
        ? [...new Set([...defaults,...preferredSkills,...aSkillList])].filter(skill => !excludedSkills.includes(skill))
        : aSkillList;


    // 1. Attributes
    const attributes = { ...oInitialCharacter.attributes };
    const attrPool = [4, 3, 3, 3, 2, 2, 2, 2, 1];
    const priorityAttrs = options.attributes ? [preferredAttributes[0],...shuffle(preferredAttributes.slice(1))] : shuffle(preferredAttributes);
    const otherAttrs = shuffle(aAttributeList.filter(a => !preferredAttributes.includes(a)));
    const allAttrsOrdered = [...priorityAttrs, ...otherAttrs];
    allAttrsOrdered.forEach((attr, idx) => { attributes[attr] = attrPool[idx]; });

    // 2. Skills
    const skills = { ...oInitialCharacter.skills };
    const skillPool = [4, 3, 3, 3, 2, 2, 2, 1, 1, 1];
    const prioritySkills = options.skills ? [...shuffle(preferredSkills.slice(0,3)),...shuffle(preferredSkills.slice(3))] : shuffle(preferredSkills);
    const backups = supportingSkills.filter(skill => !preferredSkills.includes(skill));
    const otherSkills = options.skills || natureOriented ? backups : shuffle(backups);
    const allSkillsOrdered = [...prioritySkills, ...otherSkills];
    for (let i = 0; i < skillPool.length; i++) { skills[allSkillsOrdered[i]] = skillPool[i]; }

    if (selectedTribe) {
        // 3. Tribe & Auspice
        const auspiceList = Object.values(Auspice);
        const selectedAuspice = options.auspice || auspiceList[Math.floor(Math.random() * auspiceList.length)];
        
        const tribeDetails = fnGetTribeDetails(fnT)[selectedTribe];
        const auspiceDetails = fnGetAuspiceDetails(fnT)[selectedAuspice];

        const disciplines = {};
        const disciplinePowers = {};
        const gifts:NonNullable<Character['gifts']>=[];
        for(const origin of ['native','auspice','tribe'] as const){
            const choices=W5_GIFTS.filter(g=>g.origin===origin&&g.totalRenown<=3&&(origin==='native'||g.owner===(origin==='tribe'?selectedTribe:selectedAuspice))&&!gifts.some(owned=>w5GiftIdentity(owned.id)===w5GiftIdentity(g.id)));
            const relevant = choices.filter(gift => {
                const text = `${gift.name} ${gift.summary}`;
                if (natureOriented) return /rastre|olfat|vento|sentido|animal|floresta|caça|instinto/i.test(text);
                if (preferredSkills.slice(0,3).includes(Skill.Occult)) return /espírito|umbra|caern|renome|presságio/i.test(text);
                if (preferredSkills.slice(0,3).some(skill => [Skill.Awareness,Skill.Survival,Skill.Investigation].includes(skill))) return /perce|rastre|senti|escond|ouv|olho/i.test(text);
                if (preferredSkills.slice(0,3).some(skill => [Skill.Brawl,Skill.Melee,Skill.Athletics].includes(skill))) return /ataque|dano|combate|garras|defes/i.test(text);
                return /aliad|social|palavra|teste social|mentira/i.test(text);
            });
            const pool = relevant.length ? relevant : choices;
            const gift=pool[Math.floor(Math.random()*pool.length)];
            if(gift)gifts.push({id:gift.id,origin});
        }
        const renown = {glory:0,honor:0,wisdom:0};
        const primaryRenown = W5_TRIBES[selectedTribe].renown;
        renown[primaryRenown]=2;
        const other = (['glory','honor','wisdom'] as const).filter(k=>k!==primaryRenown);
        renown[other[Math.floor(Math.random()*other.length)]]=1;
        // 6. Advantages & Flaws
        const allAdvFlaws: AdvantageFlaw[] = fnGetAdvantagesAndFlaws(fnT, GameType.Werewolf);
        const advantages = shuffle(allAdvFlaws.filter(af => af.type === 'advantage')).slice(0, 2).map(af => ({ ...af, cost: af.levels ? af.levels[0] : af.cost }));
        const flaws = shuffle(allAdvFlaws.filter(af => af.type === 'flaw')).slice(0, 1).map(af => ({ ...af, cost: af.levels ? af.levels[0] : af.cost }));

        // 7. Specialties (Werewolf)
        const specialties: { skill: Skill, name: string }[] = [];
        const highSkills = Object.entries(skills).filter(([_, v]) => v >= 3).map(([k]) => k as Skill);
        if (highSkills.length > 0) {
            const aSpecialtyNames = GENERIC_SPECIALTY_NAMES[sLocale] || GENERIC_SPECIALTY_NAMES.pt;
            specialties.push({ skill: highSkills[0], name: aSpecialtyNames[Math.floor(Math.random() * aSpecialtyNames.length)] });
        }

        // No cross-game Loresheets: W5 supplementation requires its own reviewed catalogue.
        const loresheets: {id:string,level:number}[]=[];

        // 9. XP Level Adjustments (Werewolf)
        if (sLevel === 'neonate') {
            const bestAttr = priorityAttrs[0];
            attributes[bestAttr] = Math.min(5, attributes[bestAttr] + 1);
        } else if (sLevel === 'ancilla') {
            const bestAttr = priorityAttrs[0];
            attributes[bestAttr] = Math.min(5, attributes[bestAttr] + 1);
            const bestSkill = prioritySkills[0];
            skills[bestSkill] = Math.min(5, skills[bestSkill] + 1);
            fnGrantAncillaBonus(advantages, flaws, fnT);
        }

        return {
            ...oInitialCharacter,
            gameType,
            name: identity.name,
            concept: identity.concept,
            mentor: (identity as any).mentor,
            tribe: selectedTribe,
            auspice: selectedAuspice,
            attributes,
            skills,
            specialties,
            gifts,
            rituals:[W5_RITES.find(r=>r.id==="w5-rite-dedication")!],
            disciplines,
            disciplinePowers,
            health: attributes[Attribute.Stamina] + 3,
            willpower: attributes[Attribute.Composure] + attributes[Attribute.Resolve],
            rage: 1,
            renown,
            advantages,
            flaws,
            loresheets
        };
    }

    // 3. Clan (Vampire)
    const clanList = Object.values(Clan).filter(c=>c!==Clan.ThinBlood);
    const selectedClan = options.clan || clanList[Math.floor(Math.random() * clanList.length)];
    const clanDetails = fnGetClanDetails(fnT)[selectedClan];

    // 4. Disciplines
    const disciplines: Record<string, number> = {};
    const disciplinePowers: Record<string, string[]> = {};
    const rankDiscipline=(key:string)=>{const rank=options.disciplines?.indexOf(key)??-1;return rank<0?100:rank;};
    const clanDiscNames = shuffle([...clanDetails.disciplines]).sort((a,b)=>rankDiscipline(a)-rankDiscipline(b));
    
    if (clanDiscNames.length > 0) {
        disciplines[clanDiscNames[0]] = 2;
        if (clanDiscNames.length > 1) {
            disciplines[clanDiscNames[1]] = 1;
        }
    } else if (selectedClan === Clan.Caitiff) {
        const allDiscs = Object.keys(fnGetDisciplineDetails(fnT));
        const shuffled = shuffle(allDiscs).sort((a,b)=>rankDiscipline(a)-rankDiscipline(b));
        disciplines[shuffled[0]] = 2;
        disciplines[shuffled[1]] = 1;
    }

    const allDiscDetails = fnGetDisciplineDetails(fnT);
    Object.keys(disciplines).forEach(dKey => {
        const dots = disciplines[dKey];
        const details = allDiscDetails[dKey];
        if (details) {
            const selected: string[] = [];
            const l1s = details.powers.filter(p => p.level === 1);
            if (l1s.length > 0) selected.push(l1s[Math.floor(Math.random() * l1s.length)].id);
            if (dots >= 2) {
                const l2s = details.powers.filter(p => p.level <= 2 && !selected.includes(p.id));
                if (l2s.length > 0) selected.push(l2s[Math.floor(Math.random() * l2s.length)].id);
            }
            disciplinePowers[dKey] = selected;
        }
    });

    // 5. Predator Type (localized and intelligent)
    const allPredatorTypes = fnGetPredatorTypes(fnT).filter(p=>selectedClan!==Clan.Ventrue||!['farmer','bagger'].includes(p.id));
    const targetPredatorKeys = (options.predators||intel.predators).map(p => p.toLowerCase().replace(/[^a-z0-9]/g, ''));
    const possiblePredators = allPredatorTypes.filter(p => {
        const sCleanId = p.id.toLowerCase().replace(/[^a-z0-9]/g, '');
        return targetPredatorKeys.includes(sCleanId) || (options.predators||intel.predators).includes(p.name);
    });
    const selectedPredator = possiblePredators.length > 0 
        ? possiblePredators[Math.floor(Math.random() * possiblePredators.length)] 
        : allPredatorTypes[Math.floor(Math.random() * allPredatorTypes.length)];

    if (selectedPredator.disciplineAdd) {
        const dName = selectedPredator.disciplineAdd.discipline;
        disciplines[dName] = (disciplines[dName] || 0) + selectedPredator.disciplineAdd.dots;
        const details = allDiscDetails[dName];
        if (details) {
            const existing = disciplinePowers[dName] || [];
            const available = details.powers.filter(p => p.level <= disciplines[dName] && !existing.includes(p.id));
            if (available.length > 0) {
                existing.push(available[Math.floor(Math.random() * available.length)].id);
                disciplinePowers[dName] = existing;
            }
        }
    }
    
    const specialties = [...selectedPredator.specialties];
    if (selectedPredator.specialtyOptions && selectedPredator.specialtyOptions.length > 0) {
        specialties.push(selectedPredator.specialtyOptions[Math.floor(Math.random() * selectedPredator.specialtyOptions.length)]);
    }

    let advantages = selectedPredator.advantages.map(a=>({...a}));
    let flaws = selectedPredator.flaws.map(a=>({...a}));

    // 6. XP Level Adjustments
    // Note: rage/harano/hauglosk/renown are Werewolf-only fields; they're intentionally left out of
    // this Vampire character below so it inherits oInitialCharacter's safe zero defaults instead.
    let generation: number | undefined = 12;
    let bloodPotency: number | undefined = 1;
    let humanity: number | undefined = (7 + selectedPredator.humanityModifier);

    const loresheets: { id: string, level: number }[] = [];
    const loreChoices:Record<string,string>={};
    if (sLevel !== 'fledgling') {
        const allLoresheets = fnGetLoresheets(fnT).filter(s=>!s.allowedClans||s.allowedClans.includes(selectedClan));
        const selectedLS = allLoresheets[Math.floor(Math.random() * allLoresheets.length)];
        loresheets.push({ id: selectedLS.id, level: sLevel === 'ancilla' ? 2 : 1 });
        if(selectedLS.id==='v5-helena'&&sLevel==='ancilla')loreChoices.helenaTalent='Performance';
    }

    if (sLevel === 'neonate') {
        generation = 12;
        const bestAttr = priorityAttrs[0];
        attributes[bestAttr] = Math.min(5, attributes[bestAttr] + 1); 
    } else if (sLevel === 'ancilla') {
        generation = 11;
        bloodPotency = 2;
        const bestAttr = priorityAttrs[0];
        attributes[bestAttr] = Math.min(5, attributes[bestAttr] + 1); 
        const bestSkill = prioritySkills[0];
        skills[bestSkill] = Math.min(5, skills[bestSkill] + 1);
        if (clanDiscNames.length > 0) {
            const d1 = clanDiscNames[0];
            disciplines[d1] = Math.min(5, (disciplines[d1] || 0) + 1);
        }
        fnGrantAncillaBonus(advantages, flaws, fnT);
    }

    return {
        ...oInitialCharacter,
        gameType: GameType.Vampire,
        name: identity.name,
        concept: identity.concept,
        sire: (identity as any).sire,
        clan: selectedClan,
        generation,
        bloodPotency,
        humanity,
        attributes,
        skills,
        disciplines,
        disciplinePowers,
        predatorType: selectedPredator.id,
        specialties,
        advantages,
        flaws,
        health: attributes[Attribute.Stamina] + 3,
        willpower: attributes[Attribute.Composure] + attributes[Attribute.Resolve],
        hunger: 1,
        loresheets,
        loreChoices
    };
};
