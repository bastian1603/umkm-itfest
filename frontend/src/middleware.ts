import { NextResponse } from "next/server";

export function middleware (req) {
    console.log("MIDDLEWARE:", req.nextUrl.pathname);

    const session = req.cookies.get('session');

    if (!session) {
        const login_url = new URL("/login", req.url);
        login_url.searchParams.set('from', 'protected');
        return NextResponse.redirect(login_url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/producer/:path*"]
};