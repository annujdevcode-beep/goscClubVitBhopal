import { createContext } from 'react';

export interface ModalContextType {
    isFollowModalOpen: boolean;
    openFollowModal: () => void;
    closeFollowModal: () => void;
    isJoinModalOpen: boolean;
    openJoinModal: () => void;
    closeJoinModal: () => void;
    isCommandPaletteOpen: boolean;
    openCommandPalette: () => void;
    closeCommandPalette: () => void;
}

export const ModalContext = createContext<ModalContextType | undefined>(undefined);

