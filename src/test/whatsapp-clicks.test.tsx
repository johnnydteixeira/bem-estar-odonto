import { cleanup, fireEvent, render } from "@testing-library/react";
import { type ComponentType } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

const CAMPO_GRANDE = "https://wa.me/5521991597096?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";
const BANGU = "https://wa.me/5521973786882?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

function renderPage() {
  const Page = Route.options.component as ComponentType;
  return render(<Page />);
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Cliques de WhatsApp", () => {
  it("entrega apenas um clique ao rastreamento por link, sem abrir uma segunda janela por código", () => {
    const { container, getByRole } = renderPage();
    fireEvent.click(getByRole("button", { name: "Abrir menu" }));
    const links = container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    expect(links.length).toBe(19);

    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    const trackedClick = vi.fn();
    document.addEventListener("click", trackedClick);
    try {
      for (const link of links) {
        trackedClick.mockClear();
        // Clicar no ícone também deve chegar uma única vez ao listener do GTM.
        fireEvent.click(link.querySelector("svg") ?? link);
        expect(trackedClick).toHaveBeenCalledTimes(1);
        const event = trackedClick.mock.calls[0]?.[0] as MouseEvent | undefined;
        expect(event?.defaultPrevented).toBe(false);
      }
      expect(open).not.toHaveBeenCalled();
    } finally {
      document.removeEventListener("click", trackedClick);
    }
  });

  it("mantém todos os agendamentos no número principal, exceto o botão próprio de Bangu", () => {
    const { container, getByRole } = renderPage();
    fireEvent.click(getByRole("button", { name: "Abrir menu" }));
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]'));
    expect(links.filter(link => link.href === CAMPO_GRANDE)).toHaveLength(18);
    const banguLinks = links.filter(link => link.href === BANGU);
    expect(banguLinks).toHaveLength(1);
    expect(banguLinks[0]?.closest("article")?.querySelector("h3")?.textContent).toBe("Bangu");
  });
});