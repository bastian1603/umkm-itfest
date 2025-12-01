import { AuthProvider } from "./components/auth/AuthContext";
import { RoleGuard } from "./components/auth/RoleGuard"; 

export default function producer_layout ({children}: Readonly<{children: React.ReactNode}>) {
    return (<><AuthProvider>
        <RoleGuard role_allowed='producer'>
            {children}
        </RoleGuard>
    </AuthProvider></>);
}