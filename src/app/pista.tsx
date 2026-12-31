import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";
import { Botao } from "../Botao";
import { estilos } from "../estilos";
import { fundoPista, ratoDancando } from "../imagens";
import { useSessao } from "../sessao";
import { Tela } from "../Tela";
import { Texto, Titulo } from "../Texto";

export default function Pista() {
    const { sair } = useSessao();
    const [animar, setAnimar] = useState<boolean | null>(null);

    useEffect(() => {
        AccessibilityInfo.isReduceMotionEnabled().catch(() => false).then((reduzir) => setAnimar(!reduzir));
    }, []);

    return (
        <Tela fundo={fundoPista} opacidade={0.5}>
            <Titulo>Você não é um rato</Titulo>
            <Texto style={estilos.chamada}>Acesso liberado. Já ele, não podemos dizer o mesmo.</Texto>
            {animar === null ? null : (
                <Image source={ratoDancando} autoplay={animar} contentFit="cover" contentPosition="bottom"
                    style={estilos.rato} accessibilityLabel="Rato em pixel art dançando em cima de um disco de vinil" />
            )}
            <Botao titulo="Sair" onPress={sair} secundario />
        </Tela>
    );
}
