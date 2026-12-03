import { act, render, screen } from "@testing-library/react";
import App from "./App";

const goTo = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });

test("shows the intro page by default", () => {
  window.location.hash = "";
  render(<App />);
  expect(screen.getByText(/you can call me/i)).toBeInTheDocument();
});

test("navigates to the work and blog pages", () => {
  render(<App />);
  goTo("#/work");
  expect(screen.getByRole("heading", { name: "Work" })).toBeInTheDocument();
  goTo("#/blog");
  expect(screen.getByRole("heading", { name: "Blog" })).toBeInTheDocument();
});
