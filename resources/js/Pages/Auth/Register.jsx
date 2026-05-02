import React, { useState } from 'react';
import { router } from '@inertiajs/react';

export default function Register() {
    const [name, setName]                   = useState('');
    const [email, setEmail]                 = useState('');
    const [password, setPassword]           = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [errors, setErrors]               = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post('/register', {
            name,
            email,
            password,
            password_confirmation: passwordConfirm,
        }, {
            onError: (err) => setErrors(err),
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-indigo-600">📝 Task Manager</h1>
                    <p className="text-sm text-gray-500 mt-1">Buat akun baru</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Nama</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                            placeholder="Nama lengkap"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            placeholder="email@example.com"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            placeholder="Minimal 8 karakter"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Konfirmasi Password</label>
                        <input
                            type="password"
                            value={passwordConfirm}
                            onChange={e => setPasswordConfirm(e.target.value)}
                            required
                            placeholder="Ulangi password"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 text-sm font-medium"
                    >
                        Daftar
                    </button>

                    {/* Link ke Login */}
                    <p className="text-center text-sm text-gray-500">
                        Sudah punya akun?{' '}
                        <a href="/login" className="text-indigo-600 hover:underline font-medium">
                            Login di sini
                        </a>
                    </p>

                </form>
            </div>
        </div>
    );
}