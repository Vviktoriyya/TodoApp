import toast from "react-hot-toast";

export const tostik ={
    success: (message: string) => {
        toast(message, {
            style: {
                borderRadius: '10px',
                background: '#2bbf21',
                color: '#fff',
            }
        })
    },
    error: (message: string) => {
        toast(message, {
            style: {
                borderRadius: '10px',
                background: '#ff1616',
                color: '#fff',
            }
        })
    }
}

