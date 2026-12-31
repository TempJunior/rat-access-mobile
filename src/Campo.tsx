import { useState } from "react";
import { TextInput, TextInputProps, View } from "react-native";
import { estilos } from "./estilos";
import { Texto } from "./Texto";
import { cores } from "./tema";

type Props = Omit<TextInputProps, 'style' | 'onFocus' | 'onBlur'> & { rotulo: string };

export function Campo({ rotulo, ...props }: Props) {
    const [focado, setFocado] = useState(false);

    return (
        <View style={estilos.grupoCampo}>
            <Texto style={estilos.rotulo}>{rotulo}</Texto>
            <TextInput
                maxFontSizeMultiplier={1.15}
                accessibilityLabel={rotulo}
                placeholderTextColor={cores.textoSuave}
                selectionColor={cores.foco}
                keyboardAppearance="dark"
                {...props}
                style={[estilos.campo, focado && estilos.campoFocado]}
                onFocus={() => setFocado(true)}
                onBlur={() => setFocado(false)}
            />
        </View>
    );
}
