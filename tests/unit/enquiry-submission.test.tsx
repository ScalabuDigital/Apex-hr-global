import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { POST } from "@/app/api/enquiries/route";
import { EnquiryServiceError, submitEnquiry } from "@/features/enquiries/enquiry-service";

const idempotencyKey = "e9f00bd2-107c-4ac1-9b62-f021884f5e88";
const enquiryUuid = "45b10965-2582-41ce-a83d-71eb747b2fc4";

function buildForm(overrides: Record<string, string | File> = {}) {
  const form = new FormData();
  form.set("purpose", "hiring");
  form.set("topic", "Recruitment & talent acquisition");
  form.set("name", "Alex Taylor");
  form.set("email", "alex@example.test");
  form.set("phone", "+44 7700 900123");
  form.set("whatsapp", "");
  form.set("company", "Example Ltd");
  form.set("role", "HR Manager");
  form.set("message", "We need to hire an HR manager.");
  form.set("website", "");
  form.set("privacyConsent", "true");
  form.set("idempotencyKey", idempotencyKey);
  form.set("sourcePath", "/contact/");
  form.set("attribution", JSON.stringify({ utm_source: "newsletter" }));
  form.set("turnstileToken", "turnstile-test-token");
  for (const [key, value] of Object.entries(overrides)) form.set(key, value);
  return form;
}

function jsonResponse(value: unknown, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json" } });
}

