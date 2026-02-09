import axios from "axios";
import config from "@/config";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getQuery(params: any) {
  return axios
    .get(`${config.api.feedback}`, { params })
    .then((response) => response.data)
    .catch((error) => {
      if (error.response) return error.response.data;
      return {
        status: undefined,
        message: "Unable to connect to the server.",
      };
    });
}
