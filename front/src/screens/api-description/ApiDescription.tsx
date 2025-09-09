import Header from "@/components/Header.tsx";
import {useDocumentation} from "@/screens/apiDocs/hooks/useDocumentation.ts";


const ApiDescription = () => {
    const { data, isLoading, error } = useDocumentation();

    if (isLoading) return <div>Loading documentation...</div>;
    if (error) return <div>{error}</div>;
    if (!data?.success) return <div>{data?.message}</div>;

    return (
        <div>
            <Header />
            <main className="p-4 text-white">
                <h1 className="text-3xl font-bold mb-4">API Documentation</h1>

                <h2 className="text-xl font-semibold mb-2">Endpoints:</h2>
                <ul className="list-disc ml-6 mb-4">
                    {data.data.endpoints &&
                        Object.entries(data.data.endpoints).map(([key, desc]) => (
                            <li key={key}>
                                <span className="font-mono">{key}</span>: {desc}
                            </li>
                        ))}
                </ul>

                <h2 className="text-xl font-semibold mb-2">Todo Statuses:</h2>
                <ul className="list-disc ml-6">
                    {data.data.todoStatuses?.map((status) => (
                        <li key={status}>{status}</li>
                    ))}
                </ul>
            </main>
        </div>
    );
};

export default ApiDescription;
