import { ToggleButton } from "../components/ThemedButton"

function withTheme<P extends Record<string, unknown>>(
    Component: React.ComponentType<P>
): React.FC<P> {
    return function ThemedComponent(props: P) {
        return <Component {...props}/>;
    }
}

export const ThemedButton = withTheme(ToggleButton);