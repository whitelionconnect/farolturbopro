import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CHECKOUT_URL } from "@/components/sales-page/sales-data";
import { SalesTopSections } from "@/components/sales-page/SalesTopSections";
import { SalesOfferSections, StickyCheckoutBar } from "@/components/sales-page/SalesOfferSections";
import { createRef } from "react";

vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>("@tanstack/react-router");
  return {
    ...actual,
    Link: ({ to, children, ...props }: { to: string; children: React.ReactNode }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

describe("Farol Turbo Pro mobile-first sales page rules", () => {
  it("applies every user override and keeps all CTAs pointing to the Cakto checkout", () => {
    const heroRef = createRef<HTMLElement>();
    const { container } = render(
      <>
        <SalesTopSections heroRef={heroRef} />
        <SalesOfferSections />
        <StickyCheckoutBar visible />
      </>,
    );

    // Bloco 1: mockup + optional placeholder, no mandatory before/after text
    expect(screen.getByAltText("Mockup do produto Farol Turbo Pro")).toBeTruthy();
    expect(container.textContent).not.toMatch(/foto antes e depois real do farol/i);

    // Bloco 6, passo 4 override
    expect(screen.getByText(/os materiais ensinam como finalizar com a proteção UV/i)).toBeTruthy();

    // Bloco 7, Card 2 override
    expect(
      screen.getByText("Guia Completo Farol Turbo Pro: Restaurador de Faróis do Zero"),
    ).toBeTruthy();

    // Bloco 9 removed completely
    expect(screen.queryByText(/Veja como são as aulas por dentro/i)).toBeNull();
    expect(screen.queryByText(/INSERIR PROVA REAL/i)).toBeNull();

    // Bloco 13: single line authority, no heading or photo
    expect(
      screen.getByText(
        "Farol Turbo Pro: conteúdo prático, organizado em etapas, para quem está começando.",
      ),
    ).toBeTruthy();
    expect(screen.queryByText(/Quem está por trás/i)).toBeNull();

    // Bloco 14: FAQ question 3 with contact email
    expect(
      screen.getByText(
        "Por e-mail, logo após a confirmação do pagamento. Se tiver qualquer dúvida com o acesso, escreva para deazevedowork@gmail.com.",
      ),
    ).toBeTruthy();

    // Price R$ 19,90, 4x de R$ 5,63, strikethrough R$ 197, all 4 CTAs -> CHECKOUT_URL
    expect(screen.getByText("R$ 197")).toBeTruthy();
    expect(screen.getByText("R$ 19,90")).toBeTruthy();
    expect(screen.getByText("ou 4x de R$ 5,63")).toBeTruthy();
    const checkoutLinks = Array.from(container.querySelectorAll(`a[href="${CHECKOUT_URL}"]`));
    expect(checkoutLinks).toHaveLength(4);

    // Clicking a CTA does not throw and keeps native details FAQ usable
    fireEvent.click(checkoutLinks[0]!);
    expect(container.querySelectorAll("details")).toHaveLength(7);
  });
});