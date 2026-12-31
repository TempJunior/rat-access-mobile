import { StyleSheet } from "react-native";
import { cores, fontes } from "./tema";

export const estilos = StyleSheet.create({
    raiz: { flex: 1, backgroundColor: cores.fundo },
    tela: { flex: 1, paddingHorizontal: 24, width: '100%', maxWidth: 520, alignSelf: 'center' },

    menu: { flexDirection: 'row', gap: 28, borderBottomWidth: 1, borderBottomColor: cores.divisor, marginBottom: 16 },
    aba: { minHeight: 48, justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent', marginBottom: -1 },
    abaAtiva: { borderBottomColor: cores.texto },
    textoAba: { fontFamily: fontes.texto, fontSize: 16, color: cores.textoSuave },
    textoAbaAtiva: { fontFamily: fontes.textoForte, color: cores.texto },

    titulo: { fontFamily: fontes.titulo, fontSize: 30, lineHeight: 34, letterSpacing: -0.6, color: cores.texto, marginBottom: 14 },
    tituloCompacto: { fontSize: 25, lineHeight: 29, marginBottom: 10 },

    inicioTopo: { flex: 1, justifyContent: 'flex-end', marginBottom: 16 },
    marca: { fontFamily: fontes.titulo, fontSize: 56, lineHeight: 58, letterSpacing: -1.8, color: cores.texto, marginBottom: 14 },
    chamada: { fontFamily: fontes.texto, fontSize: 17, lineHeight: 24, color: cores.texto },
    citacao: { fontFamily: fontes.titulo, fontSize: 18, lineHeight: 26, color: cores.texto, marginBottom: 20 },
    rato: { height: '50%', marginHorizontal: -24, marginTop: 'auto' },

    grupoCampo: { marginBottom: 12 },
    rotulo: { fontFamily: fontes.textoForte, fontSize: 14, color: cores.texto, marginBottom: 6 },
    campo: {
        minHeight: 48, borderWidth: 1, borderColor: cores.borda, borderRadius: 12, paddingHorizontal: 16,
        backgroundColor: cores.superficie, color: cores.texto, fontFamily: fontes.texto, fontSize: 16,
    },
    campoFocado: { borderColor: cores.foco },

    botao: {
        minHeight: 48, borderRadius: 12, paddingHorizontal: 20, paddingVertical: 12, marginTop: 12,
        flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center',
        borderWidth: 1, borderColor: cores.destaque, backgroundColor: cores.destaque,
    },
    botaoSecundario: { backgroundColor: 'rgba(20,20,19,0.55)', borderColor: cores.textoSuave },
    botaoPressionado: { opacity: 0.75 },
    botaoDesativado: { opacity: 0.5 },
    textoBotao: { fontFamily: fontes.textoForte, fontSize: 16, color: cores.texto },

    aviso: { ...StyleSheet.absoluteFill, justifyContent: 'center', padding: 24, backgroundColor: cores.superficie },
    avisoLiberado: { backgroundColor: cores.liberado },
    avisoNegado: { backgroundColor: cores.negado },
    avisoImagem: { flex: 1, minHeight: 0, marginBottom: 12 },
    avisoTitulo: { fontFamily: fontes.titulo, fontSize: 28, lineHeight: 32, letterSpacing: -0.5, color: cores.texto, marginBottom: 6 },
    avisoTexto: { fontFamily: fontes.texto, fontSize: 16, lineHeight: 23, color: cores.texto },
});
