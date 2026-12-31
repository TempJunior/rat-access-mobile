import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { cadastrar } from "./api";
import { CameraFoto } from "./CameraFoto";
import { estilos } from "./estilos";

export function TelaCadastro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [foto, setFoto] = useState<string | null>(null);
    const [mensagem, setMensagem] = useState('');
    const [enviando, setEnviando] = useState(false);

    async function enviar() {
        if (!nome.trim() || !email.trim() || !foto) {
            setMensagem("Preencha nome, email e envie a foto.")
            return;
        }
        setEnviando(true);
        setMensagem("Enviando...")

        try {
            const pessoa = await cadastrar(nome, email, foto);
            setMensagem(`${pessoa.name} foi cadastrado(a).`);
            setFoto(null);
        } catch (erro) {
            setMensagem((erro as Error).message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <View>
            <TextInput style={estilos.campo} placeholder="Nome" value={nome} onChangeText={setNome} />
            <TextInput style={estilos.campo} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
            <CameraFoto foto={foto} aoMudar={setFoto} />
            <Pressable style={({ pressed }) => [estilos.botao, pressed && { opacity: 0.7 }]} onPress={enviar} disabled={enviando}>
                <Text style={estilos.textoBotao}>Cadastrar</Text>
            </ Pressable>
            <Text style={estilos.mensagem}>{mensagem}</Text>
        </View>
    )
}