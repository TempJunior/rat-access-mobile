import { createContext, ReactNode, useContext, useState } from "react";

type Sessao = { liberado: boolean; liberar: () => void; sair: () => void };

const Contexto = createContext<Sessao | null>(null);

export function SessaoProvider({ children }: { children: ReactNode }) {
    const [liberado, setLiberado] = useState(false);

    return (
        <Contexto.Provider value={{ liberado, liberar: () => setLiberado(true), sair: () => setLiberado(false) }}>
            {children}
        </Contexto.Provider>
    );
}

export function useSessao() {
    const sessao = useContext(Contexto);
    if (!sessao) throw new Error('useSessao precisa estar dentro do SessaoProvider');
    return sessao;
}
