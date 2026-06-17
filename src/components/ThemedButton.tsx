import type { ThemeType } from "../types"

type ToggleButtonProps = {
    theme: ThemeType;
    onToggle: () => void;
}

export function ToggleButton({ theme, onToggle }: ToggleButtonProps) {
    return (
        <div className="toggle">
            <div className="toggle-button brick" onClick={onToggle}>Переключить тему (сейчас: {theme})</div>
            <div className="toggle-label brick">Кнопка с темой</div>
        </div>
    )
}