function mockServices(wordpress: Response) {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.startsWith("https://challenges.cloudflare.com/")) {
      return jsonResponse({ success: true, hostname: "www.apexhrllc.com" });
    }
    return wordpress;
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://www.apexhrllc.com");
  vi.stubEnv("TURNSTILE_SECRET_KEY", "turnstile-secret-test");
  vi.stubEnv("WORDPRESS_APPLICATIONS_API_URL", "https://blog.apexhrllc.co.uk/wp-json/apex-hr/v1/applications");
  vi.stubEnv("WORDPRESS_APPLICATIONS_USERNAME", "staging-integration");
  vi.stubEnv("WORDPRESS_APPLICATIONS_APP_PASSWORD", "abcd efgh ijkl mnop");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("website enquiries — server", () => {
  it("forwards a valid enquiry to the WordPress enquiries route", async () => {
    const fetchMock = mockServices(jsonResponse({ success: true, data: { uuid: enquiryUuid, duplicate: false } }, 201));
    await expect(submitEnquiry(buildForm(), "203.0.113.5")).resolves.toEqual({ enquiryId: enquiryUuid, duplicate: false });

    const [url, init] = fetchMock.mock.calls[1] as unknown as [URL, RequestInit];
    expect(String(url)).toBe("https://blog.apexhrllc.co.uk/wp-json/apex-hr/v1/enquiries");
    const headers = init.headers as Record<string, string>;
    expect(headers.Authorization).toMatch(/^Basic /);
    expect(headers["Idempotency-Key"]).toBe(idempotencyKey);
    const body = init.body as FormData;
    expect(body.get("site")).toBe("global");
    expect(body.get("purpose")).toBe("hiring");
    expect(body.get("consentVersion")).toBe("website-enquiry-v1");
    expect(body.get("sourceUrl")).toBe("https://www.apexhrllc.com/contact/");
    expect(body.get("utm_source")).toBe("newsletter");
  });

  it("requires consent, a message and a valid email", async () => {
    mockServices(jsonResponse({}));
    await expect(submitEnquiry(buildForm({ privacyConsent: "false" }), "")).rejects.toMatchObject({ code: "consent-required" });
    await expect(submitEnquiry(buildForm({ message: "" }), "")).rejects.toMatchObject({ code: "invalid-form" });
    await expect(submitEnquiry(buildForm({ email: "not-an-email" }), "")).rejects.toMatchObject({ code: "invalid-form" });
  });

  it("rejects bots that fill the hidden field and skips the security check when it is missing", async () => {
    const fetchMock = mockServices(jsonResponse({}));
    await expect(submitEnquiry(buildForm({ website: "spam" }), "")).rejects.toBeInstanceOf(EnquiryServiceError);
    await expect(submitEnquiry(buildForm({ turnstileToken: "" }), "")).rejects.toMatchObject({ code: "security-check-failed" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends without a Cloudflare check when this site has no Turnstile secret, but still traps bots", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    const fetchMock = mockServices(jsonResponse({ success: true, data: { uuid: enquiryUuid, duplicate: false } }, 201));
    await expect(submitEnquiry(buildForm({ website: "spam" }), "")).rejects.toBeInstanceOf(EnquiryServiceError);
    expect(fetchMock).not.toHaveBeenCalled();

    await expect(submitEnquiry(buildForm({ turnstileToken: "" }), "")).resolves.toEqual({ enquiryId: enquiryUuid, duplicate: false });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toBe("https://blog.apexhrllc.co.uk/wp-json/apex-hr/v1/enquiries");
  });

  it("accepts a CV only with a candidate enquiry", async () => {
    const cv = new File(["%PDF-1.7 valid test document"], "cv.pdf", { type: "application/pdf" });
    mockServices(jsonResponse({ success: true, data: { uuid: enquiryUuid, duplicate: false } }, 201));
    await expect(submitEnquiry(buildForm({ cv }), "")).rejects.toMatchObject({ code: "invalid-form" });
    await expect(submitEnquiry(buildForm({ cv, purpose: "candidate" }), "")).resolves.toMatchObject({ enquiryId: enquiryUuid });
  });

  it("reports a friendly error when WordPress is unavailable", async () => {
    mockServices(jsonResponse({ code: "apex_hr_enquiry_save_failed" }, 503));
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(submitEnquiry(buildForm(), "")).rejects.toMatchObject({ code: "service-unavailable", status: 503 });
  });

  it("is unavailable, not broken, when the WordPress credentials are not configured", async () => {
    vi.stubEnv("WORDPRESS_APPLICATIONS_APP_PASSWORD", "");
    mockServices(jsonResponse({}));
    await expect(submitEnquiry(buildForm(), "")).rejects.toMatchObject({ code: "service-unavailable" });
  });

  it("the route refuses cross-site posts and returns 201 on success", async () => {
    mockServices(jsonResponse({ success: true, data: { uuid: enquiryUuid, duplicate: false } }, 201));
    const crossSite = await POST(new Request("https://www.apexhrllc.com/api/enquiries/", { method: "POST", headers: { origin: "https://evil.example" }, body: buildForm() }));
    expect(crossSite.status).toBe(403);
    const ok = await POST(new Request("https://www.apexhrllc.com/api/enquiries/", { method: "POST", headers: { origin: "https://www.apexhrllc.com" }, body: buildForm() }));
    expect(ok.status).toBe(201);
    await expect(ok.json()).resolves.toMatchObject({ success: true, enquiryId: enquiryUuid });
  });
});

describe("website enquiries — contact form", () => {
  it("posts to the server instead of opening the visitor's email app", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "1x00000000000000000000AA");
    vi.resetModules();
    const { ContactEnquiryForm: Form } = await import("@/components/content/contact-enquiry-form");
    const fetchMock = vi.fn(async () => jsonResponse({ success: true, enquiryId: enquiryUuid }, 201));
    vi.stubGlobal("fetch", fetchMock);
    const { container } = render(<Form />);
    expect(container.innerHTML).not.toContain("mailto:");

    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Alex Taylor" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "alex@example.test" } });
    fireEvent.change(screen.getByLabelText("A little context"), { target: { value: "We need help." } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.submit(container.querySelector("form")!);

    // Without a completed security check nothing is sent.
    await screen.findByText(/complete the security check/i);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("website enquiries — sent state", () => {
  it("shows a sent confirmation after the server accepts the enquiry", async () => {
    vi.doMock("@/components/jobs/turnstile-control", () => ({
      TurnstileControl: ({ onVerify }: { onVerify: (token: string) => void }) => (
        <button type="button" onClick={() => onVerify("token")}>
          Pass security check
        </button>
      ),
    }));
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "1x00000000000000000000AA");
    vi.resetModules();
    const { ContactEnquiryForm: Form } = await import("@/components/content/contact-enquiry-form");
    const fetchMock = vi.fn(async () => jsonResponse({ success: true, enquiryId: enquiryUuid }, 201));
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<Form />);
    fireEvent.focus(screen.getByLabelText("Your name"));
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Alex Taylor" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "alex@example.test" } });
    fireEvent.change(screen.getByLabelText("A little context"), { target: { value: "We need help." } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(await screen.findByText("Pass security check"));
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/enquiries/");
    const body = init.body as FormData;
    expect(body.get("name")).toBe("Alex Taylor");
    expect(body.get("purpose")).toBe("hiring");
    expect(body.get("privacyConsent")).toBe("true");
    expect(body.get("turnstileToken")).toBe("token");
    await screen.findByText(/your enquiry has been sent to apex hr/i);
    vi.doUnmock("@/components/jobs/turnstile-control");
  });

  it("sends straight away with no security box when this site has no Turnstile key", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.resetModules();
    const { ContactEnquiryForm: Form } = await import("@/components/content/contact-enquiry-form");
    const fetchMock = vi.fn(async () => jsonResponse({ success: true, enquiryId: enquiryUuid }, 201));
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<Form />);
    fireEvent.focus(screen.getByLabelText("Your name"));
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Alex Taylor" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "alex@example.test" } });
    fireEvent.change(screen.getByLabelText("A little context"), { target: { value: "We need help." } });
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.queryByText(/security check/i)).toBeNull();
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body).toBeInstanceOf(FormData);
    await screen.findByText(/your enquiry has been sent to apex hr/i);
  });
});
