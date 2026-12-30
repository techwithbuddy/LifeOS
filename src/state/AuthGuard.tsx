
import React, { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from './AuthContext';

export default function AuthGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const { session, loading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;

        const currentRoute = segments[0];
        const isPublicRoute =
            currentRoute === 'login' ||
            currentRoute === 'signup' ||
            currentRoute === 'onboarding' ||
            currentRoute === undefined;

        if (!session && !isPublicRoute) {
            router.replace('/login');
        }

        if (session && (currentRoute === 'login' || currentRoute === 'signup')) {
            router.replace('/(tabs)');
        }
    }, [session, loading, segments, router]);

    if (loading) {
        return null;
    }

    return <>{children}</>;
}
