import { useRef, useState } from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

type Props = { foto: string | null; aoMudar: (uri: string | null) => void };

export function CameraFoto({ foto, aoMudar }: Props) {
    const [permissao, pedirPermissao] = useCameraPermissions();
    const [pronta, setPronta] = useState(false);
    const camera = useRef<CameraView>(null);

    async function tirarFoto() {
        const resultado = await camera.current?.takePictureAsync({ quality: 0.5 });
        if (resultado) {
            setPronta(false);
            aoMudar(resultado.uri);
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
            <Button title="Tirar foto" onPress={tirarFoto} disabled={!pronta} />
        </View>
    )
}

const styles = StyleSheet.create({
    quadro: { width: '100%', height: 360, marginBottom: 8 }
})
