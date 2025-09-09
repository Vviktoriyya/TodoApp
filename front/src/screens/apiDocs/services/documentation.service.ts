import instance from "@/services/api/interseptors.api.ts";
import type { ApiDocumentation } from "../type/documentation.types";

class DocumentationService {
    static async get(): Promise<ApiDocumentation> {
        const response = await instance.get<ApiDocumentation>("/");
        return response.data;
    }
}

export default DocumentationService;
