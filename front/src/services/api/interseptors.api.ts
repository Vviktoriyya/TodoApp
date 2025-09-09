import axios from "axios";
import {API_URL} from "@/config/api.config.ts";
import {tostik} from "@/utils/tostik.ts";

const instance = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});



//перехоплювач в кінці
instance.interceptors.response.use(
    (config) => config,
    async (error) => {
        console.log("< ERROR > - ", error?.response?.data?.message || error?.message)
        const originRequest = error.config;
        //isRetry параметр який ми придумали і суть, якщо isRetry немає то ми в originRequest запихажємо ісретрай = тру
        if (error.response?.status === 401 && !originRequest._isRetry) {
            originRequest._isRetry = true;
            //логіка оновленні і access token завдяки refreshToken
            return instance.request(originRequest);
        }else if (error.response?.status === 401 && originRequest._isRetry) {
            //видадення access token з cookies/localStorage
        }
        //тостік
        tostik.error(error?.response?.data || error.message)
        throw error?.response?.data || error.message;
    },
)
export default instance;
