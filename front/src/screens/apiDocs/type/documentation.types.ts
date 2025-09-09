export interface ApiDocumentation {
    success: boolean;
    message: string;
    data: {
        endpoints: Record<string, string>;
        todoStatuses: string[];
    }
}
