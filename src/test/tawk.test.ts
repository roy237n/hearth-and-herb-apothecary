import { afterEach, describe, expect, it, vi } from "vitest";
import { openTawkChat } from "@/lib/tawk";

vi.mock("sonner", () => ({ toast: { info: vi.fn() } }));

afterEach(() => { delete window.Tawk_API; });

describe("Tawk support", () => {
  it("opens Tawk when the provider is ready", () => {
    const maximize = vi.fn();
    window.Tawk_API = { maximize };
    openTawkChat();
    expect(maximize).toHaveBeenCalledOnce();
  });

  it("opens Tawk after loading without losing the provider callback", () => {
    const onLoad = vi.fn();
    const maximize = vi.fn();
    window.Tawk_API = { onLoad };
    openTawkChat();
    window.Tawk_API.maximize = maximize;
    window.Tawk_API.onLoad?.();
    expect(onLoad).toHaveBeenCalledOnce();
    expect(maximize).toHaveBeenCalledOnce();
  });
});