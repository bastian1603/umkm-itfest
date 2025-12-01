"use client";
import { useAuth } from "./useAuth";
import { NextResponse } from "next/server";
import { useSearchParams, useRouter } from "next/navigation";

export const RoleGuard = ({children, role_allowed}: {children: React.ReactNode, role_allowed: string}) => {
    
    const { role, set_role } = useAuth();

    if (role === null) return;

    const router = useRouter();
    const search_params = useSearchParams();

    if (role !== role_allowed) {
        const params = new URLSearchParams(search_params.toString());
        params.set('from', 'role_guard');
        router.replace(`/login?${params.toString()}`);
        return null;
    }

    return <>{children}</>;
}