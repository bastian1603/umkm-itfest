"use client";
import { api_auth } from "@/lib/axios/api_auth";
import { api_general } from "@/lib/axios/api_general";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type AuthContextType = {
    role: string | null,
    set_role: (role: string | null) => void
}

export const auth_context = createContext<AuthContextType>({
    role: null,
    set_role: () => {}
})

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const [role, set_role] = useState<string|null>(null);

    const get_role = async () => {
        const response = await api_general.post('/api/auth/role');
        set_role(() => response.data.role);
    }

    get_role();

    return (<auth_context.Provider value={{role, set_role}}>
        {children}
    </auth_context.Provider>);
}