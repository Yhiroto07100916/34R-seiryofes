interface PagesFunctionContext {
  request: Request
  env: {
    API_BASE_URL?: string
  }
}

const DEFAULT_API_BASE_URL = "https://34r-seiryofes.seiryofes-2027.workers.dev"

export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const apiBaseUrl = (context.env.API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/$/, "")
  const incomingUrl = new URL(context.request.url)
  const upstreamUrl = new URL(
    incomingUrl.pathname + incomingUrl.search,
    apiBaseUrl,
  )

  const upstreamRequest = new Request(upstreamUrl.toString(), context.request)
  return fetch(upstreamRequest)
}
