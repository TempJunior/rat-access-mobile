import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Keyboard, View } from "react-native";
import { Abas } from "../Abas";
import { verificarAcesso } from "../api";
import { DadosAviso } from "../Aviso";
import { Botao } from "../Botao";
import { CameraFoto } from "../CameraFoto";
import { Campo } from "../Campo";
import { ratoFeio } from "../imagens";
import { useSessao } from "../sessao";
import { estilos } from "../estilos";
import { Susto } from "../Susto";
import { Tela } from "../Tela";
import { Titulo } from "../Texto";

export default function Entrar() {
    const parametros = useLocalSearchParams<{ email?: string }>();
    const { liberar } = useSessao();
    const [email, setEmail] = useState(parametros.email ?? '');
    const [foto, setFoto] = useState<string | null>(null);
    const [aviso, setAviso] = useState<DadosAviso | null>(null);
    const [enviando, setEnviando] = useState(false);
    const [susto, setSusto] = useState(false);

    async function enviar() {
        if (!email.trim() || !foto) {
            setAviso({ tipo: 'info', titulo: 'Falta alguma coisa', texto: 'Preencha o e-mail e tire a foto.', botao: 'Entendi' });
            return;
        }

        setEnviando(true);
        setAviso(null);

        try {
            const resultado = await verificarAcesso(email, foto);
            if (resultado.allowed) {
                liberar();
                return;
            }
            Keyboard.dismiss();
            setSusto(true);
        } catch (erro) {
            setAviso({ tipo: 'info', titulo: 'Não deu certo', texto: (erro as Error).message, botao: 'Tentar de novo' });
        } finally {
            setFoto(null);
            setEnviando(false);
        }
    }

    function mostrarNegado() {
        setSusto(false);
        setAviso({
            tipo: 'negado',
            titulo: 'Você foi pego, seu RATO!',
            texto: 'Acesso negado: o rosto não confere com o e-mail.',
            botao: 'Tentar de novo',
            imagem: ratoFeio,
        });
    }

    return (
        <View style={estilos.raiz}>
            <Tela>
                <Abas atual="/entrar" />
                <Titulo>Me prove que você não é um rato de São Paulo</Titulo>
                <Campo rotulo="E-mail" placeholder="voce@email.com" value={email} onChangeText={setEmail}
                    autoCapitalize="none" autoCorrect={false} autoComplete="email" keyboardType="email-address" />
                <CameraFoto foto={foto} aoMudar={setFoto} aviso={aviso} aoAvisar={setAviso} />
                <Botao titulo={enviando ? 'Verificando...' : 'Entrar'} onPress={enviar} carregando={enviando} />
            </Tela>
            <Susto ativo={susto} aoTerminar={mostrarNegado} />
        </View>
    );
}
