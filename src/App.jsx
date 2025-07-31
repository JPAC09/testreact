import "/src/styles/styles.css";
import MainContainer from "./pages/MainContainer";
import NavContainer from "./pages/NavContainer";
import NavLogo from "./pages/NavLogo";
import NavButtonsContainer from "./pages/NavButtonsContainer";
import NavButton from "./pages/NavButton";
import ContentContainer from "./pages/ContentContainer";
import {
  SETTINGS_ICON,
  BARCHART_ICON,
  CARDLIST_ICON,
  BAGCHECKFILL_ICON,
} from "./assets/NavIcons";

import logo from "/src/assets/AMD_Logo.svg";
import ResultList from "./pages/ResultList";

const items = [
  { name: "Apple", qty: 1, unit: "pcs" },
  { name: "Pork", qty: 2, unit: "kg" },
  { name: "Potato", qty: 1, unit: "pcs" },
];

function App() {
  return (
    <MainContainer>
      <NavContainer>
        <NavLogo logo={logo} alt="AMD logo" />
        <NavButtonsContainer>
          <NavButton>{CARDLIST_ICON}</NavButton>
          <NavButton>{BAGCHECKFILL_ICON}</NavButton>
          <NavButton>{BARCHART_ICON}</NavButton>
          <NavButton>{SETTINGS_ICON}</NavButton>
        </NavButtonsContainer>
      </NavContainer>
      <ContentContainer>
        <ResultList items={items} />
      </ContentContainer>
    </MainContainer>
  );
}

export default App;
