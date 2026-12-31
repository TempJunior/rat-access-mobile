import { useAudioPlayer } from "expo-audio";
import { Image } from "expo-image";
import { useEffect, useRef } from "react";
import { AccessibilityInfo, Animated, Easing, StyleSheet, useWindowDimensions, Vibration } from "react-native";
import { ratoFeio } from "./imagens";

const somSusto = require('../assets/susto.mp3');

type Props = { ativo: boolean; aoTerminar: () => void };

const PROPORCAO = 518 / 386;
// Distancia do focinho ate o centro da foto, para o rosto ficar no meio da tela.
const DESVIO_ROSTO = 0.29;
const SUSPENSE = 350;

/** Fica montado e invisivel, para a imagem ja estar carregada na hora do susto. */
export function Susto({ ativo, aoTerminar }: Props) {
    const { width, height } = useWindowDimensions();
    const largura = Math.min(width, height * 0.6);
    const altura = largura * PROPORCAO;
    const fundo = useRef(new Animated.Value(0)).current;
    const salto = useRef(new Animated.Value(0)).current;
    const tremor = useRef(new Animated.Value(0)).current;
    const terminar = useRef(aoTerminar);
    const som = useAudioPlayer(somSusto);

    useEffect(() => { terminar.current = aoTerminar; });

    useEffect(() => {
        if (!ativo) return;
        let cancelado = false;
        let animacao: Animated.CompositeAnimation | null = null;
        let espera: ReturnType<typeof setTimeout> | undefined;

        // Volta ao inicio durante o suspense, para tocar sem atraso quando o rato aparecer.
        som.pause();
        som.seekTo(0).catch(() => {});

        const ir = (valor: Animated.Value, toValue: number, duration: number, easing = Easing.linear) =>
            Animated.timing(valor, { toValue, duration, easing, useNativeDriver: true });

        AccessibilityInfo.isReduceMotionEnabled().catch(() => false).then((reduzir) => {
            if (cancelado) return;
            salto.setValue(reduzir ? 1 : 0);
            tremor.setValue(0);

            animacao = Animated.sequence(reduzir
                ? [ir(fundo, 1, 200), Animated.delay(900), ir(fundo, 0, 200)]
                : [
                    ir(fundo, 1, 60),
                    Animated.delay(SUSPENSE),
                    ir(salto, 1, 150, Easing.in(Easing.cubic)),
                    Animated.parallel([
                        ir(salto, 1.15, 750),
                        Animated.sequence([1, -1, 0.8, -0.9, 0.7, -0.6, 0.5, -0.4, 0.2, 0].map((v) => ir(tremor, v, 75))),
                    ]),
                    ir(fundo, 0, 180),
                ]);
            espera = setTimeout(() => {
                som.play();
                if (!reduzir) Vibration.vibrate(600);
            }, reduzir ? 0 : SUSPENSE + 60);
            animacao.start(({ finished }) => { if (finished) terminar.current(); });
        });

        return () => {
            cancelado = true;
            clearTimeout(espera);
            animacao?.stop();
            Vibration.cancel();
            fundo.setValue(0);
        };
    }, [ativo, fundo, salto, tremor, som]);

    return (
        <Animated.View
            pointerEvents={ativo ? 'auto' : 'none'}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[styles.tela, { opacity: fundo }]}
        >
            <Animated.View
                style={{
                    width: largura,
                    height: altura,
                    opacity: salto.interpolate({ inputRange: [0, 0.05, 1], outputRange: [0, 1, 1], extrapolate: 'clamp' }),
                    transform: [
                        { translateX: tremor.interpolate({ inputRange: [-1, 1], outputRange: [-22, 22] }) },
                        { translateY: salto.interpolate({ inputRange: [0, 1], outputRange: [height * 0.45, 0], extrapolate: 'clamp' }) },
                        { rotate: tremor.interpolate({ inputRange: [-1, 1], outputRange: ['-7deg', '7deg'] }) },
                        { scale: salto.interpolate({ inputRange: [0, 1], outputRange: [0.2, 2.5] }) },
                        { translateY: altura * DESVIO_ROSTO },
                    ],
                }}
            >
                <Image source={ratoFeio} style={StyleSheet.absoluteFill} contentFit="contain" />
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    tela: {
        ...StyleSheet.absoluteFill, zIndex: 10, alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', backgroundColor: '#000000',
    },
});
