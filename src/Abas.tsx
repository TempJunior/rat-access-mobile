import { router } from "expo-router";
import { Pressable, View } from "react-native";
import { estilos } from "./estilos";
import { Texto } from "./Texto";

const abas = [
    { rota: '/entrar', titulo: 'Entrar' },
    { rota: '/cadastrar', titulo: 'Cadastrar' },
] as const;

export function Abas({ atual }: { atual: '/entrar' | '/cadastrar' }) {
    return (
        <View style={estilos.menu} accessibilityRole="tablist">
            {abas.map(({ rota, titulo }) => {
                const ativa = rota === atual;
                return (
                    <Pressable
                        key={rota}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: ativa }}
                        style={[estilos.aba, ativa && estilos.abaAtiva]}
                        onPress={() => { if (!ativa) router.replace(rota); }}
                    >
                        <Texto style={[estilos.textoAba, ativa && estilos.textoAbaAtiva]}>{titulo}</Texto>
                    </Pressable>
                );
            })}
        </View>
    );
}
