import { ApiService } from "@/service/ApiService";

export const getDefaultApi = () => import.meta.env?.v_API_ENDPOINT;

export function getApi(url: string, baseURL?: string) {
  let base = baseURL ?? getDefaultApi();
  return new ApiService(`${base}${url}`);
}

let to;
export function debounce(cb: (...args: any) => void, time = 400) {
  return (ev) => {
    console.log('herer')
    if (to) clearTimeout(to);
    to = setTimeout(() => {
      cb(ev);
    }, time);
  };
}
