import React from "react";
import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import ExpandableText from "../src/components/ExpandableText";
import { render } from "@testing-library/react";
import { longText, shortText } from "../src/App";
import userEvent from "@testing-library/user-event";

describe("Expandable text", () => {
  it("should render only shorttext element when length is less than limit", () => {
    const { getByText, queryByRole } = render(
      <ExpandableText text={shortText} />
    );

    const shortArticle = getByText(shortText);
    const expandedText = queryByRole("expandedText");
    const unexpandedText = queryByRole("unexpandedText");

    expect(shortArticle).toBeInTheDocument();
    expect(expandedText).not.toBeInTheDocument();
    expect(unexpandedText).not.toBeInTheDocument();
  });

  it("should render text correctly depending on button click", async () => {
    const { getByRole, queryByRole } = render(
      <ExpandableText text={longText} />
    );

    const user = userEvent.setup();

    const expandButton = getByRole("button");

    expect(queryByRole("unexpandedText")).toBeInTheDocument();
    expect(queryByRole("expandedText")).not.toBeInTheDocument();
    expect(expandButton).toHaveTextContent(/expand/i);
    expect(expandButton).toBeInTheDocument();

    await user.click(expandButton);

    expect(queryByRole("unexpandedText")).not.toBeInTheDocument();
    expect(queryByRole("expandedText")).toBeInTheDocument();
    expect(queryByRole("expandedText")).toHaveTextContent(longText);
    expect(expandButton).toHaveTextContent("Hide");
  });
});
