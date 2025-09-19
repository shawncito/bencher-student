const serializeFormQuery = (params: URLSearchParams): Record<string, string> => {
  const queryObject: Record<string, string> = {};

  params.forEach((value, key) => {
    queryObject[key] = value;
  });

  return queryObject;
}

export default serializeFormQuery;
