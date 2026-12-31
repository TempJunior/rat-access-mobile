import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({
    tela: { padding: 24, paddingTop: 64 },
    menu: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 24 },
    campo: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginBottom: 12 },
    mensagem: { fontSize: 18, textAlign: 'center', marginTop: 16 },
    botao: { backgroundColor: '#2563eb', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 12 },
    textoBotao: { color: '#fff', fontSize: 16, fontWeight: '600' },
});