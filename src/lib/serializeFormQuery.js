const serializeFormQuery = (params) => {
    const queryObject = {};
    params.forEach((value, key) => {
        queryObject[key] = value;
    });
    return queryObject;
};
export default serializeFormQuery;
