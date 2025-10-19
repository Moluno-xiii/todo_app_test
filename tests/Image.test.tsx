import React from "react";
import { describe, expect, it } from "vitest";
import Image from "../src/components/Image";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

describe("Image component", () => {
  it("should not render anything if array is empty", () => {
    const { container } = render(<Image images={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
  it("should render images correctly", () => {
    const images = [
      { name: "Image 1", url: "http://image1.url.com" },
      { name: "Image 2", url: "http://image2.url.com" },
    ];
    const { getAllByRole } = render(<Image images={images} />);
    const elements = getAllByRole("img");
    expect(elements).toHaveLength(2);
    elements.forEach((element, index) => {
      expect(element).toHaveAttribute("src", images[index].url);
    });
  });
});
