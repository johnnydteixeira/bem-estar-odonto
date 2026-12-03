import { describe, expect, it } from "vitest";
import { units, whatsappUrl, mapsUrl, mainWhatsAppUrl } from "../lib/clinic";

const SITE_LINK = "https://wa.me/5521991597096?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";
const BANGU_LINK = "https://wa.me/5521973786882?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

describe("Contatos da clínica", () => {
  it("abre o WhatsApp de Campo Grande a partir dos botões principais", () => {
    expect(mainWhatsAppUrl).toBe(SITE_LINK);
  });
  it("abre o WhatsApp de Bangu a partir do botão da unidade Bangu", () => {
    expect(whatsappUrl(units[1].whatsapp)).toBe(BANGU_LINK);
    expect(units[1].phone).toBe("(21) 2146-5709");
  });
  it("usa o endereço informado de Campo Grande para rotas", () => {
    expect(new URL(mapsUrl(units[0].address)).searchParams.get("query")).toBe("Estrada Santa Maria, 1844 - Campo Grande, Rio de Janeiro - RJ");
  });
  it("usa o endereço informado de Bangu para rotas", () => {
    expect(new URL(mapsUrl(units[1].address)).searchParams.get("query")).toBe("Rua Roque Barbosa, 661 - Bangu, Rio de Janeiro - RJ");
  });
});
