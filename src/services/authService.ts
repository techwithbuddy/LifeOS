
import { supabase } from './supabaseConfig';

// Sign up a new user
export async function signUp(
    email: string,
    password: string,
    fullName: string
) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: fullName,
            },
        },
    });

    if (error) throw error;

    return data;
}

// Log in an existing user
export async function signIn(
    email: string,
    password: string
) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;

    return data;
}

// Log out the current user
export async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
}

// Get the current authenticated user
export async function getCurrentUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    return data.user;
}
