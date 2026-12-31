import { InstrumentSans_400Regular } from '@expo-google-fonts/instrument-sans/400Regular';
import { InstrumentSans_600SemiBold } from '@expo-google-fonts/instrument-sans/600SemiBold';
import { Newsreader_500Medium } from '@expo-google-fonts/newsreader/500Medium';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { estilos } from '../estilos';
import { SessaoProvider, useSessao } from '../sessao';
import { cores } from '../tema';

function Rotas() {
    const { liberado } = useSessao();

    // Quando a API libera o acesso, as rotas publicas somem e o app vai sozinho para a pista.
    return (
        <Stack screenOptions={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: cores.fundo } }}>
            <Stack.Protected guard={!liberado}>
                <Stack.Screen name="index" />
                <Stack.Screen name="entrar" />
                <Stack.Screen name="cadastrar" />
            </Stack.Protected>
            <Stack.Protected guard={liberado}>
                <Stack.Screen name="pista" />
            </Stack.Protected>
        </Stack>
    );
}

export default function Layout() {
    const [carregadas, erro] = useFonts({
        Newsreader_500Medium,
        InstrumentSans_400Regular,
        InstrumentSans_600SemiBold,
    });

    return (
        <SafeAreaProvider>
            <SessaoProvider>
                <View style={estilos.raiz}>
                    {carregadas || erro ? <Rotas /> : null}
                    <StatusBar style="light" />
                </View>
            </SessaoProvider>
        </SafeAreaProvider>
    );
}
