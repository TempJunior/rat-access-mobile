import { useRef, useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { estilos } from "./estilos";

type Props = { foto: string | null; aoMudar: (uri: string | null) => void };

export function CameraFoto({ foto, aoMudar }: Props) {
    const [permissao, pedirPermissao] = useCameraPermissions();
    const [pronta, setPronta] = useState(false);
    const [tirando, setTirando] = useState(false)
    const camera = useRef<CameraView>(null);
    const [mensagem, setMensagem] = useState('');

    async function tirarFoto() {
        setTirando(true);
        setMensagem('');
        try {
            const resultado = await camera.current?.takePictureAsync({ quality: 0.5 });
            if (resultado) {
                aoMudar(resultado.uri);
            }
        } catch (erro) {
            setMensagem((erro as Error).message)
        } finally {
            setTirando(false)
        }
    }

    if (!permissao) return null;

    if (!permissao.granted) {
        return (
            <View>
                <Text>O app precisa de camera para tirar a foto do rosto.</Text>
                <Button title="Permitir camera" onPress={pedirPermissao}></Button>
            </View>
        );
    }

    return (
        <View>
            <CameraView ref={camera} facing="front" style={styles.quadro}
                onCameraReady={() => setPronta(true)} />
            <Pressable style={({ pressed }) => [estilos.botao, pressed && { opacity: 0.7 }]} onPress={tirarFoto} disabled={!pronta || tirando}>
                <Text style={estilos.textoBotao}>{foto ? 'Tirar outra foto' : 'Tirar foto'}</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    quadro: { width: '100%', height: 360, marginBottom: 8 }
})
