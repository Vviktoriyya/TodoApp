import {useQuery} from "@tanstack/react-query";
import {TodoService} from "@/screens/main/services/todo.service.ts";
import type {Todo} from "@/screens/main/type/todo.type.ts";

export const useTodosQuery = () => {
    return useQuery({
        queryKey: ['todos'],
        queryFn: () => TodoService.get()
            .then(data => data.data.data as Array<Todo>)
    })
}

