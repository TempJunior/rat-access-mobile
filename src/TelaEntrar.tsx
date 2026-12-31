import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { verificarAcesso } from "./api";
import { CameraFoto } from "./CameraFoto";
import { estilos } from "./estilos";

export function TelaEntrar() {
    const [email, setEmail] = useState('');
    const [foto, setFoto] = useState<string | null>(null);
    const [mensagem, setMensagem] = useState('');
    const [enviando, setEnviando] = useState(false);

    async function enviar() {

        if (!email.trim() || !foto) {
            setMensagem('Preencha o e-mail e tire a foto.')
            return;
        }

        setEnviando(true);
        setMensagem('Enviando...')

        try {
            const resultado = await verificarAcesso(email, foto);
            setMensagem(resultado.allowed ? 'Liberado' : 'Acesso negado');
        } catch (erro) {
            setMensagem((erro as Error).message)
        } finally {
            setFoto(null);
            setEnviando(false);
        }
    }

    return (
        <View>
            <TextInput style={estilos.campo} placeholder="E-mail" value={email} onChangeText={setEmail}
                autoCapitalize="none" keyboardType="email-address" />
            <CameraFoto foto={foto} aoMudar={setFoto} />
            <Pressable
                style={({ pressed }) => [estilos.botao, pressed && { opacity: 0.7 }]}
                onPress={enviar}
                disabled={enviando}
            >
                <Text style={estilos.textoBotao}>Enviar</Text>
            </Pressable>
            <Text style={estilos.mensagem}>{mensagem}</Text>
        </View>
    );
}