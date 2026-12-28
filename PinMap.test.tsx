import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import PinMap from "./PinMap";

const center = { latitude: 57.7, longitude: 11.9 };

it("has no pin until the user presses the map, and then gives that position", () => {
  const onChange = vi.fn();
  const { container } = render(<PinMap center={center} position={null} onChange={onChange} />);
  expect(container.querySelector(".pin")).toBeNull();
  expect(screen.getByText("Tryck på kartan för att placera en nål.")).toBeTruthy();

  fireEvent.click(container.querySelector(".leaflet-container")!);

  expect(onChange).toHaveBeenCalledWith({
    latitude: expect.closeTo(57.7, 1),
    longitude: expect.closeTo(11.9, 1),
  });
});

it("shows the pin and formatted coordinates at the position", () => {
  const { container } = render(<PinMap center={center} position={center} onChange={vi.fn()} />);
  expect(container.querySelector(".pin")).not.toBeNull();
  expect(screen.getByText("Vald position: 57.70000, 11.90000")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Återställ till bildens GPS" })).toBeNull();
});

it("lets the user reset to the image's original GPS position after moving the pin", () => {
  const original = { latitude: 57.7, longitude: 11.9 };
  const moved = { latitude: 57.71, longitude: 11.92 };
  const onChange = vi.fn();

  render(
    <PinMap
      center={center}
      position={moved}
      originalPosition={original}
      onChange={onChange}
    />,
  );

  fireEvent.click(screen.getByRole("button", { name: "Återställ till bildens GPS" }));
  expect(onChange).toHaveBeenCalledWith(original);
});
