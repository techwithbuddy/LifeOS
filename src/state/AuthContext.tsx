
import React, {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from 'react';

import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/src/services/supabaseConfig';

type AuthContextType = {
    session: Session | null;
    user: User | null;
    loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
    children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        // Restore the saved login session
        async function loadSession() {
            try {
                const { data, error } = await supabase.auth.getSession();

                if (error) throw error;

                if (mounted) {
                    setSession(data.session);
                    setUser(data.session?.user ?? null);
                }
            } catch (error) {
                console.error('Session restoration failed:', error);
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }

        loadSession();

        // Listen for login, logout and session changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, newSession) => {
            if (mounted) {
                setSession(newSession);
                setUser(newSession?.user ?? null);
                setLoading(false);
            }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ session, user, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }

    return context;
}
