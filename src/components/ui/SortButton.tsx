import { SortAscendingIcon, SortDescendingIcon } from '@phosphor-icons/react';
import {cn} from "../../lib/utils.ts";

type SortMode = 'asc' | 'desc';

interface SortButtonProps {
    currentMode: SortMode;
    onAscClick: () => void;
    onDescClick: () => void;
    isActive: boolean;
}

export function SortButton({ currentMode, onAscClick, onDescClick, isActive }: SortButtonProps) {
    const isDescending = currentMode === 'desc';
    const handleClick = isDescending ? onAscClick : onDescClick;
    const Icon = isDescending ? SortAscendingIcon : SortDescendingIcon;

    return (
        <button onClick={handleClick} className={cn('sort-buttons__button', isActive && 'sort-buttons__button--active')}>
            <Icon />
        </button>
    );
}
