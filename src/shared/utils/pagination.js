export function getPagination(headers = {}) {
  const page = Number(headers['x-janis-page'] || headers['x-page'] || 1);
  const pageSize = Number(headers['x-janis-page-size'] || headers['x-page-size'] || 60);

  const safePage = page > 0 ? page : 1;
  const safePageSize = pageSize > 0 && pageSize <= 200 ? pageSize : 60;

  return {
    page: safePage,
    pageSize: safePageSize,
    skip: (safePage - 1) * safePageSize,
    take: safePageSize
  };
}
export function paginate(data, total, page, pageSize) {
  return {
    data,
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) }
  };
}
