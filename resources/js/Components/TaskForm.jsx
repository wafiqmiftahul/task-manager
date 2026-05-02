import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';

export default function TaskForm({ categories, editTask, onCancel }) {
    const [title, setTitle]             = useState('');
    const [description, setDescription] = useState('');
    const [categoryId, setCategoryId]   = useState('');

    useEffect(() => {
        if (editTask) {
            setTitle(editTask.title || '');
            setDescription(editTask.description || '');
            setCategoryId(editTask.category_id || '');
        } else {
            setTitle('');
            setDescription('');
            setCategoryId('');
        }
    }, [editTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = { title, description, category_id: categoryId };

        if (editTask) {
            router.post(`/update/${editTask.id}`, data);
        } else {
            router.post('/store', data);
        }
        onCancel();
    };

    return (
        <div className="bg-white rounded-lg shadow p-5 mb-4">
            <h3 className="text-md font-semibold text-gray-700 mb-4">
                {editTask ? '✏️ Edit Task' : '➕ Tambah Task Baru'}
            </h3>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Judul Task <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                        placeholder="Masukkan judul task..."
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>

                <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Deskripsi
                    </label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Deskripsi task (opsional)..."
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                        Kategori
                    </label>
                    <select
                        value={categoryId}
                        onChange={e => setCategoryId(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        <option value="">-- Pilih Kategori --</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm"
                    >
                        {editTask ? 'Update Task' : 'Simpan Task'}
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 text-sm"
                    >
                        Batal
                    </button>
                </div>
            </form>
        </div>
    );
}