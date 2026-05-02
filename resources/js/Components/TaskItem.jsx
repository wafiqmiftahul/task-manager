import React from 'react';
import { router } from '@inertiajs/react';

export default function TaskItem({ task, onEdit }) {

    const handleToggle = () => {
        router.post(`/toggle/${task.id}`);
    };

    const handleDelete = () => {
        if (confirm('Yakin hapus task ini?')) {
            router.get(`/delete/${task.id}`);
        }
    };

    return (
        <div className={`bg-white rounded-lg shadow p-4 flex items-start gap-3 ${task.status ? 'opacity-60' : ''}`}>

            <button
                onClick={handleToggle}
                className={`mt-1 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                    task.status
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-gray-300 hover:border-indigo-400'
                }`}
            >
                {task.status ? '✓' : ''}
            </button>

            <div className="flex-1">
                <p className={`font-medium text-gray-800 ${task.status ? 'line-through text-gray-400' : ''}`}>
                    {task.title}
                </p>
                {task.description && (
                    <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                )}
                {task.category && (
                    <span
                        className="inline-block text-xs px-2 py-0.5 rounded-full text-white mt-2"
                        style={{ backgroundColor: task.category.color }}
                    >
                        {task.category.name}
                    </span>
                )}
            </div>

            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                task.status
                    ? 'bg-green-100 text-green-600'
                    : 'bg-yellow-100 text-yellow-600'
            }`}>
                {task.status ? 'Done' : 'Pending'}
            </span>

            <div className="flex gap-2 flex-shrink-0">
                <button
                    onClick={() => onEdit(task)}
                    className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded hover:bg-blue-200"
                >
                    ✏️ Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded hover:bg-red-200"
                >
                    🗑️ Hapus
                </button>
            </div>
        </div>
    );
}