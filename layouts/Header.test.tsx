import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "@/layouts/Header";

// mock next/image
jest.mock("next/image", () => (props: any) => {
  return <img {...props} />;
});

// mock next/link
jest.mock("next/link", () => {
  return ({ children, href, ...rest }: any) => {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  };
});

// mock pathname
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

// mock search provider
jest.mock("@/provider/SearchProvider", () => ({
  useSearch: jest.fn(),
}));

import { usePathname } from "next/navigation";
import { useSearch } from "@/provider/SearchProvider";

describe("Header", () => {
  beforeEach(() => {
    (usePathname as jest.Mock).mockReturnValue("/");
  });

  test("renders navigation links", () => {
    (useSearch as jest.Mock).mockReturnValue({
      openModal: jest.fn(),
    });

    render(<Header />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("All Coins")).toBeInTheDocument();
    expect(screen.getByText("Search Coin")).toBeInTheDocument();
  });

  test("sets active class based on pathname", () => {
    (usePathname as jest.Mock).mockReturnValue("/coins");

    (useSearch as jest.Mock).mockReturnValue({
      openModal: jest.fn(),
    });

    render(<Header />);

    const link = screen.getByText("All Coins");
    expect(link.className).toMatch(/is-active/);
  });

  test("calls openModal on button click", async () => {
    const user = userEvent.setup();
    const openModalMock = jest.fn();

    (useSearch as jest.Mock).mockReturnValue({
      openModal: openModalMock,
    });

    render(<Header />);

    await user.click(screen.getByText("Search Coin"));

    expect(openModalMock).toHaveBeenCalledTimes(1);
  });
});
