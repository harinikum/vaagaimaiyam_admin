// import { ThemeProvider } from "@mui/material/styles";
// import RouterConfig from "./router/RouterConfig";
// import { BrowserRouter as ParentRouter } from "react-router-dom";
// import { appTheme } from "./theme/appTheme";
// import "@fontsource-variable/open-sans";
// import NavContextProvider from "./context/navContext";
// import { AuthProvider } from "./context/authContext";
// // import RouterConfig from "./router/RouterConfig";
// import { BrowserRouter as ParentRouter } from "react-router-dom";
// import { appTheme } from "./theme/appTheme";
// import "@fontsource-variable/open-sans";
// import NavContextProvider from "./context/navContext";


// function App() {
//   return (
//     <ThemeProvider theme={appTheme}>
//       <ParentRouter path="/">
//         <NavContextProvider>
//           <RouterConfig />
//         </NavContextProvider>
//       </ParentRouter>
//     </ThemeProvider>
//   );
// }

// export default App;


import { ThemeProvider } from "@mui/material/styles";
import { BrowserRouter as ParentRouter } from "react-router-dom";
import { appTheme } from "./theme/appTheme";
import "@fontsource-variable/open-sans";

import NavContextProvider from "./context/navContext";
import { AuthProvider } from "./context/authContext";
import RouterConfig from "./router/RouterConfig";

function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <ParentRouter>
        <NavContextProvider>
          <AuthProvider>
            <RouterConfig />
          </AuthProvider>
        </NavContextProvider>
      </ParentRouter>
    </ThemeProvider>
  );
}

export default App;
