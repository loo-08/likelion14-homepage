import {BrowserRouter, Routes, Route} from "react-router-dom";
import RootLayout from "../src/layout/RootLayout.jsx";
import Main from "../src/pages/Main/Main.jsx"
import Members from "../src/pages/Page/Members.jsx";
import Recruit from "../src/pages/Page/Recruit.jsx";
import Project from "../src/pages/Page/Project.jsx";
import Login from "../src/pages/Page/Login.jsx";
import Year14 from "../src/pages/Page/Year14.jsx";
import Year13 from "../src/pages/Page/Year13.jsx";
import Year12 from "../src/pages/Page/Year12.jsx";
import Year11 from "../src/pages/Page/Year11.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Main />} />
          <Route path="/recruit" element={<Recruit />} />
          <Route path="/project" element={<Project />} />
          <Route path="/members" element={<Members />}>
            <Route path="14기" element={<Year14 />} />
            <Route path="13기" element={<Year13 />} />
            <Route path="12기" element={<Year12 />} />
            <Route path="11기" element={<Year11 />} />
          </Route>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;