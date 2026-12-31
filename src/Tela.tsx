import { Image } from "expo-image";
import { ReactNode } from "react";
import { Keyboard, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { estilos } from "./estilos";

type Props = { children: ReactNode; fundo?: number; opacidade?: number };

export function Tela({ children, fundo, opacidade = 0.4 }: Props) {
    const margens = useSafeAreaInsets();

    return (
        <View style={estilos.raiz}>
            {fundo ? (
                <Image source={fundo} contentFit="cover" contentPosition="right" accessible={false}
                    style={[StyleSheet.absoluteFill, { opacity: opacidade }]} />
            ) : null}
            {/* Tocar fora dos campos fecha o teclado. */}
            <Pressable accessible={false} onPress={Keyboard.dismiss}
                style={[estilos.tela, { paddingTop: margens.top + 8, paddingBottom: margens.bottom + 16 }]}>
                {children}
            </Pressable>
        </View>
    );
}
