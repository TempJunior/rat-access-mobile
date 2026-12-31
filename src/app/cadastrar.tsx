import { router } from "expo-router";
import { useState } from "react";
import { Abas } from "../Abas";
import { cadastrar } from "../api";
import { DadosAviso } from "../Aviso";
import { Botao } from "../Botao";
import { CameraFoto } from "../CameraFoto";
import { Campo } from "../Campo";
import { Tela } from "../Tela";
import { Titulo } from "../Texto";

export default function Cadastrar() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [foto, setFoto] = useState<string | null>(null);
    const [aviso, setAviso] = useState<DadosAviso | null>(null);
    const [enviando, setEnviando] = useState(false);

    async function enviar() {
        if (!nome.trim() || !email.trim() || !foto) {
            setAviso({ tipo: 'info', titulo: 'Falta alguma coisa', texto: 'Preencha o nome e o e-mail e tire a foto.', botao: 'Entendi' });
            return;
        }

        setEnviando(true);
        setAviso(null);

        try {
            const pessoa = await cadastrar(nome, email, foto);
            setFoto(null);
            setAviso({
                tipo: 'liberado',
                titulo: 'Cara registrada',
                texto: `${pessoa.name} foi cadastrado(a). Agora prove que é você.`,
                botao: 'Ir para Entrar',
                aoTocar: () => router.replace({ pathname: '/entrar', params: { email: pessoa.email } }),
            });
        } catch (erro) {
            setAviso({ tipo: 'info', titulo: 'Não deu certo', texto: (erro as Error).message, botao: 'Tentar de novo' });
        } finally {
            setEnviando(false);
        }
    }

    return (
        <Tela>
            <Abas atual="/cadastrar" />
            <Titulo>Mostre sua cara</Titulo>
            <Campo rotulo="Nome" placeholder="Seu nome" value={nome} onChangeText={setNome} autoComplete="name" />
            <Campo rotulo="E-mail" placeholder="voce@email.com" value={email} onChangeText={setEmail}
                autoCapitalize="none" autoCorrect={false} autoComplete="email" keyboardType="email-address" />
            <CameraFoto foto={foto} aoMudar={setFoto} aviso={aviso} aoAvisar={setAviso} />
            <Botao titulo={enviando ? 'Cadastrando...' : 'Cadastrar'} onPress={enviar} carregando={enviando} />
        </Tela>
    );
}
