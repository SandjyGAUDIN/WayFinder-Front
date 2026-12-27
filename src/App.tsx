import Footer from "./components/Footer.tsx";
import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import PwaBanner from "./components/PwaBanner.tsx";
import AuthContextProvider from "./contexts/providers/AuthProvider.tsx";
import LanguageContextProvider from "./contexts/providers/LanguageProvider.tsx";

function App() {
  return (
    <LanguageContextProvider>
      <div className="app-container">
        <AuthContextProvider>
          <Header>WayFinder</Header>
          <PwaBanner />

          <Main />
        </AuthContextProvider>

        <Footer></Footer>
      </div>
    </LanguageContextProvider>
  );
}

export default App;
