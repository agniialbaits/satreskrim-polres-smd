"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient";

export default function AdminLogin() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);

    const form = new FormData(e.currentTarget as HTMLFormElement);
    // Trim and normalize inputs to avoid accidental whitespace or casing issues
    const email = (((form.get("email") as string) || "").trim()).toLowerCase();
    const password = ((form.get("password") as string) || "").trim();

        // Debug: don't log the raw password in production. Only length here to confirm input was captured.
        console.debug('Attempting login', { email, passwordLength: password?.length });

        try {
            const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
            // Debug output to help diagnose "Invalid login credentials" cases
            console.debug('Supabase signInWithPassword response', { data, signInError });
            setLoading(false);
            if (signInError) {
                setError(signInError.message || "Login failed");
                return;
            }

            // success - you can change redirect target as needed
            setSuccess("Login berhasil, mengarahkan...");
            // small delay so user sees success message
            setTimeout(() => router.push("/admin"), 600);
        } catch (err: any) {
            setLoading(false);
            setError(err?.message || String(err) || "Terjadi kesalahan saat login");
        }
    }

    async function handleResetPassword() {
        // Ask user for email to send reset link. Prefer using the same email input if present.
        const existingEmailInput = (document.getElementById('email') as HTMLInputElement | null)?.value || '';
        const email = window.prompt('Masukkan email untuk reset password:', existingEmailInput) || '';
        if (!email) return;

        setError(null);
        setSuccess(null);
        setLoading(true);
        try {
            const { data, error } = await supabase.auth.resetPasswordForEmail(email);
            setLoading(false);
            if (error) {
                console.debug('resetPasswordForEmail response', { data, error });
                setError(error.message || 'Gagal mengirim email reset');
                return;
            }
            setSuccess('Email reset password berhasil dikirim (periksa inbox).');
        } catch (err: any) {
            setLoading(false);
            setError(err?.message || String(err) || 'Terjadi kesalahan saat mengirim reset');
        }
    }

    return (
        <div>
            <section className="bg-gray-50 dark:bg-gray-900">
                <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                    <a href="#" className="gap-3 flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
                        <Image width={26} height={26} className="mr-2" src="/logo-bareskrim.png" alt="logo" />
                        Satreskrim Polres Sumedang
                    </a>
                    <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                                Admin Login
                            </h1>

                              <form method="post" className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                                      <input autoComplete="email" type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required />
                                </div>

                                <div>
                                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                                      <input autoComplete="current-password" type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                                </div>

                                {/* inline status messages */}
                                {error && <div className="text-sm text-red-600">{error}</div>}
                                {success && <div className="text-sm text-green-600">{success}</div>}

                                <button type="submit" disabled={loading} className={`w-full text-white bg-blue-700 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}>
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>

                                <div className="text-center mt-2">
                                    <button type="button" onClick={handleResetPassword} className="text-sm text-blue-600 hover:underline">Lupa password?</button>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
