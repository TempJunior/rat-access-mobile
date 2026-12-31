import { useRef, useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Aviso, DadosAviso } from "./Aviso";
import { Botao } from "./Botao";
import { estilos } from "./estilos";
import { Texto } from "./Texto";
import { cores } from "./tema";

type Props = {
    foto: string | null;
    aoMudar: (uri: string | null) => void;
    aviso: DadosAviso | null;
    aoAvisar: (aviso: DadosAviso | null) => void;
};

export function CameraFoto({ foto, aoMudar, aviso, aoAvisar }: Props) {
    const [permissao, pedirPermissao] = useCameraPermissions();
    const [pronta, setPronta] = useState(false);
    const [tirando, setTirando] = useState(false)
    const camera = useRef<CameraView>(null);
    const bloqueado = !pronta || tirando;

    async function tirarFoto() {
        setTirando(true);
        try {
            const resultado = await camera.current?.takePictureAsync({ quality: 0.5 });
            if (resultado) {
                aoMudar(resultado.uri);
            }
        } catch (erro) {
            aoAvisar({ tipo: 'info', titulo: 'A foto falhou', texto: (erro as Error).message, botao: 'Tentar de novo' });
        } finally {
            setTirando(false)
        }
    }

    function conteudo() {
        if (!permissao) return null;

        if (!permissao.granted) {
            return (
                <View style={styles.semPermissao}>
                    <Texto style={[estilos.avisoTexto, styles.centralizado]}>
                        {permissao.canAskAgain
                            ? 'O app precisa da câmera para tirar a foto do seu rosto.'
                            : 'A câmera está bloqueada. Libere o acesso nos ajustes do celular.'}
                    </Texto>
                    {permissao.canAskAgain ? <Botao titulo="Permitir câmera" onPress={pedirPermissao} secundario /> : null}
                </View>
            );
        }

        return (
            <>
                {/* A camera continua montada por baixo da foto: o onCameraReady so dispara ao abrir. */}
                <CameraView ref={camera} facing="front" style={StyleSheet.absoluteFill}
                    onCameraReady={() => setPronta(true)} />
                {foto ? (
                    <>
                        <Image source={{ uri: foto }} style={[StyleSheet.absoluteFill, styles.foto]}
                            accessibilityLabel="Foto tirada" />
                        <Pressable accessibilityRole="button" onPress={() => aoMudar(null)}
                            style={({ pressed }) => [styles.refazer, pressed && estilos.botaoPressionado]}>
                            <Texto style={estilos.textoBotao}>Tirar outra foto</Texto>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={styles.guia} pointerEvents="none">
                            <View style={styles.oval} />
                        </View>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="Tirar foto"
                            accessibilityState={{ disabled: bloqueado }}
                            onPress={tirarFoto}
                            disabled={bloqueado}
                            style={({ pressed }) => [
                                styles.disparador,
                                pressed && estilos.botaoPressionado,
                                bloqueado && estilos.botaoDesativado,
                            ]}
                        >
                            <View style={styles.miolo} />
                        </Pressable>
                    </>
                )}
            </>
        );
    }

    return (
        <View style={styles.quadro}>
            {conteudo()}
            {aviso ? <Aviso key={aviso.titulo} {...aviso} aoFechar={() => aoAvisar(null)} /> : null}
        </View>
    )
}

const styles = StyleSheet.create({
    // Ocupa o espaco que sobrar na tela, em vez de uma altura fixa.
    quadro: { flex: 1, minHeight: 0, borderRadius: 20, overflow: 'hidden', backgroundColor: cores.superficie },
    semPermissao: { flex: 1, justifyContent: 'center', padding: 28 },
    centralizado: { textAlign: 'center' },
    // Espelha a foto para ficar igual ao que a pessoa viu na camera frontal.
    foto: { transform: [{ scaleX: -1 }] },
    guia: { ...StyleSheet.absoluteFill, alignItems: 'center', paddingTop: 16, paddingBottom: 88 },
    oval: { flex: 1, aspectRatio: 0.75, borderRadius: '50%', borderWidth: 2, borderColor: 'rgba(255,255,255,0.8)' },
    disparador: {
        position: 'absolute', bottom: 12, alignSelf: 'center', width: 64, height: 64, borderRadius: 32,
        borderWidth: 3, borderColor: cores.texto, alignItems: 'center', justifyContent: 'center',
        backgroundColor: 'rgba(20,20,19,0.35)',
    },
    miolo: { width: 48, height: 48, borderRadius: 24, backgroundColor: cores.texto },
    refazer: {
        position: 'absolute', bottom: 16, alignSelf: 'center', minHeight: 48, justifyContent: 'center',
        paddingHorizontal: 20, borderRadius: 24, backgroundColor: 'rgba(20,20,19,0.85)',
    },
})
