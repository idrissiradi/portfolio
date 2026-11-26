import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "@/components/theme-provider";

const isHomePage =
  window.location.pathname === "/" ||
  window.location.pathname === "/index.html";

const App = () => (
  <ThemeProvider>{isHomePage ? <Index /> : <NotFound />}</ThemeProvider>
);

export default App;
