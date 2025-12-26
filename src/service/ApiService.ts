import { getDefaultApi } from "@/utils/utils";
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

const defaultBaseUrl = import.meta.env?.v_API_ENDPOINT
;
console.log(defaultBaseUrl)
const api = axios.create({
  baseURL: defaultBaseUrl,
  validateStatus: (status) => {
    return status >= 200 && status < 300;
  },
});

async function responseHandler(fun: Promise<AxiosResponse<any, any, {}>> ) {
	try {
		const response = await fun 
		console.log(response.data)
		return response.data
	} catch(err){
		return 
	}
}

export class ApiService {
  api: AxiosInstance;

  constructor(baseUrl?: string) {
		console.log(baseUrl)
    if (baseUrl) {
      this.api = axios.create({
        baseURL: baseUrl,
        validateStatus: (status) => {
          return status >= 200 && status < 300;
        },
				headers: {
					'Content-Type': 'application/json'
				}
      });
    } else {
			this.api = axios.create({
        baseURL: defaultBaseUrl,
        validateStatus: (status) => {
          return status >= 200 && status < 300;
        },
      });
		}
  }

  get<T>(url: string, config?: AxiosRequestConfig): Promise<T> | null {
    const conf = {
      ...config,
      method: "get",
    };
		const res = this.api(conf)
    return responseHandler(this.api(conf))
  }
}
