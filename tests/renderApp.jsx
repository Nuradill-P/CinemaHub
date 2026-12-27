import { render } from "@testing-library/react";
import { useLayoutEffect } from "react";
import { MemoryRouter, useLocation, useNavigationType } from "react-router-dom";
import { vi } from "vitest";
import App from "../src/App";
import { AuthProvider } from "../src/context/AuthContext";
import { ThemeProvider } from "../src/context/ThemeContext";
import { FavoritesProvider } from "../src/context/FavoritesContext";

export function renderApp(path) {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const route = {};
  function RouteObserver() {
    const location = useLocation();
    const action = useNavigationType();
    useLayoutEffect(() => {
      route.location = location;
      route.action = action;
    }, [location, action]);
    return null;
  }
  const view = render(
    <ThemeProvider>
      <FavoritesProvider>
        <AuthProvider>
          <MemoryRouter initialEntries={[path]} useTransitions={false}>
            <RouteObserver />
            <App />
          </MemoryRouter>
        </AuthProvider>
      </FavoritesProvider>
    </ThemeProvider>,
  );
  return { route, unmount: view.unmount };
}
