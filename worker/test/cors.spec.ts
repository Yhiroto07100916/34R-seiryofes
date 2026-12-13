import { describe, expect, it } from "vitest"
import { withCors } from "../src/index"

describe("CORS response headers", () => {
  it("allows the custom 34R frontend origin with credentialed requests", () => {
    const request = new Request(
      "https://34r-api.38r-seiryofes.com/api/auth/login",
      { headers: { Origin: "https://34r.38r-seiryofes.com" } },
    )
    const response = withCors(request, new Response(JSON.stringify({ success: true })))

    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(
      "https://34r.38r-seiryofes.com",
    )
    expect(response.headers.get("Access-Control-Allow-Credentials")).toBe("true")
  })

  it("preserves session cleanup and host-only session cookies for the 34R site", () => {
    const headers = new Headers()

    headers.append(
      "Set-Cookie",
      "session_id=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0",
    )
    headers.append(
      "Set-Cookie",
      "session_id=test-session; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800",
    )

    const request = new Request(
      "https://34r-seiryofes.seiryofes-2027.workers.dev/api/auth/login",
      {
        headers: {
          Origin: "https://34r-seiryofes.pages.dev",
        },
      },
    )

    const response = withCors(
      request,
      new Response(JSON.stringify({ success: true }), { headers }),
    )

    const cookies = response.headers.getAll("Set-Cookie")

    expect(cookies).toHaveLength(2)
    expect(cookies[0]).toContain("Max-Age=0")
    expect(cookies[1]).toContain("session_id=test-session")
    expect(cookies[1]).not.toContain("Domain=")

    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(
      "https://34r-seiryofes.pages.dev",
    )
    expect(response.headers.get("Access-Control-Allow-Credentials")).toBe("true")
  })
})
