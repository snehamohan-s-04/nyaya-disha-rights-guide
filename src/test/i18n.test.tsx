import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "@/lib/i18n";

function LanguageProbe() {
  const { lang, setLang } = useLanguage();

  return (
    <>
      <output>{lang}</output>
      <button type="button" onClick={() => setLang("kn")}>
        Kannada
      </button>
    </>
  );
}

describe("language preference", () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    document.documentElement.lang = "en";
  });

  it("restores Kannada without overwriting the saved preference during initialization", async () => {
    window.localStorage.setItem("nyayadisha-lang", "kn");

    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );

    await waitFor(() => expect(screen.getByText("kn")).toBeInTheDocument());
    expect(window.localStorage.getItem("nyayadisha-lang")).toBe("kn");
    expect(document.documentElement.lang).toBe("kn");
  });

  it("persists a language change and updates the document language", async () => {
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Kannada" }));

    await waitFor(() => expect(window.localStorage.getItem("nyayadisha-lang")).toBe("kn"));
    expect(screen.getByText("kn")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("kn");
  });
});
