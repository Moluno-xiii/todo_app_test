import React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import UserAccount from "../src/components/UserAccount";
import "@testing-library/jest-dom/vitest";

describe("User Account", () => {
  it("Should render edit button when user is admin", () => {
    const { getByRole } = render(
      <UserAccount user={{ isAdmin: true, name: "James earl jones" }} />
    );
    const editButton = getByRole("button");
    expect(editButton).toBeInTheDocument();
    expect(editButton).toHaveTextContent(/edit/i);
  });
  it("should show user name when given", () => {
    const { getByText } = render(
      <UserAccount user={{ isAdmin: true, name: "james gunn" }} />
    );
    expect(getByText(/james gunn/i)).toBeInTheDocument();
  });
  it("should not render edit button when user isn't admin", () => {
    const { queryByRole } = render(
      <UserAccount user={{ isAdmin: false, name: "Cyril jenkins" }} />
    );
    const editButton = queryByRole("button");
    expect(editButton).not.toBeInTheDocument();
  });
});
