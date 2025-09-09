import { useTodosQuery } from "@/screens/main/hooks/useTodosQuery.ts";
import Header from "@/components/Header";
import TodoItem from "@/components/TodoItem";


const Main = () => {
    const { data, isLoading, error } = useTodosQuery();

    if (isLoading)
        return <div className="text-white text-center mt-10 text-xl font-[Luckiest Guy]">Loading...</div>;
    if (error)
        return <div className="text-red-500 text-center mt-10 text-xl font-[Luckiest Guy]">Error: {error.message}</div>;

    return (
        <div className="min-h-screen bg-[#0B0C10]">
            <Header />

            <main className="p-6 justify-center  mt-[50px] max-h-[900px] flex gap-6">

                <div className=" w-[700px] p-[20px] border border-b-2  flex flex-col gap-4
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
