import { ActivityIndicator, Pressable } from "react-native";
import { estilos } from "./estilos";
import { Texto } from "./Texto";
import { cores } from "./tema";

type Props = {
    titulo: string;
    onPress: () => void;
    desativado?: boolean;
    carregando?: boolean;
    secundario?: boolean;
};

export function Botao({ titulo, onPress, desativado = false, carregando = false, secundario = false }: Props) {
    const bloqueado = desativado || carregando;

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: bloqueado, busy: carregando }}
            style={({ pressed }) => [
                estilos.botao,
                secundario && estilos.botaoSecundario,
                pressed && estilos.botaoPressionado,
                desativado && estilos.botaoDesativado,
            ]}
            onPress={onPress}
            disabled={bloqueado}
        >
            {carregando ? <ActivityIndicator color={cores.texto} /> : null}
            <Texto style={estilos.textoBotao}>{titulo}</Texto>
        </Pressable>
    );
}
