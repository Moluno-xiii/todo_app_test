import React from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import Title from "../src/components/Title";
import "@testing-library/jest-dom/vitest";

describe("Title", () => {
  const { getByRole } = render(<Title />);
  const heading = getByRole("container");

  it("should render correctly", () => {
    expect(heading).toBeInTheDocument();
  });

  it("should render name prop correctly", () => {
    expect(heading).toHaveTextContent("Welcome to");
  });
});
