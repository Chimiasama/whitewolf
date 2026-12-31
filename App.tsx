import { c20Key } from './lib/c20';
import { darkMageSaveKey } from './lib/darkMage';
import { exaltedSaveKey } from './lib/exalted';
import { expansionKey } from './lib/expansionEditions';
import { w2SaveKey } from './lib/garouEditions';
import { mageKey } from './lib/m20';
import { orientSaveKey } from './lib/orient';
import { otherSaveKey } from './lib/otherClassic';
import { fighterKey } from './lib/sf20';
import { newV20SaveKey } from './lib/v20';
import { wraithSaveKey } from './lib/wraithEditions';
import { importClassicCharacter, loadClassicLibraries, type ClassicSession } from './lib/classicSessions';
import { clearFifthDraft, deleteFifthSave, fifthSaveExists, listFifthSaves, readFifthSaveRaw, readStorage, removeStorage, STORAGE_KEYS, writeStorage } from './lib/storage';
import { FifthEditionAuspiceReference, FifthEditionClanReference, FifthEditionReference, FifthEditionTribeReference } from './components/FifthEditionReference';
import { fifthEditionClan, fifthEditionTribe } from './data/fifthEditionReferences';
import { PredatorBenefits } from './components/PredatorBenefits';
import { powerPrerequisitesMet } from './lib/powerRequirements';
import { PdfButton } from './components/PdfButton';
import { DiceRoller } from './components/DiceRoller';
import { reconcileHighHumanity } from './lib/advancedCreation';
import { setRemaining, synchronizeDamage, characterDamage, trackCapacity } from './lib/damage';
import { BookSources, BookReferenceScope } from './lib/bookReferences';
import { RulesLibrary } from './components/RulesLibrary';
import { HelpLabel } from './components/HelpLabel';
import { DisciplineReference } from './components/DisciplineReference';
import { HuntingReference } from './components/HuntingReference';
import { generateStoryIdea } from './data/storyIdeas';
import { withNpcTemplate } from './lib/npcTemplates';
import { BloodRitualPicker } from './components/BloodRitualPicker';
import { useTheme, ThemeControl, MoonGlyph } from './lib/theme';
import { characterPredator, changePredator } from './lib/predatorRules';
import { PredatorCustomization } from './components/PredatorCustomization';
import { SkillDistribution } from './components/SkillDistribution';
import { StartScreen } from './components/StartScreen';
import { CreationTabs } from './components/CreationTabs';
import { CatalogPicker } from './components/CatalogPicker';
import { ResourceChoices, SpecialtyEditor } from './components/ResourceChoices';
import { CREATION_STEPS, REVIEW_STEP, creationIssues, issueDestination } from './lib/creationFlow';
import { ThinBloodCreation } from './components/ThinBloodCreation';
import { WerewolfCreation } from './components/WerewolfCreation';
import { parseCharacter, SCHEMA_VERSION } from './lib/characterValidation';
import { W5_TRIBES } from './data/w5';
import { createNarrativeNpc } from './lib/npc';
import { StorageModal } from './components/StorageModal';
import { PointAllocator } from './components/PointAllocator';
import { DisciplinePowerSelector } from './components/DisciplinePowerSelector';
import { Notification } from './components/Notification';
import { CheckCircle, DiceIcon, TrashIcon, BloodIcon, ClawIcon, WolfCubIcon } from './components/ui/Icons';

import React, { useState, useCallback, useMemo, useEffect, useRef, Suspense, lazy } from 'react';
import { Character, Clan, Attribute, Skill, GameType, Tribe, Auspice } from './types';
import { fnGetClanDetails, oInitialCharacter, fnGetPredatorTypes, aSkillList, aAttributeList, fnGetDisciplineDetails, fnGetAdvantagesAndFlaws, aMandatorySpecialtySkills, fnGetTribeDetails, fnGetAuspiceDetails, fnGetLoresheets, fnGetRituals, fnGetTalismans, oSkillPaths, oDisciplineCreationPools, VAMPIRE_DISCIPLINES, fnTranslateAdvantageFlaw } from './constants';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input, TextArea } from './components/ui/Input';
import { CharacterSheet } from './components/CharacterSheet';
import { useI18n } from './lib/i18n';
import { InfoModal } from './components/InfoModal';
import { ReferenceDisclosure } from './components/ReferenceSections';
import { InfoIcon } from './components/InfoIcon';
import { GothicFrame, RoseIcon } from './components/ui/GothicFrame';
import { StepIndicator } from './components/StepIndicator';
import { fnGenerateIdentity, fnGenerateName, fnGenerateConcept } from './lib/generators';
import { fnProcessImage } from './lib/imageUtils';

// --- STATIC CONSTANTS --- //
const ATTRIBUTE_POOL_DISTR = [4, 3, 3, 3, 2, 2, 2, 2];
const gothicBackgroundStyle = { background: 'transparent' };


// --- APP COMPONENT --- //
const SF20Creation = lazy(() => import('./components/SF20Creation').then(module => ({ default: module.SF20Creation })));
const M20Creation = lazy(() => import('./components/M20Creation').then(module => ({ default: module.M20Creation })));
const C20Creation = lazy(() => import('./components/C20Creation').then(module => ({ default: module.C20Creation })));
const DarkMageCreation = lazy(() => import('./components/DarkMageCreation').then(module => ({ default: module.DarkMageCreation })));
const V20Creation = lazy(() => import('./components/V20Creation').then(module => ({ default: module.V20Creation })));
const ExpansionCreation = lazy(() => import('./components/ExpansionCreation').then(module => ({ default: module.ExpansionCreation })));
const WraithCreation = lazy(() => import('./components/WraithCreation').then(module => ({ default: module.WraithCreation })));
const OrientCreation = lazy(() => import('./components/OrientCreation').then(module => ({ default: module.OrientCreation })));
const W2Creation = lazy(() => import('./components/W2Creation').then(module => ({ default: module.W2Creation })));
const ExaltedCreation = lazy(() => import('./components/ExaltedCreation').then(module => ({ default: module.ExaltedCreation })));
const OtherClassicCreation = lazy(() => import('./components/OtherClassicCreation').then(module => ({
    default: module.OtherClassicCreation,
})));

