import instance from "@/services/api/interseptors.api";
import { getTodoList } from "@/config/api.config";

export const TodoService = {
    get: () => {
        return instance({
            method: "GET",
            url: getTodoList()
        });
    },
    updateStatus: (id: string, status: string) => {
        return instance({
            method: "PUT",
            url: `${getTodoList()}/${id}`,
            data: { status }
        });
    },
    createTodo: (todo: { title: string; description?: string }) => {
        return instance({
            method: "POST",
            url: getTodoList(),
            data: todo
        });
    }

};
