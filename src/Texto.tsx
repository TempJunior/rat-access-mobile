import { Text, TextProps, useWindowDimensions } from "react-native";
import { estilos } from "./estilos";

// As telas nao tem rolagem: limita o aumento da fonte do sistema para tudo caber.
export function Texto(props: TextProps) {
    return <Text maxFontSizeMultiplier={1.15} {...props} />;
}

export function Titulo({ children }: { children: string }) {
    const { height } = useWindowDimensions();
    return (
        <Texto accessibilityRole="header" style={[estilos.titulo, height < 700 && estilos.tituloCompacto]}>
            {children}
        </Texto>
    );
}
