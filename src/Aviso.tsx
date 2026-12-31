import { Image } from "expo-image";
import { useEffect, useRef } from "react";
import { AccessibilityInfo, Animated, Easing } from "react-native";
import { Botao } from "./Botao";
import { estilos } from "./estilos";
import { Texto } from "./Texto";

export type DadosAviso = {
    tipo: 'liberado' | 'negado' | 'info';
    titulo: string;
    texto: string;
    botao: string;
    imagem?: number;
    aoTocar?: () => void;
};

type Props = DadosAviso & { aoFechar: () => void };

/** Cobre o quadro da camera, para o resultado aparecer sem aumentar a tela. */
export function Aviso({ tipo, titulo, texto, botao, imagem, aoTocar, aoFechar }: Props) {
    const entrada = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        let ativo = true;
        AccessibilityInfo.isReduceMotionEnabled().catch(() => false).then((reduzir) => {
            if (!ativo) return;
            Animated.timing(entrada, {
                toValue: 1,
                duration: reduzir ? 0 : 450,
                easing: Easing.out(Easing.exp),
                useNativeDriver: true,
            }).start();
        });
        AccessibilityInfo.announceForAccessibility(`${titulo}. ${texto}`);
        return () => { ativo = false; };
    }, [entrada, titulo, texto]);

    return (
        <Animated.View
            style={[
                estilos.aviso,
                tipo === 'liberado' && estilos.avisoLiberado,
                tipo === 'negado' && estilos.avisoNegado,
                { transform: [{ translateY: entrada.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] },
            ]}
        >
            {imagem ? <Image source={imagem} style={estilos.avisoImagem} contentFit="contain" accessible={false} /> : null}
            <Texto style={estilos.avisoTitulo}>{titulo}</Texto>
            <Texto style={estilos.avisoTexto}>{texto}</Texto>
            <Botao titulo={botao} onPress={aoTocar ?? aoFechar} secundario />
        </Animated.View>
    );
}
