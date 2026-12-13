export default Object.freeze({
  API_URL_PATTERN: /^([a-z]+)((-[a-z]+){1,})?$/,
  ROUTER_URL_PATTERN: /^((\/|:|\/:)?\w+){1,}$/,
  STORAGE_NAME_PATTERN: /^[a-zA-Z]{1,20}$/,
});
