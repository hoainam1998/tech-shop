import axios, { type AxiosRequestConfig } from 'axios';
import { sanitizeData } from '@monorepo/utils';
import { Environments } from '@monorepo/helpers';

const api = axios.create({
  baseURL: Environments.ApiBaseUrl,
  timeout: Environments.RequestTimeout,
});

api.interceptors.request.use(
  function (config) {
    sanitizeData(config);
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    return Promise.reject(error);
  },
);

export type { AxiosRequestConfig };
export default api;
