import { File } from "expo-file-system";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export type Pessoa = { id: number; name: string; email: string; active: boolean; }
export type ResultadoAcesso = { allowed: boolean; reason: string }

async function enviar<T>(rota: string, campos: Record<string, string>, fotoUri: string): Promise<T> {
    const form = new FormData();

    for (const [nome, valor] of Object.entries(campos)) {
        form.append(nome, valor);
    }

    form.append('file', new File(fotoUri) as unknown as Blob);

    let resposta: Response;

    try {
        resposta = await fetch(`${API_URL}${rota}`, { method: 'POST', body: form });
    } catch {
        throw new Error('Nao consegui comunicar com o gatekeeper. Confira o wi-fi e o endereco no .env.')
    }

    const corpo = await resposta.json().catch(() => null);
    if (!resposta.ok) {
        throw new Error(corpo?.message ?? `Erro ${resposta.status}`)
    }

    return corpo as T;
}

export function cadastrar(name: string, email: string, fotoUri: string) {
    return enviar<Pessoa>('/v1/people/register', { name, email }, fotoUri);
}

export function verificarAcesso(email: string, fotoUri: string) {
    return enviar<ResultadoAcesso>("/v1/access/check", { email }, fotoUri);
}