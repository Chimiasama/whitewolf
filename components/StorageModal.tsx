import React, { useEffect, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { listFifthSaveNames } from '../lib/storage';
import { InfoModal } from './InfoModal';
import { Button } from './ui/Button';
import { TrashIcon } from './ui/Icons';
import { Input } from './ui/Input';

export interface StorageModalProps {
  mode: 'save' | 'load';
  onClose: () => void;
  currentName?: string;
  onSave: (name: string) => void;
  onLoad: (name: string) => void;
  onDelete: (name: string) => void;
}

export const StorageModal: React.FC<StorageModalProps> = ({
  mode: sMode,
  onClose: fnOnClose,
  currentName: sCurrentName,
  onSave: fnOnSave,
  onLoad: fnOnLoad,
  onDelete: fnOnDelete,
}) => {
  const { t: fnT } = useI18n();
  const [sNameInput, fnSetNameInput] = useState(sCurrentName || '');
  const [aSavedFiles, fnSetSavedFiles] = useState<string[]>([]);

  useEffect(() => {
    fnSetSavedFiles(listFifthSaveNames());
  }, []);

  const fnHandleSave = () => {
    if (!sNameInput.trim()) return;
    if (aSavedFiles.includes(sNameInput) && !window.confirm(fnT('storage.overwriteWarning'))) {
      return;
    }
    fnOnSave(sNameInput);
    fnOnClose();
  };

  const fnHandleDelete = (sName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(fnT('storage.deleteConfirm'))) {
      fnOnDelete(sName);
      fnSetSavedFiles(prev => prev.filter(f => f !== sName));
    }
  };

  return (
    <InfoModal title={sMode === 'save' ? fnT('storage.saveMode') : fnT('storage.loadMode')} onClose={fnOnClose}>
      <div className="space-y-6">
        {sMode === 'save' && (
          <div className="storage-save-form grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] items-end">
            <Input
              label={fnT('storage.enterName')}
              value={sNameInput}
              onChange={e => fnSetNameInput(e.target.value)}
              placeholder={fnT('storage.namePlaceholder')}
            />
            <Button onClick={fnHandleSave} disabled={!sNameInput.trim()} className="min-h-11">
              {fnT('buttons.save')}
            </Button>
          </div>
        )}

        <div className="border-t border-gray-700 pt-4">
          <h4 className="text-gray-400 font-bold mb-3 uppercase text-xs tracking-wider">{fnT('storage.savedCharacters')}</h4>
          {aSavedFiles.length === 0 ? (
            <p className="text-gray-500 italic text-center py-4">{fnT('storage.noSaves')}</p>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {aSavedFiles.map(sName => (
                <li
                  key={sName}
                  className={`flex justify-between items-center rounded border transition-colors overflow-hidden ${
                    sMode === 'save' && sNameInput === sName
                      ? 'bg-red-900/30 border-red-500 text-white'
                      : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (sMode === 'load') {
                        fnOnLoad(sName);
                        fnOnClose();
                      } else {
                        fnSetNameInput(sName);
                      }
                    }}
                    className="flex-1 min-w-0 break-words text-left font-bold p-3 focus:outline-none focus-visible:bg-gray-750 focus-visible:text-red-400"
                    aria-label={sMode === 'load' ? `${fnT('buttons.load')}: ${sName}` : `${fnT('buttons.activate')}: ${sName}`}
                  >
                    {sName}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => fnHandleDelete(sName, e)}
                    className="shrink-0 p-3 mr-1 hover:bg-red-900 rounded text-gray-500 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    title={fnT('buttons.delete')}
                    aria-label={`${fnT('buttons.delete')}: ${sName}`}
                  >
                    <TrashIcon />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </InfoModal>
  );
};
