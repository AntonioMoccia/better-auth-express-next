"use client"

import { useAuth } from '@/context/auth-provider'
import { Button } from '@/components/ui/button';

export const NavBar = () => {
    const { session, logout } = useAuth();

    return (
        <nav>
            <h1>Dashboard</h1>
            {session ? <p>Welcome back, {session?.user?.name}!</p> : <p>Please log in.</p>}
            <Button
                onClick={async () => await logout()}
            >Log out</Button>

        </nav>
    );
};