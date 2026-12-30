import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { insert, invoke } = vi.hoisted(() => ({
  insert: vi.fn(),
  invoke: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ insert }), functions: { invoke } },
}));

import App from "@/App";

const hosts = [
  "rt.gnnvision.com",
  "track.gnnvision.com",
  "rapidgeo.gnnvision.com",
  "cntdrone1.org",
  "drone1.gnnvision.com",
  "nastava.gnnvision.com",
  "kviz.gnnvision.com",
  "iot.gnncompany.org",
  "tamex.gnncompany.org",
  "jetson.gnncompany.org",
  "fin.gnncompany.org",
];

let container: HTMLElement;
let root: Root;

const button = (name: string) => {
  const found = [...container.querySelectorAll("button")].find(
    (b) => (b.getAttribute("aria-label") ?? b.textContent) === name,
  );
  if (!found) throw new Error(`Nema dugmeta: ${name}`);
  return found;
};

const field = (label: string) => {
  const found = [...container.querySelectorAll("label")].find((l) => l.textContent?.startsWith(label));
  if (!found?.control) throw new Error(`Nema polja: ${label}`);
  return found.control as HTMLInputElement | HTMLTextAreaElement;
};

const click = (name: string) => act(async () => button(name).click());

const fill = (label: string, value: string) =>
  act(async () => {
    const el = field(label);
    // React prati vrijednost polja, pa se mora postaviti preko izvornog settera
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value")!.set!.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });

const hrefs = () => [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");

beforeEach(async () => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  localStorage.clear();
  document.documentElement.className = "";
  insert.mockReset().mockResolvedValue({ error: null });
  invoke.mockReset().mockResolvedValue({ error: null });
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
  await act(async () => root.render(<App />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("početna stranica", () => {
  it("ima link za svaki projekat", () => {
    for (const host of hosts) expect(hrefs()).toContain(`https://${host}`);
  });

  it("svaki link u meniju vodi na postojeći dio stranice", () => {
    const anchors = hrefs().filter((href) => href.startsWith("#"));
    expect(anchors.length).toBeGreaterThan(0);
    for (const href of anchors) expect(document.getElementById(href.slice(1))).not.toBeNull();
  });

  it("prebacuje jezik", async () => {
    expect(container.querySelector("h1")).toHaveTextContent("Od sistemskog rješenja do aplikacije");
    await click("en");
    expect(container.querySelector("h1")).toHaveTextContent("From system solutions to apps");
    expect(document.documentElement.lang).toBe("en");
  });

  it("počinje u dnevnom prikazu i pamti noćni", async () => {
    expect(document.documentElement).not.toHaveClass("dark");
    await click("Prebaci na noćni prikaz");
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });
});

describe("kontakt forma", () => {
  const fillAll = async () => {
    await fill("Ime i prezime", " Test Osoba ");
    await fill("Email", "test@example.com");
    await fill("Poruka", "Zdravo");
  };

  it("ne šalje praznu poruku", async () => {
    await click("Pošalji poruku");
    expect(insert).not.toHaveBeenCalled();
  });

  it("čuva poruku i šalje obavijest", async () => {
    await fillAll();
    await click("Pošalji poruku");
    const payload = { name: "Test Osoba", email: "test@example.com", company: null, message: "Zdravo" };
    expect(insert).toHaveBeenCalledWith(payload);
    expect(invoke).toHaveBeenCalledWith("send-contact-email", { body: payload });
    expect(container).toHaveTextContent("Hvala vam!");
  });

  it("javlja grešku i čuva upisano kad slanje ne uspije", async () => {
    insert.mockResolvedValue({ error: new Error("x") });
    await fillAll();
    await click("Pošalji poruku");
    expect(container).toHaveTextContent("Pokušajte ponovo ili nas nazovite.");
    expect(field("Poruka")).toHaveValue("Zdravo");
  });
});
