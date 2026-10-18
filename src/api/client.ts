/** 统一请求封装：失败时抛出带 message 的 Error，由调用方决定兜底 */
export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status?: number,
  ) {
    super(message)
  }
}

export async function request<T>(path: string): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api${path}`)
  } catch {
    throw new ApiError('NETWORK_ERROR', '无法连接到服务端')
  }
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.code ?? 'HTTP_ERROR', body?.message ?? `请求失败（${res.status}）`, res.status)
  }
  const body = await res.json()
  return body.data as T
}
