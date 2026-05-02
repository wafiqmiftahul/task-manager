import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Dashboard({ tasks: initialTasks, categories, auth }) {
    const [tasks, setTasks]       = useState(initialTasks || []);
    const [editTask, setEditTask] = useState(null);
    const [showForm, setShowForm] = useState(false);

    // Sync props ke state setiap kali Inertia reload
    useEffect(() => {
        setTasks(initialTasks || []);
    }, [initialTasks]);

    const handleLogout = () => {
        router.post('/logout');
    };

    const pendingCount = tasks.filter(t => t.status === 0).length;
    const doneCount    = tasks.filter(t => t.status === 1).length;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-indigo-600">📝 Task Manager</h1>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                        Halo, <strong>{auth?.user?.name}</strong>
                    </span>
                    <button
                        onClick={handleLogout}
                        className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto py-8 px-4">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-lg shadow p-4 text-center">
                        <p className="text-2xl font-bold text-indigo-600">{tasks.length}</p>
                        <p className="text-sm text-gray-500">Total Task</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4 text-center">
                        <p className="text-2xl font-bold text-yellow-500">{pendingCount}</p>
                        <p className="text-sm text-gray-500">Pending</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4 text-center">
                        <p className="text-2xl font-bold text-green-500">{doneCount}</p>
                        <p className="text-sm text-gray-500">Done</p>
                    </div>
                </div>

                {/* Tombol Tambah Task */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-700">Daftar Task</h2>
                    <button
                        onClick={() => { setShowForm(!showForm); setEditTask(null); }}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm"
                    >
                        {showForm ? '✕ Tutup' : '+ Tambah Task'}
                    </button>
                </div>

                {/* Form */}
                {showForm && (
                    <TaskForm
                        categories={categories}
                        editTask={editTask}
                        onCancel={() => { setShowForm(false); setEditTask(null); }}
                    />
                )}

                {/* List Task */}
                {tasks.length === 0 ? (
                    <div className="text-center py-16 text-gray-400">
                        <p className="text-4xl mb-2">📭</p>
                        <p>Belum ada task. Tambah sekarang!</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {tasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onEdit={(t) => { setEditTask(t); setShowForm(true); }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}