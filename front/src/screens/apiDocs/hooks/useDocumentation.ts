import { useState, useEffect } from "react";
import type { ApiDocumentation } from "../type/documentation.types";
import DocumentationService from "../services/documentation.service";

export const useDocumentation = () => {
    const [documentation, setDocumentation] = useState<ApiDocumentation | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDocumentation = async () => {
            try {
                const data = await DocumentationService.get();
                setDocumentation(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchDocumentation();
    }, []);

    return { data: documentation, isLoading: loading, error };
};