const App: React.FC = () => {
    const { t: fnT } = useI18n();
    const theme = useTheme();

    // Performance Optimization: Memoize core data objects to avoid redundant translation lookups and object reconstructions on every render.
    const oClanDetails = useMemo(() => fnGetClanDetails(fnT), [fnT]);
    const oDisciplineDetails = useMemo(() => fnGetDisciplineDetails(fnT), [fnT]);
    const aPredatorTypes = useMemo(() => fnGetPredatorTypes(fnT), [fnT]);
    const oTribeDetails = useMemo(() => fnGetTribeDetails(fnT), [fnT]);
    const oAuspiceDetails = useMemo(() => fnGetAuspiceDetails(fnT), [fnT]);

    const [view, setView] = useState<'home' | 'creator' | 'sheet'>('home');
    const [nStep, fnSetStep] = useState(1);
    const workspaceRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const footerRef = useRef<HTMLElement>(null);
    useEffect(() => {
        if (view === 'home') return;
        const updateInsets = () => {
            workspaceRef.current?.style.setProperty('--app-header-height', `${headerRef.current?.offsetHeight || 0}px`);
            workspaceRef.current?.style.setProperty('--app-footer-height', `${footerRef.current?.offsetHeight || 0}px`);
        };
        const observer = new ResizeObserver(updateInsets);
        if (headerRef.current) observer.observe(headerRef.current);
        if (footerRef.current) observer.observe(footerRef.current);
        updateInsets();
        return () => observer.disconnect();
    }, [view]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [nStep, view]);
    const [oCharacter, fnSetCharacter] = useState<Character>(oInitialCharacter);
    const [activeSaveName, setActiveSaveName] = useState<string | null>(null);
    useEffect(() => {
        const scope = view === 'sheet'
            ? `fifth:${activeSaveName || oCharacter.name || 'draft'}`
            : null;
        theme.setSheetThemeScope(scope);
    }, [view, activeSaveName, oCharacter.name, theme.setSheetThemeScope]);
    const [classicSession, setClassicSession] = useState<ClassicSession | null>(null);
    useEffect(() => theme.setGame(classicSession?.kind === 'v20' ? GameType.Vampire : oCharacter.gameType), [classicSession, oCharacter.gameType]);
    const characterRef = useRef(oCharacter);
    characterRef.current = oCharacter;
    const fnApplyTransaction = (transform: (current: Character) => Character) => {
        const current = characterRef.current;
        let next = reconcileHighHumanity(transform(current));
        const oldCapacity = trackCapacity(current, 'health');
        const newCapacity = trackCapacity(next, 'health');
        if (oldCapacity !== newCapacity &&
            (current.advantages !== next.advantages || current.disciplines !== next.disciplines || current.disciplinePowers !== next.disciplinePowers)) {
            const damage = { health: characterDamage(current, 'health'), willpower: characterDamage(current, 'willpower') };
            if (damage.health.superficial + damage.health.aggravated > newCapacity) {
                fnShowNotification('Cure ferimentos antes de reduzir a Vitalidade.', 'error');
                return;
            }
            next = synchronizeDamage(next, damage);
        }
        characterRef.current = next;
        fnSetCharacter(next);
    };
    useEffect(() => setCompleted(Boolean(oCharacter.creationCompletedAt)), [oCharacter.creationCompletedAt]);

    useEffect(() => {
        if (view !== 'home' && oCharacter.gameType) {
            const savedDraft = writeStorage(STORAGE_KEYS.draft, JSON.stringify({ ...oCharacter, schemaVersion: SCHEMA_VERSION }));
            if (savedDraft.ok) {
                writeStorage(STORAGE_KEYS.draftSaveName, activeSaveName || '');
                setDraftSummary({ name: oCharacter.name, gameType: oCharacter.gameType });
                setSaveStatus('Rascunho salvo neste navegador');
            } else if (savedDraft.quotaExceeded) {
                setSaveStatus('Armazenamento local cheio. Exporte JSON para preservar suas escolhas.');
            } else {
                setSaveStatus('Não foi possível salvar o rascunho. Exporte JSON para preservar suas escolhas.');
            }
        }
    }, [oCharacter, view, activeSaveName]);
    const fnNormalizeCharacter = useCallback(parseCharacter, []);
    const aAdvantagesAndFlaws = useMemo(() => fnGetAdvantagesAndFlaws(fnT, oCharacter.gameType), [fnT, oCharacter.gameType]);
    const [bShowStorage, fnSetShowStorage] = useState(false);
    const [sStorageMode, fnSetStorageMode] = useState<'save' | 'load'>('save');
    const [oNotification, fnSetNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
    const [oActiveDetail, fnSetActiveDetail] = useState<{ title: string, content: React.ReactNode } | null>(null);

    const aSteps = CREATION_STEPS;
    const [panels, setPanels] = useState({ nature: 'tribe', capacities: 'attributes', powers: 'predator', resources: 'advantages' });
    const [draftSummary, setDraftSummary] = useState<{ name: string; gameType: GameType } | null>(() => {
        try {
            const raw = readStorage(STORAGE_KEYS.draft);
            if (raw) {
                const c = parseCharacter(JSON.parse(raw));
                return { name: c.name, gameType: c.gameType };
            }
        } catch {}
        return null;
    });
    const [completed, setCompleted] = useState(false);
    const [completionRequested, setCompletionRequested] = useState(false);
    const [saveStatus, setSaveStatus] = useState('');
    const [showExit, setShowExit] = useState(false);
    const [exitName, setExitName] = useState('');
    const [exitError, setExitError] = useState('');
    const requestHome = () => {
        setExitName(activeSaveName || oCharacter.name || 'Personagem sem nome');
        setExitError('');
        setShowExit(true);
    };
    const returnHome = (save: boolean) => {
        const name = exitName.trim();
        if (save) {
            if (!name) return;
            try {
                if (name !== activeSaveName && fifthSaveExists(name) && !window.confirm(fnT('storage.overwriteWarning'))) return;
            } catch { setExitError('Não foi possível acessar os arquivos salvos. Exporte JSON antes de sair.'); return; }
            if (!fnSaveCharacter(name)) { setExitError('Não foi possível salvar. Tente novamente ou exporte JSON antes de sair.'); return; }
        }
        try {
            if (!save) { clearFifthDraft(); setDraftSummary(null); }
        } catch { setExitError('Não foi possível remover o rascunho. Tente novamente.'); return; }
        setShowExit(false);
        fnSetShowStorage(false);
        fnSetActiveDetail(null);
        setCompletionRequested(false);
        setView('home');
        window.scrollTo({ top: 0 });
    };
    const allIssues = creationIssues(oCharacter);
    useEffect(() => {
        if (view === 'creator') writeStorage(STORAGE_KEYS.flowMeta, JSON.stringify({ step: nStep, panels }));
    }, [view, nStep, panels]);
    const goToIssue = (issue: string) => { const destination = issueDestination(issue, oCharacter); fnSetStep(destination.step); if (destination.panel) setPanels(prev => ({ ...prev, [destination.step === 3 ? 'capacities' : destination.step === 4 ? 'powers' : 'resources']: destination.panel })); };
    const displayIssue = (issue: string) => aSkillList.reduce((text, skill) => text.replace(skill, fnT('skills.list.' + skill)), issue);
    const aValidationIssues = allIssues.filter(issue => issueDestination(issue, oCharacter).step === nStep);
    const setPanel = (key: keyof typeof panels, value: string) => setPanels(prev => ({ ...prev, [key]: value }));

    useEffect(() => {
        if (!oCharacter.name) {
            const oIdentity = fnGenerateIdentity('pt', oCharacter.gameType);
            fnSetCharacter(prev => ({
                ...prev,
                name: oIdentity.name,
                sire: (oIdentity as any).sire,
                mentor: (oIdentity as any).mentor,
                concept: oIdentity.concept
            }));
        }
    }, []);

    const fnUpdateCharacter = (field: keyof Character, value: any) => {
        if(field==='attributes'){
            const current=characterRef.current,next={...current,attributes:value};
            const damage={health:characterDamage(current,'health'),willpower:characterDamage(current,'willpower')};
            if((['health','willpower'] as const).some(key=>damage[key].superficial+damage[key].aggravated>trackCapacity(next,key))){
                fnShowNotification('A trilha possui mais dano do que a nova capacidade. Revise os ferimentos antes de reduzir esse Atributo.','error');return;
            }
            fnApplyTransaction(prev=>synchronizeDamage({...prev,attributes:value},damage));return;
        }
        fnApplyTransaction(prev=>field==='damage'?synchronizeDamage(prev,value):field==='health'||field==='willpower'?setRemaining(prev,field,value):({...prev,[field]:value}));
    };

    const fnHandleAttributeChange = (attr: string, val: number) => {
        fnUpdateCharacter('attributes', { ...oCharacter.attributes, [attr]: val });
    };

    const fnHandleSkillChange = (skill: string, val: number) => {
        fnUpdateCharacter('skills', { ...oCharacter.skills, [skill]: val });
    };

    const fnShowNotification = (message: string, type: 'success' | 'error' = 'success') => {
        fnSetNotification({ message, type });
    };

    const fnRandomizeIdentity = () => {
        const oIdentity = fnGenerateIdentity('pt', oCharacter.gameType);
        fnSetCharacter(prev => ({
            ...prev,
            name: oIdentity.name,
            sire: (oIdentity as any).sire,
            mentor: (oIdentity as any).mentor,
            concept: oIdentity.concept
        }));
    };

    const fnSaveCharacter = (sName: string, finish = false) => {
        if (typeof window !== 'undefined') {
            try {
                const next = fnNormalizeCharacter({ ...oCharacter, schemaVersion: SCHEMA_VERSION, ...((finish || completionRequested) && allIssues.length === 0 ? { creationCompletedAt: oCharacter.creationCompletedAt || new Date().toISOString() } : {}) });
                const result = writeStorage(`${STORAGE_KEYS.fifthSavePrefix}${sName}`, JSON.stringify(next));
                if (!result.ok) {
                    fnShowNotification(result.quotaExceeded ? 'Armazenamento local cheio. Exporte JSON para preservar a ficha.' : fnT('storage.saveError'), 'error');
                    return false;
                }
                fnSetCharacter(next);
                setActiveSaveName(sName);
                fnShowNotification(fnT('storage.saveSuccess'));
                if ((finish || completionRequested) && allIssues.length === 0) { setCompleted(true); setView('sheet'); fnSetStep(REVIEW_STEP); }
                else if (oCharacter.creationCompletedAt) { setView('sheet'); fnSetStep(REVIEW_STEP); }
                setCompletionRequested(false);
                return true;
            } catch {
                fnShowNotification(fnT('storage.saveError'), 'error');
            }
        }
        return false;
    };

    const fnRequestSave = () => {
        if (activeSaveName) { fnSaveCharacter(activeSaveName); return; }
        fnSetStorageMode('save'); fnSetShowStorage(true);
    };

    const fnLoadCharacter = (sName: string) => {
        const sData = readFifthSaveRaw(sName);
        if (sData) {
            try {
                const oLoaded = JSON.parse(sData) as Partial<Character>;
                const normalized = fnNormalizeCharacter(oLoaded);
                fnSetCharacter(normalized);
                setActiveSaveName(sName);
                setView('sheet');
                fnSetStep(REVIEW_STEP);
                fnShowNotification(fnT('storage.loadSuccess'));
            } catch (e) {
                console.error('Failed to parse save', e);
                fnShowNotification(fnT('storage.loadError'), 'error');
            }
        }
    };

    const fnDeleteCharacter = (sName: string) => {
        deleteFifthSave(sName);
        fnShowNotification(fnT('storage.deleteSuccess', { name: sName }));
    };

    const fnResetCharacter = () => {
        if (window.confirm(fnT('common.resetWarning'))) {
            setActiveSaveName(null);
            const oIdentity = fnGenerateIdentity('pt', oCharacter.gameType);
            fnSetCharacter({
                ...oInitialCharacter,
                name: oIdentity.name,
                sire: (oIdentity as any).sire,
                mentor: (oIdentity as any).mentor,
                concept: oIdentity.concept
            });
            fnSetStep(1);
            setView('home');
            fnShowNotification(fnT('common.resetSuccess'));
        }
    };

    const fnExportJSON = () => {
        const sData = JSON.stringify({ ...oCharacter, schemaVersion: SCHEMA_VERSION }, null, 2);
        const blob = new Blob([sData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${oCharacter.name || 'character'}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const [, refreshClassicLibrary] = useState(0);

    async function openClassicCharacter(oLoaded: Record<string, unknown> | null) {
        const session = await importClassicCharacter(oLoaded);
        if (!session) return false;
        setView('home');
        setClassicSession(session);
        return true;
    }

    const fnImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 8 * 1024 * 1024) { fnShowNotification('JSON excede 8 MB.', 'error'); e.target.value=''; return; }
        const reader = new FileReader();
        reader.onerror = () => fnShowNotification('Não foi possível ler o arquivo.', 'error');
        reader.onload = async (event) => {
            try {
                const oLoaded = JSON.parse(event.target?.result as string);
                if (await openClassicCharacter(oLoaded)) return;
                const normalized=fnNormalizeCharacter(oLoaded);
                fnSetCharacter(normalized);
                setActiveSaveName(null);
                setView('sheet');
                fnSetStep(REVIEW_STEP);
                fnShowNotification(fnT('storage.importSuccess'));
            } catch (err) {
                console.error(err);
                fnShowNotification(err instanceof Error ? err.message : fnT('storage.importError'), "error");
            }
        };
        reader.readAsText(file);
        e.target.value = "";
    };

    // Prune invalid powers (amalgams/prerequisites) when disciplines change
    useEffect(() => {
        const oNewDisciplinePowers = { ...oCharacter.disciplinePowers };
        let bChanged = false;

        const oDetails = oDisciplineDetails;

        Object.keys(oNewDisciplinePowers).forEach(sDisc => {
            const aSelectedIds = oNewDisciplinePowers[sDisc];
            const oDiscDetails = oDetails[sDisc];
            if (!oDiscDetails) return;

            const aValidIds: string[] = [];
            // We need to check in order because prerequisites might depend on each other
            // but for simplicity we can just filter multiple times or use a more robust logic.
            // Standard discipline powers are linear enough.

            let aToFilter = [...aSelectedIds];
            let bFilterChanged = true;
            while (bFilterChanged) {
                bFilterChanged = false;
                const aNext = aToFilter.filter(sId => {
                    const oPower = oDiscDetails.powers.find(p => p.id === sId);
                    if (!oPower) return false;
                    // Level check
                    if (oPower.level > (oCharacter.disciplines[sDisc] || 0)) return false;

                    // Prerequisite check
                    if (!powerPrerequisitesMet(oPower,aToFilter)) return false;

                    // Amalgam check
                    if (oPower.amalgam) {
                        for (const oReq of oPower.amalgam) {
                            if ((oCharacter.disciplines[oReq.discipline] || 0) < oReq.level) return false;
                        }
                    }
                    return true;
                });

                if (aNext.length !== aToFilter.length) {
                    aToFilter = aNext;
                    bFilterChanged = true;
                    bChanged = true;
                }
            }
            oNewDisciplinePowers[sDisc] = aToFilter;
        });

        if (bChanged) {
            fnUpdateCharacter('disciplinePowers', oNewDisciplinePowers);
        }
    }, [oCharacter.disciplines, fnT]);

    const fnHandlePredatorTypeChange = (id:string,patch:Partial<Character>={}) => fnSetCharacter(prev=>changePredator(prev,aPredatorTypes,id,patch));
    const fnHandlePortraitChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const sBase64 = await fnProcessImage(file);
            fnUpdateCharacter('portraitUrl', sBase64);
        } catch (err: any) {
            const sCode = err?.message as string | undefined;
            const sKey = sCode && ['invalidFileType', 'fileTooLarge', 'canvasError', 'loadError', 'readError'].includes(sCode)
                ? `errors.image.${sCode}`
                : 'errors.image.generic';
            fnShowNotification(fnT(sKey), 'error');
        }
    };

    const renderStepContent = (override?:string):React.ReactNode => {
        const sStepId = override || aSteps[nStep - 1]?.id;
        const bIsWerewolf=oCharacter.gameType===GameType.Werewolf;
        const sThemeColor=bIsWerewolf?'text-emerald-300':'text-red-300';
        const sThemeAccent=sThemeColor;
        const sThemeBorder=bIsWerewolf?'border-emerald-800':'border-red-800';
        const sThemeBg='bg-gray-900';
        if(view==='sheet'&&oCharacter.creationCompletedAt&&['nature','capacities','powers'].includes(sStepId))return <section className="rounded-lg border border-gray-600 bg-gray-900 p-6 space-y-4"><h2 className="text-xl">Ficha em jogo</h2><p>A distribuição inicial foi encerrada. Use a evolução com XP para aumentar características e adquirir novos benefícios.</p><button className="rounded border p-3" onClick={()=>{setPanel('resources','experience');fnSetStep(5);}}>Evoluir com XP</button></section>;
        switch (sStepId) {
            case 'concept':
                return (
                    <GothicFrame>
                        <div className="flex flex-wrap justify-between items-center gap-3 mb-2">
                            <h2 className="text-2xl font-cinzel text-red-500">{fnT('concept.title')}</h2>
                            <Button 
                                variant="secondary" 
                                onClick={fnRandomizeIdentity} 
                                className="flex items-center gap-2 text-xs py-1 px-3 bg-gray-700 hover:bg-red-900 border border-gray-600 hover:border-red-500"
                                title={fnT('common.randomIdentity')}
                            >
                                <DiceIcon />
                                <span>{fnT('common.randomIdentity')}</span>
                            </Button>
                        </div>
                        <p className="text-gray-400 mb-6 italic">{fnT('concept.subtitle')}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                            <Input id="char-name" onGenerate={()=>fnUpdateCharacter('name',fnGenerateName('pt',undefined,oCharacter.gameType,oCharacter.name))} label={fnT('concept.name')} value={oCharacter.name} onChange={e => fnUpdateCharacter('name', e.target.value)} isWerewolf={oCharacter.gameType === GameType.Werewolf} />
                            <Input id="char-mentor" onGenerate={()=>{const key=oCharacter.gameType===GameType.Werewolf?'mentor':'sire';fnUpdateCharacter(key,fnGenerateName('pt',undefined,oCharacter.gameType,oCharacter[key]||''));}} label={oCharacter.gameType === GameType.Werewolf ? fnT('characterSheet.mentor') : fnT('concept.sire')} value={oCharacter.gameType === GameType.Werewolf ? (oCharacter.mentor || '') : oCharacter.sire} onChange={e => fnUpdateCharacter(oCharacter.gameType === GameType.Werewolf ? 'mentor' : 'sire', e.target.value)} placeholder={oCharacter.gameType === GameType.Werewolf ? fnT('concept.mentorPlaceholder') : fnT('concept.sirePlaceholder')} isWerewolf={oCharacter.gameType === GameType.Werewolf} />
                            <div className="md:col-span-2">
                                <TextArea autoGrow id="char-concept" onGenerate={()=>fnUpdateCharacter('concept',fnGenerateConcept('pt',undefined,oCharacter.gameType,oCharacter.concept).concept)} label={fnT('concept.concept')} value={oCharacter.concept} onChange={e => fnUpdateCharacter('concept', e.target.value)} placeholder={fnT('concept.conceptPlaceholder')} isWerewolf={oCharacter.gameType === GameType.Werewolf} />
                            </div>
                            <div><TextArea autoGrow id="char-ambition" onGenerate={()=>fnUpdateCharacter('ambition',generateStoryIdea(oCharacter.gameType,'ambition',oCharacter.ambition))} label={fnT('concept.ambition')} value={oCharacter.ambition} onChange={e => fnUpdateCharacter('ambition', e.target.value)} placeholder={fnT('concept.ambitionPlaceholder')} isWerewolf={oCharacter.gameType === GameType.Werewolf} /></div>
                            <div><TextArea autoGrow id="char-desire" onGenerate={()=>fnUpdateCharacter('desire',generateStoryIdea(oCharacter.gameType,'desire',oCharacter.desire))} label={fnT('concept.desire')} value={oCharacter.desire} onChange={e => fnUpdateCharacter('desire', e.target.value)} placeholder={fnT('concept.desirePlaceholder')} isWerewolf={oCharacter.gameType === GameType.Werewolf} /></div>
                             <div className="md:col-span-2">
                                <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1.5">
                                    {fnT('concept.portrait')}
                                </label>
                                <div className="flex items-center gap-4">
                                    {oCharacter.portraitUrl && (
                                        <div className="w-16 h-16 rounded overflow-hidden border border-gray-700 flex-shrink-0">
                                            <img src={oCharacter.portraitUrl} alt="Portrait preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <label className={`flex-grow cursor-pointer bg-gray-950/60 backdrop-blur-sm border border-gray-800/80 rounded-lg px-4 py-2.5 text-gray-400 text-sm transition-all duration-200 hover:border-gray-600 flex items-center justify-center gap-2 ${oCharacter.gameType === GameType.Werewolf ? 'hover:border-emerald-500/50' : 'hover:border-red-500/50'}`}>
                                        <span className="truncate">{oCharacter.portraitUrl ? fnT('concept.changePortrait') : fnT('concept.portraitPlaceholder')}</span>
                                        <input type="file" className="hidden" accept="image/*" onChange={fnHandlePortraitChange} />
                                    </label>
                                    {oCharacter.portraitUrl && (
                                        <button
                                            onClick={() => fnUpdateCharacter('portraitUrl', '')}
                                            className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                            title={fnT('buttons.delete')}
                                        >
                                            <TrashIcon />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </GothicFrame>
                );
            case 'clan':
                {
                    const aClanKeys = Object.keys(oClanDetails) as Clan[];
                    return (
                        <div className="text-center space-y-4">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-cinzel text-red-500">{fnT('clan.title')}</h2>
                            </div>

                            <div className="app-sticky-tools bg-black/40 p-4 rounded-xl border border-red-900/30 sticky z-30 backdrop-blur-md shadow-2xl">
                                <div className="flex flex-wrap justify-center gap-2">
                                    {aClanKeys.map(sClan => (
                                        <button
                                            key={sClan}
                                            onClick={() => {if(sClan===oCharacter.clan)return;fnHandlePredatorTypeChange('');fnSetCharacter(prev=>({...prev,clan:sClan,disciplines:{},disciplinePowers:{},...(sClan===Clan.ThinBlood?{generation:14,bloodPotency:0}:{generation:13,bloodPotency:1})}));}}
                                            className={`
                                                px-4 py-2 rounded-lg border font-cinzel text-sm transition-all duration-300
                                                ${oCharacter.clan === sClan
                                                    ? 'bg-red-900 border-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)] scale-105'
                                                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-red-800 hover:text-red-400'}
                                            `}
                                        >
                                            {oClanDetails[sClan].name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {oCharacter.clan && oClanDetails[oCharacter.clan as Clan] ? (
                                <GothicFrame className="text-left animate-fadeIn">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        <div className="lg:col-span-2 space-y-4">
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-red-900/30 pb-4">
                                                <h3 className="text-3xl sm:text-4xl font-cinzel text-red-500">{oClanDetails[oCharacter.clan as Clan].name}</h3>
                                                <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-center sm:items-end justify-center sm:justify-end w-full sm:w-auto">
                                                    {oClanDetails[oCharacter.clan as Clan].disciplines.map(d => (
                                                    <span key={d} className="px-3 py-1 bg-red-900/20 border border-red-900/40 rounded text-xs text-red-400 font-bold uppercase tracking-widest w-full sm:w-auto text-center">
                                                        {oDisciplineDetails[d.toLowerCase()]?.name || d}
                                                    </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-gray-300 leading-relaxed italic text-lg">{oClanDetails[oCharacter.clan as Clan].description}</p>
                                            <FifthEditionClanReference id={oCharacter.clan} />
                                        </div>

                                        <div className="space-y-6 bg-black/40 p-6 rounded-xl border border-red-900/20">
                                            <ReferenceDisclosure title={fnT('characterSheet.clanBane')}>
                                                <div className="space-y-2 text-sm text-gray-300 leading-relaxed">
                                                    {(fifthEditionClan(oCharacter.clan)?.bane ?? oClanDetails[oCharacter.clan as Clan].bane).split('\n\n').map((paragraph, idx) => (
                                                        <p key={idx}>{paragraph}</p>
                                                    ))}
                                                </div>
                                            </ReferenceDisclosure>
                                            <ReferenceDisclosure title={fnT('characterSheet.clanCompulsion')}>
                                                <div className="space-y-2 text-sm text-gray-300 leading-relaxed">
                                                    {(fifthEditionClan(oCharacter.clan)?.compulsion ?? oClanDetails[oCharacter.clan as Clan].compulsion).split('\n\n').map((paragraph, idx) => (
                                                        <p key={idx}>{paragraph}</p>
                                                    ))}
                                                </div>
                                            </ReferenceDisclosure>
                                        </div>
                                    </div>
                                    <BookSources sourceKey={'clan:'+oCharacter.clan}/>
                                </GothicFrame>
                            ) : (
                                <div className="py-20 flex flex-col items-center justify-center opacity-30">
                                    <RoseIcon className="w-32 h-32 text-red-900 animate-pulse" />
                                    <p className="text-red-800 font-cinzel mt-4 tracking-widest">{fnT('common.selectClanToSeeDetails')}</p>
                                </div>
                            )}
                        </div>
                    );
                }
            case 'tribe':
                {
                    const aTribeKeys = Object.keys(oTribeDetails) as Tribe[];
                    return (
                        <div className="text-center space-y-4">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-cinzel text-emerald-500">{fnT('steps.tribe')}</h2>
                            </div>

                            <div className="app-sticky-tools bg-black/40 p-4 rounded-xl border border-emerald-900/30 sticky z-30 backdrop-blur-md shadow-2xl">
                                <div className="flex flex-wrap justify-center gap-2">
                                    {aTribeKeys.map(sTribe => (
                                        <button
                                            key={sTribe}
                                            onClick={() => fnSetCharacter(prev=>({...prev,tribe:sTribe,gifts:[],renown:{glory:0,honor:0,wisdom:0,[W5_TRIBES[sTribe].renown]:2}}))}
                                            className={`
                                                px-4 py-2 rounded-lg border font-cinzel text-sm transition-all duration-300
                                                ${oCharacter.tribe === sTribe
                                                    ? 'bg-emerald-900 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] scale-105'
                                                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-emerald-800 hover:text-emerald-400'}
                                            `}
                                        >
                                            {oTribeDetails[sTribe].name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {oCharacter.tribe && oTribeDetails[oCharacter.tribe as Tribe] ? (
                                <GothicFrame className="text-left animate-fadeIn border-emerald-900/30">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        <div className="lg:col-span-2 space-y-4">
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-emerald-900/30 pb-4">
                                                <h3 className="text-3xl sm:text-4xl font-cinzel text-emerald-500">{oTribeDetails[oCharacter.tribe as Tribe].name}</h3>
                                                <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-center sm:items-end justify-center sm:justify-end w-full sm:w-auto">
                                                    {oTribeDetails[oCharacter.tribe as Tribe].gifts.map(g => (
                                                    <span key={g} className="px-3 py-1 bg-emerald-900/20 border border-emerald-900/40 rounded text-xs text-emerald-400 font-bold uppercase tracking-widest w-full sm:w-auto text-center">
                                                        {oDisciplineDetails[g]?.name || g}
                                                    </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-gray-300 leading-relaxed italic text-lg">{oTribeDetails[oCharacter.tribe as Tribe].description}</p>
                                            <FifthEditionTribeReference id={oCharacter.tribe} />
                                        </div>

                                        <div className="space-y-6 bg-black/40 p-6 rounded-xl border border-emerald-900/20">
                                            <ReferenceDisclosure title={fnT('compendium.favor')}>
                                                <div className="space-y-2 text-sm text-gray-300 leading-relaxed">
                                                    {(fifthEditionTribe(oCharacter.tribe)?.favor ?? oTribeDetails[oCharacter.tribe as Tribe].favor).split('\n\n').map((paragraph, idx) => (
                                                        <p key={idx}>{paragraph}</p>
                                                    ))}
                                                </div>
                                            </ReferenceDisclosure>
                                            <ReferenceDisclosure title={fnT('compendium.bane')}>
                                                <div className="space-y-2 text-sm text-gray-300 leading-relaxed">
                                                    {(fifthEditionTribe(oCharacter.tribe)?.bane ?? oTribeDetails[oCharacter.tribe as Tribe].bane).split('\n\n').map((paragraph, idx) => (
                                                        <p key={idx}>{paragraph}</p>
                                                    ))}
                                                </div>
                                            </ReferenceDisclosure>
                                        </div>
                                    </div>
                                    <BookSources sourceKey={'tribe:'+oCharacter.tribe}/>
                                </GothicFrame>
                            ) : (
                                <div className="py-20 flex flex-col items-center justify-center opacity-30">
                                    <ClawIcon className="w-32 h-32 text-emerald-900 animate-pulse" />
                                    <p className="text-emerald-800 font-cinzel mt-4 tracking-widest">{fnT('common.selectTribeToSeeDetails')}</p>
                                </div>
                            )}
                        </div>
                    );
                }
            case 'auspice':
                {
                    const aAuspiceKeys = Object.keys(oAuspiceDetails) as Auspice[];
                    return (
                        <div className="text-center space-y-4">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-cinzel text-emerald-500">{fnT('steps.auspice')}</h2>
                            </div>

                            <div className="app-sticky-tools bg-black/40 p-4 rounded-xl border border-emerald-900/30 sticky z-30 backdrop-blur-md shadow-2xl">
                                <div className="flex flex-wrap justify-center gap-2">
                                    {aAuspiceKeys.map(sAuspice => (
                                        <button
                                            key={sAuspice}
                                            onClick={() => fnUpdateCharacter('auspice', sAuspice)}
                                            className={`
                                                px-4 py-2 rounded-lg border font-cinzel text-sm transition-all duration-300
                                                ${oCharacter.auspice === sAuspice
                                                    ? 'bg-emerald-900 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] scale-105'
                                                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-emerald-800 hover:text-emerald-400'}
                                            `}
                                        >
                                            {oAuspiceDetails[sAuspice].name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {oCharacter.auspice && oAuspiceDetails[oCharacter.auspice as Auspice] ? (
                                <GothicFrame className="text-left animate-fadeIn border-emerald-900/30">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center border-b border-emerald-900/30 pb-4">
                                            <h3 className="text-4xl font-cinzel text-emerald-500">{oAuspiceDetails[oCharacter.auspice as Auspice].name}</h3>
                                        </div>
                                        <p className="text-gray-300 leading-relaxed italic text-lg">{oAuspiceDetails[oCharacter.auspice as Auspice].description}</p>
                                        <FifthEditionAuspiceReference id={oCharacter.auspice} />
                                    </div>
                                    <BookSources sourceKey={'auspice:'+oCharacter.auspice}/>
                                </GothicFrame>
                            ) : (
                                <div className="py-20 flex flex-col items-center justify-center opacity-30">
                                    <WolfCubIcon className="w-32 h-32 text-emerald-900 animate-pulse" />
                                    <p className="text-emerald-800 font-cinzel mt-4 tracking-widest">{fnT('common.selectAuspiceToSeeDetails')}</p>
                                </div>
                            )}
                        </div>
                    );
                }
            case 'attributes':
                return (
                    <div className="text-center">
                        <PointAllocator 
                            items={aAttributeList} 
                            values={oCharacter.attributes} 
                            onChange={fnHandleAttributeChange} 
                            pool={ATTRIBUTE_POOL_DISTR}
                            translationPrefix="attributes.list"
                            baseValue={1}
                            colorClass={oCharacter.gameType === GameType.Werewolf ? "bg-green-900/40" : "bg-red-900/40"}
                            accentColorClass={oCharacter.gameType === GameType.Werewolf ? "border-green-500 shadow-[0_0_15px_rgba(22,163,74,0.5)] ring-1 ring-green-400" : "border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)] ring-1 ring-red-400"}
                        />
                    </div>
                );
            case 'skills':
                return (
                    <SkillDistribution character={oCharacter} onChange={patch=>fnSetCharacter(prev=>({...prev,...patch}))}>
                        <PointAllocator 
                            items={aSkillList} 
                            values={oCharacter.skills} 
                            onChange={fnHandleSkillChange} 
                            pool={oCharacter.skillPath?oSkillPaths[oCharacter.skillPath]:[]}
                            translationPrefix="skills.list"
                            colorClass={oCharacter.gameType === GameType.Werewolf ? "bg-green-900/40" : "bg-red-900/40"}
                            accentColorClass={oCharacter.gameType === GameType.Werewolf ? "border-green-500 shadow-[0_0_15px_rgba(22,163,74,0.5)] ring-1 ring-green-400" : "border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)] ring-1 ring-red-400"}
                        />
                    </SkillDistribution>
                );
            case 'nature':
                return bIsWerewolf?<CreationTabs items={[{id:'tribe',label:'Tribo'},{id:'auspice',label:'Augúrio'}]} active={panels.nature} onChange={id=>setPanel('nature',id)}>{id=>renderStepContent(id)}</CreationTabs>:renderStepContent('clan');
            case 'capacities':
                return <CreationTabs items={[{id:'attributes',label:'Atributos'},{id:'skills',label:'Habilidades'},{id:'specialties',label:'Especializações'}]} active={panels.capacities} onChange={id=>setPanel('capacities',id)}>{id=>id==='specialties'?<SpecialtyEditor character={oCharacter} onChange={fnUpdateCharacter}/>:renderStepContent(id)}</CreationTabs>;
            case 'powers':
                return bIsWerewolf?renderStepContent('wolf'):<CreationTabs items={oCharacter.clan===Clan.ThinBlood?[{id:'thinblood',label:'Méritos e Defeitos'},{id:'disciplines',label:'Disciplinas e fórmulas'}]:[{id:'predator',label:'Alimentação'},{id:'disciplines',label:'Disciplinas e poderes'},...(((oCharacter.disciplines.bloodsorcery||0)>0||(oCharacter.disciplines.oblivion||0)>0)?[{id:'bloodrituals',label:'Rituais e cerimônias'}]:[])]} active={panels.powers} onChange={id=>setPanel('powers',id)}>{id=>renderStepContent(id)}</CreationTabs>;
            case 'bloodrituals':
                return <BloodRitualPicker character={oCharacter} onChange={fnUpdateCharacter}/>;
            case 'resources':
                return <ResourceChoices character={oCharacter} onTransaction={fnApplyTransaction} onChange={fnUpdateCharacter} panel={panels.resources} onPanel={id=>setPanel('resources',id)}/>;
            case 'predator':
            case 'disciplines':
            case 'thinblood':
            case 'wolf':
                return (
                    <div className="text-center space-y-4">

                        
                        {sStepId==='wolf' ? <WerewolfCreation character={oCharacter} onChange={fnUpdateCharacter}/> : sStepId==='thinblood'?<ThinBloodCreation character={oCharacter} onChange={fnUpdateCharacter}/>:sStepId==='disciplines'?(<>
                                                {/* Disciplines / Gifts Section */}
                        <GothicFrame className="text-left">
                            <h3 className={`text-xl font-bold ${sThemeAccent} mb-2 border-b border-gray-700 pb-2`}>
                                {bIsWerewolf ? fnT('characterSheet.gifts') : fnT('finishingTouches.disciplines.title')}
                            </h3>
                            <p className="text-gray-400 mb-2">
                                {bIsWerewolf 
                                    ? fnT('finishingTouches.gifts.subtitle')
                                    : fnT('finishingTouches.disciplines.subtitle')}
                            </p>

                            {/* Point Pool Indicator */}
                            <div className="mb-4 flex flex-col items-center p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                                {(() => {
                                    const oPredatorType = characterPredator(oCharacter,aPredatorTypes);
                                    const aCreationPool = oCharacter.clan===Clan.ThinBlood?[...(oCharacter.thinMerits?.includes('alchemist')?[1]:[]),...(oCharacter.thinMerits?.includes('affinity')?[1]:[])]:oDisciplineCreationPools[oCharacter.gameType as GameType] || [];

                                    const oDiscs = { ...oCharacter.disciplines };
                                    if (oPredatorType?.disciplineAdd) {
                                        const d = oPredatorType.disciplineAdd.discipline;
                                        if (oDiscs[d]) oDiscs[d] -= oPredatorType.disciplineAdd.dots;
                                        if (oDiscs[d] === 0) delete oDiscs[d];
                                    }

                                    const aAssigned = Object.values(oDiscs).filter(v => (v as number) > 0);
                                    const aSortedPool = [...aCreationPool].sort((a, b) => b - a);

                                    const oUsage = aSortedPool.reduce((acc, val) => {
                                        acc[val] = (acc[val] || 0) + 1;
                                        return acc;
                                    }, {} as Record<number, number>);

                                    const oUsed = aAssigned.reduce((acc, val) => {
                                        const nVal = val as number;
                                        acc[nVal] = (acc[nVal] || 0) + 1;
                                        return acc;
                                    }, {} as Record<number, number>);

                                    const bIsComplete = aSortedPool.every(val => (oUsed[val] || 0) >= (oUsage[val] || 0));

                                    return (
                                        <>
                                            <span className={`text-xs font-bold uppercase tracking-widest mb-2 ${bIsComplete ? 'text-green-500' : 'text-red-400'}`}>
                                                {fnT('common.poolDistribution')}
                                                {bIsComplete && <CheckCircle />}
                                            </span>
                                            <div className="flex gap-4">
                                                {Object.keys(oUsage).sort((a, b) => parseInt(b) - parseInt(a)).map(k => {
                                                    const val = parseInt(k);
                                                    const total = oUsage[val];
                                                    const used = Math.min(total, oUsed[val] || 0);
                                                    return (
                                                        <div key={val} className="flex flex-col items-center">
                                                            <span className="text-[10px] text-gray-500 mb-1 uppercase">{val} {fnT('compendium.dots')}</span>
                                                            <div className="flex gap-1">
                                                                {[...Array(total)].map((_, i) => (
                                                                    <div key={i} className={`w-3 h-3 rounded-full border ${i < used ? (bIsWerewolf ? 'bg-green-600 border-green-400 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-red-600 border-red-400 shadow-[0_0_8px_rgba(220,38,38,0.4)]') : 'bg-gray-800 border-gray-600'}`}></div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                                {oPredatorType?.disciplineAdd && (
                                                    <div className="flex flex-col items-center opacity-60">
                                                        <span className="text-[10px] text-gray-500 mb-1 uppercase">{fnT('compendium.predator')}</span>
                                                        <div className="w-3 h-3 rounded-full border bg-purple-600 border-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.4)]"></div>
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    );
                                })()}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
                                {(() => {
                                    const aBaseDiscs = bIsWerewolf
                                        ? Array.from(new Set([
                                            ...(oCharacter.tribe ? oTribeDetails[oCharacter.tribe].gifts : []),
                                            ...(oCharacter.auspice ? oAuspiceDetails[oCharacter.auspice].gifts : [])
                                          ]))
                                        : (oCharacter.clan===Clan.ThinBlood?(oCharacter.thinMerits?.includes('alchemist')?['thinbloodalchemy']:[]):oCharacter.clan ? oClanDetails[oCharacter.clan].disciplines : []);
                                    const aActiveDiscs = Object.keys(oCharacter.disciplines);
                                    const aAllDiscs = Array.from(new Set([...aBaseDiscs, ...aActiveDiscs]));

                                    if (aAllDiscs.length === 0) {
                                        return (
                                            <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-dashed border-gray-700 bg-gray-900/60 p-4 text-center text-sm text-gray-400">
                                                {bIsWerewolf ? fnT('finishingTouches.gifts.subtitle') : fnT('finishingTouches.disciplines.subtitle')}
                                            </div>
                                        );
                                    }

                                    return aAllDiscs.map(sDisc => {
                                        const nDots = oCharacter.disciplines[sDisc] || 0;
                                        const oDetails = oDisciplineDetails[sDisc.toLowerCase()];
                                        const oPredatorType = characterPredator(oCharacter,aPredatorTypes);
                                        const bIsPredatorDisc = oPredatorType?.disciplineAdd?.discipline === sDisc;
                                        const nPredatorDots = bIsPredatorDisc ? oPredatorType?.disciplineAdd?.dots || 0 : 0;

                                        return (
                                            <div key={sDisc} className="bg-gray-800 p-3 rounded-lg border border-gray-700 min-w-0">
                                                <div className="flex flex-wrap justify-between items-center gap-3 mb-2">
                                                    <div className="flex flex-col">
                                                        <h4 className="font-bold text-gray-200 break-words"><HelpLabel title={oDetails?.name||sDisc} content={oDetails?<DisciplineReference discipline={oDetails}/>:undefined}>{oDetails?.name||sDisc}</HelpLabel></h4>
                                                        <div className="flex gap-1">
                                                            {!aBaseDiscs.includes(sDisc) && (
                                                                <span className="text-[9px] uppercase text-gray-500 font-bold">{fnT('common.unknown')}</span>
                                                            )}
                                                            {bIsPredatorDisc && (
                                                                <span className="text-[9px] uppercase text-purple-500 font-bold">{fnT('characterSheet.predatorType')}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-shrink-0 space-x-1">
                                                        {[1, 2, 3, 4, 5].map(n => {
                                                            const bIsPredatorFilled = n <= nPredatorDots;
                                                            return (
                                                            <button
                                                                key={n}
                                                                disabled={bIsPredatorFilled}
                                                                onClick={() => {
                                                                    const nNewVal = nDots === n ? nPredatorDots : n;

                                                                    // Validation: Can only assign values from the pool
                                                                    const aCreationPool = oCharacter.clan===Clan.ThinBlood?[...(oCharacter.thinMerits?.includes('alchemist')?[1]:[]),...(oCharacter.thinMerits?.includes('affinity')?[1]:[])]:oDisciplineCreationPools[oCharacter.gameType as GameType] || [];
                                                                    const oCurrentDiscs = { ...oCharacter.disciplines, [sDisc]: nNewVal };
                                                                    const oPredatorType = characterPredator(oCharacter,aPredatorTypes);
                                                                    if (oPredatorType?.disciplineAdd) {
                                                                        const d = oPredatorType.disciplineAdd.discipline;
                                                                        if (oCurrentDiscs[d]) oCurrentDiscs[d] -= oPredatorType.disciplineAdd.dots;
                                                                        if (oCurrentDiscs[d] === 0) delete oCurrentDiscs[d];
                                                                    }

                                                                    const aAssigned = Object.values(oCurrentDiscs).filter(v => (v as number) > 0);
                                                                    const aSortedPool = [...aCreationPool].sort((a, b) => b - a);

                                                                    const oUsage = aSortedPool.reduce((acc, val) => {
                                                                        acc[val] = (acc[val] || 0) + 1;
                                                                        return acc;
                                                                    }, {} as Record<number, number>);

                                                                    const oUsed = aAssigned.reduce((acc, val) => {
                                                                        const nVal = val as number;
                                                                        acc[nVal] = (acc[nVal] || 0) + 1;
                                                                        return acc;
                                                                    }, {} as Record<number, number>);

                                                                    // Total creation dots available
                                                                    const nTotalCreationDots = aCreationPool.reduce((acc, v) => acc + v, 0);

                                                                    // Check total creation dots spent including this change
                                                                    const oNewDiscs = { ...oCharacter.disciplines, [sDisc]: nNewVal };
                                                                    if (oPredatorType?.disciplineAdd) {
                                                                        const d = oPredatorType.disciplineAdd.discipline;
                                                                        if (oNewDiscs[d]) oNewDiscs[d] -= oPredatorType.disciplineAdd.dots;
                                                                        if (oNewDiscs[d] === 0) delete oNewDiscs[d];
                                                                    }

                                                                    const nNewCreationSpent = Object.values(oNewDiscs).reduce((acc, v) => (acc as number) + (v as number || 0), 0);

                                                                    if ((nNewCreationSpent as number) <= (nTotalCreationDots as number) || nNewVal <= nPredatorDots) {
                                                                        fnUpdateCharacter('disciplines', { ...oCharacter.disciplines, [sDisc]: nNewVal });
                                                                    }
                                                                }}
                                                                className={`w-4 h-4 rounded-full border border-gray-500 transition-all duration-200 ${nDots >= n ? (bIsPredatorFilled ? 'bg-purple-600 border-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.4)]' : bIsWerewolf ? 'bg-green-600 border-green-400 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-red-600 border-red-400 shadow-[0_0_8px_rgba(220,38,38,0.4)]') : 'bg-gray-900 hover:border-gray-300'}`}
                                                            />
                                                        )})}
                                                    </div>
                                                </div>
                                                {nDots > 0 && oDetails && (
                                                    <DisciplinePowerSelector
                                                        disciplineKey={sDisc}
                                                        dots={nDots}
                                                        selectedPowerIds={oCharacter.disciplinePowers[sDisc] || []}
                                                        onSelectPowers={(ids) => fnUpdateCharacter('disciplinePowers', { ...oCharacter.disciplinePowers, [sDisc]: ids })}
                                                        disciplineDetails={oDetails}
                                                        allDisciplines={oCharacter.disciplines}
                                                    />
                                                )}
                                                {!aBaseDiscs.includes(sDisc) && nDots === 0 && (
                                                    <button
                                                        className="text-[10px] text-red-900 hover:text-red-500 uppercase font-bold mt-2 transition-colors"
                                                        onClick={() => {
                                                            const oNewDiscs = { ...oCharacter.disciplines };
                                                            delete oNewDiscs[sDisc];
                                                            fnUpdateCharacter('disciplines', oNewDiscs);
                                                        }}
                                                    >
                                                        {fnT('buttons.delete')}
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    });
                                })()}
                            </div>

                            <div className="mt-6"><CatalogPicker label="Disciplinas disponíveis" selected={[]} onToggle={id=>fnUpdateCharacter('disciplines',{...oCharacter.disciplines,[id]:0})} options={VAMPIRE_DISCIPLINES.filter(id=>!(id in oCharacter.disciplines)).map(id=>({id,name:oDisciplineDetails[id]?.name||id,summary:oDisciplineDetails[id]?.description,details:oDisciplineDetails[id]?<DisciplineReference discipline={oDisciplineDetails[id]}/>:undefined,unavailable:id==='thinbloodalchemy'?(oCharacter.clan!==Clan.ThinBlood||!oCharacter.thinMerits?.includes('alchemist')?'Exige Alquimista Sangue-Ralo.':undefined):oCharacter.clan===Clan.ThinBlood&&!oCharacter.thinMerits?.includes('affinity')?'Exige Afinidade com Disciplina.':undefined}))}/></div>
                        </GothicFrame>

                        </>):null}
                        {sStepId==='predator'&&<div className="space-y-5">
                        <p className="text-sm text-gray-300">Como você se alimenta? O predador concede benefícios adicionais e pode alterar suas Disciplinas.</p>
                        <CatalogPicker label="Tipo de predador" selected={oCharacter.predatorType?[oCharacter.predatorType]:[]} onToggle={id=>fnHandlePredatorTypeChange(id===oCharacter.predatorType?'':id)} options={aPredatorTypes.map(pt=>({id:pt.id,name:pt.name.replace('[Comunitário / opcional] ',''),summary:pt.description.split('. ')[0],unavailable:oCharacter.clan===Clan.Ventrue&&['farmer','bagger'].includes(pt.id)?'Incompatível com Ventrue.':pt.id==='farmer'&&oCharacter.bloodPotency>=3?'Exige Potência de Sangue menor que 3.':undefined,details:<><p>{pt.description}</p><PredatorBenefits predator={pt} preview/><HuntingReference predator={pt}/><p>{pt.source}</p></>}))}/>
                        {characterPredator(oCharacter,aPredatorTypes)&&<PredatorCustomization character={oCharacter} predator={characterPredator(oCharacter,aPredatorTypes)!} onChange={patch=>fnHandlePredatorTypeChange(oCharacter.predatorType,patch)} disciplineName={key=>oDisciplineDetails[key]?.name||key}/>}
                        {(()=>{const p=characterPredator(oCharacter,aPredatorTypes);const choices=p?.specialtyOptions||[];return choices.length>0&&<CatalogPicker label="Especialização do predador" selected={choices.filter(o=>oCharacter.specialties.some(s=>s.skill===o.skill&&s.name===o.name)).map(o=>o.skill+':'+o.name)} options={choices.map(o=>({id:o.skill+':'+o.name,name:`${fnT('skills.list.'+o.skill)}: ${o.name}`,summary:'Benefício adicional do predador.'}))} onToggle={id=>{const choice=choices.find(o=>o.skill+':'+o.name===id);const other=oCharacter.specialties.filter(s=>!choices.some(o=>o.name===s.name&&o.skill===s.skill));if(choice)fnUpdateCharacter('specialties',oCharacter.specialties.some(s=>s.skill===choice.skill&&s.name===choice.name)?other:[...other,choice]);}}/>;})()}
                        </div>}
                    </div>
                );
            case 'sheet':
                return (
                    <DiceRoller character={oCharacter} onUpdate={fnApplyTransaction}>
                    <CharacterSheet 
                        character={oCharacter} editable={view==='creator'}
                        onChange={fnUpdateCharacter}
                        onAdvance={()=>{setPanel('resources','experience');fnSetStep(5);setView('creator');}}
                        onUpdateHunger={(h) => fnUpdateCharacter('hunger', h)} 
                        onUpdateHumanity={(h) => fnUpdateCharacter('humanity', h)}
                        onUpdateWillpower={(w) => fnUpdateCharacter('willpower', w)}
                        onUpdateHealth={(h) => fnUpdateCharacter('health', h)}
                        onUpdateRage={(r) => fnUpdateCharacter('rage', r)}
                        onUpdateHarano={(h) => fnUpdateCharacter('harano', h)}
                        onUpdateHauglosk={(h) => fnUpdateCharacter('hauglosk', h)}
                        onBack={requestHome}
                        onSave={fnRequestSave}
                    /></DiceRoller>
                );
            default:
                return null;
        }
    };

    if (classicSession) {
        const closeClassic = () => setClassicSession(null);
        const renderClassic = () => {
            switch (classicSession.kind) {
                case 'sf20': return <SF20Creation storageKey={classicSession.key} onBack={closeClassic} />;
                case 'm20': return <M20Creation key={classicSession.key} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'c20': return <C20Creation key={classicSession.key} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'expansion': return <ExpansionCreation edition={classicSession.edition} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'wraith': return <WraithCreation edition={classicSession.edition} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'orient': return <OrientCreation storageKey={classicSession.key} onBack={closeClassic} />;
                case 'w2': return <W2Creation edition={classicSession.edition} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'other': return <OtherClassicCreation edition={classicSession.edition} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'exalted': return <ExaltedCreation edition={classicSession.edition} storageKey={classicSession.key} onBack={closeClassic} />;
                case 'darkMage': return <DarkMageCreation storageKey={classicSession.key} onBack={closeClassic} />;
                case 'v20': return <V20Creation storageKey={classicSession.key} onBack={closeClassic} />;
            }
        };
        return (
            <div key={classicSession.key} className="min-h-screen clean-creation" style={gothicBackgroundStyle}>
                <Suspense fallback={<p role="status">Carregando criação…</p>}>{renderClassic()}</Suspense>
            </div>
        );
    }

    if (view === 'home') {
        const libs = loadClassicLibraries();
        const fifthSaves = listFifthSaves();
        const deleteClassicKey = (key: string, label: string) => {
            if (removeStorage(key)) {
                refreshClassicLibrary(revision => revision + 1);
            } else {
                fnShowNotification(`Não foi possível excluir a ficha ${label}.`, 'error');
            }
        };
        return (
            <div className="min-h-screen clean-creation" style={gothicBackgroundStyle}>
                <StartScreen
                    onLibraryOpen={() => refreshClassicLibrary(value => value + 1)}
                    fifthSaves={fifthSaves}
                    onOpenFifth={fnLoadCharacter}
                    onDeleteFifth={name => { fnDeleteCharacter(name); refreshClassicLibrary(value => value + 1); }}
                    draft={draftSummary}
                    v1Characters={libs.v1Characters}
                    otherCharacters={libs.otherCharacters}
                    onStartClassicNpc={async (edition, role, scale) => {
                        const { generateClassicNpc } = await import('./lib/classicNpc');
                        if (!await openClassicCharacter(await generateClassicNpc(edition, role, scale, 'pt'))) {
                            throw new Error('A edição escolhida não tem um criador de fichas associado.');
                        }
                    }}
                    expansionCharacters={libs.expansionCharacters}
                    onStartExpansion={(edition, key) => setClassicSession({ kind: 'expansion', edition, key: key ?? expansionKey(edition) })}
                    wraithCharacters={libs.wraithCharacters}
                    onStartWraith={(edition, key) => setClassicSession({ kind: 'wraith', edition, key: key ?? wraithSaveKey(edition) })}
                    w2Characters={libs.w2Characters}
                    w3Characters={libs.w3Characters}
                    onStartW2={async (edition, key) => {
                        if (key) try {
                            const { parseW2 } = await import('./lib/w2');
                            parseW2(JSON.parse(readStorage(key) ?? 'null'));
                        } catch {
                            fnShowNotification('Não foi possível abrir a ficha de Lobisomem. O arquivo salvo foi preservado.', 'error');
                            return;
                        }
                        setClassicSession({ kind: 'w2', edition, key: key ?? w2SaveKey(edition) });
                    }}
                    orientCharacters={libs.orientCharacters}
                    onStartOrient={key => setClassicSession({ kind: 'orient', key: key ?? orientSaveKey() })}
                    ebonyCharacters={libs.ebonyCharacters}
                    onStartEbony={key => setClassicSession({ kind: 'v20', key: key ?? newV20SaveKey('ebony') })}
                    exaltedCharacters={libs.exaltedCharacters}
                    onStartExalted={(edition, key) => setClassicSession({ kind: 'exalted', edition, key: key ?? exaltedSaveKey(edition) })}
                    historicalCharacters={{
                        medieval: libs.medievalCharacters,
                        ghoul: libs.ghoulCharacters,
                        victorian: libs.victorianCharacters,
                        darkMage: libs.darkMageCharacters,
                    }}
                    onStartHistorical={(edition, key) => edition === 'darkMage'
                        ? setClassicSession({ kind: 'darkMage', key: key ?? darkMageSaveKey() })
                        : setClassicSession({ kind: 'v20', key: key ?? newV20SaveKey(edition) })}
                    v3Characters={libs.v3Characters}
                    onStartV3={key => setClassicSession({ kind: 'v20', key: key ?? newV20SaveKey('v3') })}
                    onStartV1={key => setClassicSession({ kind: 'v20', key: key ?? newV20SaveKey('v1') })}
                    onStartOther={(edition, key) => setClassicSession({ kind: 'other', edition, key: key ?? otherSaveKey(edition) })}
                    sf20Characters={libs.sf20Characters}
                    onStartSF20={key => setClassicSession({ kind: 'sf20', key: key ?? fighterKey() })}
                    onDeleteSF20={key => deleteClassicKey(key, 'SF20')}
                    m20Characters={libs.m20Characters}
                    c20Characters={libs.c20Characters}
                    mage2Characters={libs.mage2Characters}
                    mage3Characters={libs.mage3Characters}
                    onStartM20={(key, edition) => setClassicSession({ kind: 'm20', key: key ?? mageKey(edition) })}
                    onStartC20={key => setClassicSession({ kind: 'c20', key: key ?? c20Key() })}
                    onDeleteM20={key => deleteClassicKey(key, 'M20')}
                    v2Characters={libs.v2Characters}
                    onStartV2={key => setClassicSession({ kind: 'v20', key: key ?? newV20SaveKey('v2') })}
                    v20Characters={libs.v20Characters}
                    onStartV20={key => setClassicSession({ kind: 'v20', key: key ?? newV20SaveKey() })}
                    onDeleteV20={key => deleteClassicKey(key, 'de Vampiro')}
                    onStart={(mode, game, role, scale, template, options) => {
                        setActiveSaveName(null);
                        const identity = fnGenerateIdentity('pt', game);
                        if (mode === 'npc') {
                            const base = createNarrativeNpc('pt', scale as any, fnT, game, role, options);
                            const c = template ? withNpcTemplate(base, template as any) : base;
                            fnSetCharacter(c);
                            fnSetStep(REVIEW_STEP);
                        } else {
                            fnSetCharacter({ ...oInitialCharacter, gameType: game, profile: 'player', name: identity.name, concept: identity.concept });
                            fnSetStep(1);
                            setPanels({ nature: 'tribe', capacities: 'attributes', powers: 'predator', resources: 'advantages' });
                        }
                        setView('creator');
                    }}
                    onContinue={() => {
                        try {
                            const raw = readStorage(STORAGE_KEYS.draft);
                            if (!raw) return;
                            const c = parseCharacter(JSON.parse(raw));
                            fnSetCharacter(c);
                            setActiveSaveName(readStorage(STORAGE_KEYS.draftSaveName) || null);
                            let step = 1;
                            try {
                                const meta = JSON.parse(readStorage(STORAGE_KEYS.flowMeta) || '{}');
                                if (Number.isInteger(meta.step) && meta.step >= 1 && meta.step <= REVIEW_STEP) step = meta.step;
                                if (meta.panels && typeof meta.panels === 'object') {
                                    setPanels(prev => Object.fromEntries(Object.entries(prev).map(([key, value]) => [key, typeof meta.panels[key] === 'string' ? meta.panels[key] : value])) as typeof prev);
                                }
                            } catch {}
                            fnSetStep(c.creationCompletedAt ? REVIEW_STEP : step);
                            setView(c.creationCompletedAt ? 'sheet' : 'creator');
                        } catch (err) {
                            fnShowNotification(err instanceof Error ? err.message : 'Não foi possível abrir o rascunho.', 'error');
                        }
                    }}
                    onImport={fnImportJSON}
                />
                {oNotification && <Notification message={oNotification.message} type={oNotification.type} onClose={() => fnSetNotification(null)} />}
            </div>
        );
    }

    return (
        <BookReferenceScope.Provider value={oCharacter.gameType}>
        <div ref={workspaceRef} data-ww-game={oCharacter.gameType===GameType.Werewolf ? "werewolf" : "vampire"} className="app-workspace min-h-screen clean-creation w-full text-white font-sans selection:bg-red-900 selection:text-white flex flex-col" style={gothicBackgroundStyle}>
            <header ref={headerRef} className="app-header bg-black border-b border-red-900 sticky top-0 z-50">
                <div className="app-header-inner max-w-7xl mx-auto">
                    <button type="button" aria-label="Voltar à tela inicial" className="app-brand" onClick={requestHome}>
                         <span className="app-brand-symbol text-red-600">{oCharacter.gameType===GameType.Werewolf?<MoonGlyph className="w-10 h-10"/>:<RoseIcon className="w-10 h-10"/>}</span>
                        <div className="min-w-0">
                            <h1 className="text-lg sm:text-2xl font-cinzel font-bold text-red-600 tracking-widest [text-wrap:balance] break-words whitespace-normal leading-tight"><span className="hidden sm:inline">{fnT('app.title')}</span><span className="sm:hidden">Whitewolf</span></h1>
                            <p className="text-xs text-gray-300 break-words whitespace-normal">← Tela inicial</p>
                        </div>
                    </button>
                    <div className="app-header-actions text-sm">
                        <RulesLibrary character={oCharacter}/>
                        <button type="button" aria-label={view==='sheet'?'Salvar personagem':'Salvar rascunho'} className="border border-gray-600 rounded px-3 py-2" onClick={fnRequestSave}><span className="hidden sm:inline">{view==='sheet'?'Salvar personagem':'Salvar rascunho'}</span><span className="sm:hidden">Salvar</span></button>
                        <details className="app-actions-menu"><summary className="border border-gray-600 rounded px-3 py-2">Mais ações</summary><div className="app-actions-popover border border-gray-600 bg-gray-950">
                            <button type="button" onClick={requestHome}>Voltar à tela inicial</button>
                            <button type="button" onClick={()=>{fnSetStorageMode('save');fnSetShowStorage(true);}}>Salvar uma cópia</button>
                            <ThemeControl/><button type="button" onClick={fnExportJSON}>Exportar JSON</button>
                            <label className="cursor-pointer">Importar JSON<input type="file" accept=".json" className="sr-only" onChange={fnImportJSON}/></label>
                            <button type="button" onClick={()=>{fnSetStorageMode('load');fnSetShowStorage(true);}}>Meus personagens</button>
                            <button type="button" onClick={fnResetCharacter}>Reiniciar personagem</button>
                        </div></details>
                    </div>
                </div>
            </header>
            <main className="app-main flex-grow p-4 md:p-8 max-w-6xl mx-auto w-full min-w-0">
                {view==='creator'&&<StepIndicator
                    completedSteps={aSteps.map((_,i)=>i+1).filter(step=>step<REVIEW_STEP&&allIssues.every(issue=>issueDestination(issue,oCharacter).step!==step))}
                    pendingCounts={aSteps.map((_, i) => allIssues.filter(issue => issueDestination(issue, oCharacter).step === i + 1).length)}
                    currentStep={nStep}
                    totalSteps={aSteps.length}
                    steps={aSteps}
                    isWerewolf={oCharacter.gameType === GameType.Werewolf}
                    onStepClick={fnSetStep}
                />}
                {view==='sheet'?<section aria-label="Personagem em jogo" className="mb-6 rounded-xl border border-gray-600 bg-gray-950 p-5">
                  <p className="mb-2 text-sm text-gray-400">{oCharacter.creationCompletedAt?'Ficha pronta para jogar':'Personagem salvo · criação ainda pode ser revisada'}</p>
                  <h2 className="text-2xl font-cinzel break-words">{oCharacter.name||'Personagem sem nome'}</h2>
                  <p className="mt-2">{oCharacter.concept}</p>
                  <p className="mt-2 text-sm">Toque em uma habilidade para testar. Os dados de Fome ou Fúria vêm da ficha.</p>
                  <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="min-h-11 rounded border border-gray-600 px-4 py-2" onClick={()=>{setView('creator');fnSetStep(1);}}>Editar personagem</button><PdfButton character={oCharacter}/></div>
                </section>:<div className="mb-5 mt-4 flex flex-wrap justify-between gap-2 text-sm text-gray-400"><p>Etapa {nStep} de {aSteps.length} · {aSteps[nStep-1]?.label}{aValidationIssues.length > 0 && nStep < REVIEW_STEP ? ` · ${aValidationIssues.length} a revisar` : ''}</p><p role="status">{saveStatus}</p>{oCharacter.creationCompletedAt&&<button type="button" className="min-h-11 rounded border px-3" onClick={()=>{setView('sheet');fnSetStep(REVIEW_STEP);}}>Voltar à ficha</button>}</div>}
                {view==='creator'&&nStep===REVIEW_STEP&&<section aria-label="Revisão da criação" className="mb-6 rounded-xl border border-gray-600 p-5 bg-gray-900">
                    <h2 className="text-xl">{allIssues.length?`Faltam ${allIssues.length} escolhas`:oCharacter.creationCompletedAt?'Ficha em jogo':oCharacter.profile==='npc'?'NPC pronto para revisão do Narrador':'Escolhas de criação preenchidas'}</h2>
                    <p className="mt-2 text-sm text-gray-300">{oCharacter.profile==='npc'?'Confira a coerência da ficha com a sua história.':'Confira os detalhes e as regras antes de concluir. Você pode salvar um rascunho a qualquer momento.'}</p>
                    <ul className="mt-4 space-y-3">{allIssues.map(issue=><li key={issue} className="flex justify-between gap-3 text-sm"><span>{displayIssue(issue)}</span><button type="button" className="underline shrink-0" onClick={()=>goToIssue(issue)}>Resolver</button></li>)}</ul>
                    <button type="button" disabled={allIssues.length>0} className="mt-4 rounded bg-emerald-800 px-4 py-3 disabled:opacity-40" onClick={()=>{if(activeSaveName){fnSaveCharacter(activeSaveName,true);return;}setCompletionRequested(true);fnSetStorageMode('save');fnSetShowStorage(true);}}>{completed?'Criação concluída':'Concluir criação'}</button>
                    {completed&&<p role="status" className="mt-2 text-emerald-200">Personagem salvo neste navegador. Exporte JSON para guardar uma cópia.</p>}
                    <div className="mt-4"><PdfButton character={oCharacter}/></div>
                </section>}
                <div className="mt-1 min-w-0">{renderStepContent()}</div>
                {aValidationIssues.length>0&&nStep<REVIEW_STEP&&<details className="mt-6 border border-gray-700 rounded-lg p-4 text-sm"><summary>{aValidationIssues.length} pendências nesta etapa · você pode continuar</summary><ul className="mt-3 space-y-2">{aValidationIssues.map(issue=><li key={issue}>{displayIssue(issue)}</li>)}</ul></details>}
            </main>
            {view==='creator'&&<footer ref={footerRef} className="app-footer bg-black border-t border-gray-800 fixed bottom-0 inset-x-0 z-40">
                <div className="app-footer-inner max-w-6xl mx-auto">
                    <Button onClick={() => nStep === 1 ? requestHome() : fnSetStep(prev => Math.max(1, prev - 1))} variant="secondary">{nStep === 1 ? 'Tela inicial' : fnT('buttons.back')}</Button>
                    {nStep < aSteps.length && (
                        <div className="app-footer-actions">
                            <Button variant="secondary" disabled={!oCharacter.gameType} onClick={() => fnSetStep(aSteps.length)}>Revisar pendências</Button>
                            <Button
                                onClick={() => fnSetStep(prev => Math.min(aSteps.length, prev + 1))}

                            >
                                Continuar
                            </Button>
                        </div>
                    )}
                </div>
            </footer>}
            {showExit && <InfoModal title="Voltar à tela inicial?" onClose={()=>setShowExit(false)}>
                <div className="space-y-4">
                    <p>Deseja salvar o personagem no estado atual antes de sair? Você pode salvar mesmo com escolhas pendentes.</p>
                    <label className="block" htmlFor="exit-character-name">Nome do arquivo</label>
                    <input id="exit-character-name" className="w-full min-w-0 rounded border border-gray-600 bg-gray-900 px-3 py-3" value={exitName} onChange={e=>setExitName(e.target.value)}/>
                    <p className="text-sm text-gray-300">Sair sem salvar descarta o rascunho atual. Arquivos salvos anteriormente permanecem em Meus personagens.</p>
                    {exitError&&<p role="alert" className="text-red-300">{exitError}</p>}
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Button disabled={!exitName.trim()} onClick={()=>returnHome(true)}>Salvar e voltar ao início</Button>
                        <Button variant="secondary" onClick={()=>returnHome(false)}>Sair sem salvar</Button>
                        <Button variant="secondary" className="sm:col-span-2" onClick={()=>setShowExit(false)}>Continuar editando</Button>
                    </div>
                </div>
            </InfoModal>}
            {bShowStorage && (
                <StorageModal mode={sStorageMode} onClose={() => {fnSetShowStorage(false);setCompletionRequested(false);}} currentName={activeSaveName||oCharacter.name} onSave={fnSaveCharacter} onLoad={fnLoadCharacter} onDelete={fnDeleteCharacter}/>
            )}
            {oNotification && (
                <Notification message={oNotification.message} type={oNotification.type} onClose={() => fnSetNotification(null)} />
            )}
            {oActiveDetail && (
                <InfoModal title={oActiveDetail.title} onClose={() => fnSetActiveDetail(null)}>
                    {oActiveDetail.content}
                </InfoModal>
            )}
        </div>
        </BookReferenceScope.Provider>
    );
};

export default App;
