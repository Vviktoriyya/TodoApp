import instance from "@/services/api/interseptors.api.ts"; // твій axios інстанс
import type { ApiDocumentation } from "@/screens/apiDocs/type/documentation.types.ts";

export class DocumentationService {
    static async get(): Promise<ApiDocumentation> {
        // Використовуємо проксі Vite, тому тільки шлях від API
        const response = await instance.get<ApiDocumentation>("/api");
        return response.data;
    }
}
