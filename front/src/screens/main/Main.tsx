import { useState } from "react";
import { useTodosQuery } from "@/screens/main/hooks/useTodosQuery.ts";
import Header from "@/components/Header";
import TodoItem from "@/components/TodoItem";
import { TodoService } from "@/screens/main/services/todo.service.ts";
import { useQueryClient } from "@tanstack/react-query";

const Main = () => {
    const { data, isLoading, error } = useTodosQuery();
    const queryClient = useQueryClient();

    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAddTask = async () => {
        if (!title.trim()) return;
        setLoading(true);
        try {
            await TodoService.createTodo({ title, description });
            queryClient.invalidateQueries({ queryKey: ['todos'] });
            setTitle("");
            setDescription("");
            setShowForm(false);
        } catch (err) {
            console.error("Failed to create todo:", err);
        } finally {
            setLoading(false);
        }
    };

    if (isLoading)
        return <div className="text-white text-center mt-10 text-xl font-[Luckiest Guy]">Loading...</div>;
    if (error)
        return <div className="text-red-500 text-center mt-10 text-xl font-[Luckiest Guy]">Error: {error.message}</div>;

    return (
        <div className="min-h-screen bg-[#0B0C10]">
            <Header />

            <main className="p-6 flex flex-col items-center mt-[50px] gap-6">
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="px-4 cursor-pointer py-2 bg-[#FF3CAC] text-white font-bold rounded-lg hover:bg-[#FF66B2] transition"
                >
                    {showForm ? "Cancel" : "Add Task"}
                </button>

                {showForm && (
                    <div className="w-[700px] p-4 bg-[#1B1B1B] rounded-lg flex flex-col  justify-center items-center gap-4">
                        <input
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="p-2 rounded border border-gray-500 w-full bg-[#0B0C10] text-white"
                        />
                        <textarea
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="p-2 rounded border border-gray-500 w-full  bg-[#0B0C10] text-white"
                        />
                        <button
                            onClick={handleAddTask}
                            disabled={loading}
                            className="px-4 py-2 cursor-pointer bg-[#228B22]  text-white w-[300px] font-bold rounded-lg hover:bg-[#32CD32] transition"
                        >
                            {loading ? "Adding..." : "Add Task"}
                        </button>
                    </div>
                )}

                <div className="w-[700px] p-[20px] border border-b-2 flex flex-col gap-4
                                overflow-y-auto hide-scrollbar max-h-[600px]">
                    {data && data.length > 0 ? (
                        data.map(todo => (
                            <TodoItem
                                key={todo.id}
                                id={todo.id}
                                title={todo.title}
                                description={todo.description}
                                status={todo.status}
                                createdAt={todo.createdAt}
                            />
                        ))
                    ) : (
                        <div className="text-white text-center mt-10 font-[Luckiest Guy] text-2xl">
                            No Todos yet!
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Main;
