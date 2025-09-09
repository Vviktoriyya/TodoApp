import React, { useState } from "react";
import { TodoService } from "@/screens/main/services/todo.service.ts";
import { useQueryClient } from "@tanstack/react-query";

interface TodoItemProps {
    id: string;
    title: string;
    description: string;
    status: string;
    createdAt: string;
}

const statusColors: Record<string, string> = {
    pending: "bg-[#B8860B] text-white",
    "in-progress": "bg-[#104E8B] text-white",
    completed: "bg-[#228B22] text-white",
};

const TodoItem: React.FC<TodoItemProps> = ({ id, title, description, status, createdAt }) => {
    const [currentStatus, setCurrentStatus] = useState(status);
    const queryClient = useQueryClient();

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value;
        setCurrentStatus(newStatus);

        TodoService.updateStatus(id, newStatus)
            .then(() => queryClient.invalidateQueries({ queryKey: ['todos'] }))
            .catch(err => {
                console.error("Failed to update status:", err);
                setCurrentStatus(status);
            });
    };

    return (
        <div
            className="relative border-2 border-black p-4 rounded-lg shadow-lg mb-4
                       bg-gradient-to-r from-[#2C2C54] via-[#4B0082] to-[#1B1464]
                       font-[Luckiest Guy] tracking-wide
                       transition-all duration-300 transform
                       hover:shadow-2xl hover:-translate-y-1 hover:scale-105 hover:border-[#FF3CAC]"
        >
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-gray-200 mt-2 text-sm break-words">{description}</p>

            <div className="flex justify-between items-center mt-3 gap-2">
                <select
                    value={currentStatus}
                    onChange={handleStatusChange}
                    className={`cursor-pointer px-[10px] py-[5px] rounded-full text-xs font-bold ${statusColors[currentStatus] || "bg-gray-700 text-white"}`}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <span className="text-gray-400 text-xs">{new Date(createdAt).toLocaleString()}</span>
            </div>
        </div>
    );
};

export default TodoItem;
