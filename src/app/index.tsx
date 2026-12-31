import { router } from "expo-router";
import { View } from "react-native";
import { Botao } from "../Botao";
import { estilos } from "../estilos";
import { fundoInicio } from "../imagens";
import { Tela } from "../Tela";
import { Texto } from "../Texto";

export default function Inicio() {
    return (
        <Tela fundo={fundoInicio} opacidade={0.6}>
            <View style={estilos.inicioTopo}>
                <Texto accessibilityRole="header" style={estilos.marca}>Cara de Rato</Texto>
                <Texto style={estilos.chamada}>
                    Cadastre seu rosto, tire uma foto e o app decide: é você mesmo ou é um rato?
                </Texto>
            </View>
            <Texto style={estilos.citacao}>
                “Trabalho há um ano como desenvolvedor e participei de um projeto de reconhecimento facial com
                InsightFace. Criei este app para estudar Python, microsserviços, ONNX, modelos de IA e Docker.
                Mensageria é o próximo passo.”
            </Texto>
            <Botao titulo="Entrar no app" onPress={() => router.push('/entrar')} />
        </Tela>
    );
}
