import type {FC,PropsWithChildren} from "react";
import TanstackQueryProvider from "@/providers/TanstackQueryProvider.tsx";
import ToastifyProvider from "@/providers/ToastifyProvider.tsx";


const Providers:FC<PropsWithChildren> = ({children}) => {
    return (
        <ToastifyProvider>
            <TanstackQueryProvider>
                {children}
            </TanstackQueryProvider>
        </ToastifyProvider>

    );
};

export default Providers;