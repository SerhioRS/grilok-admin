import {BrowserRouter,  Routes, Route } from "react-router-dom";
import { routes } from "./RouterList";
import Layout from "./components/Layout";
import './App.css'


function App() {
  return (
          <BrowserRouter>
              <Layout>
                  <Routes>
                      {
                          routes.map((route, index) => (
                              <Route path={route.path} element={route.component} key={index} />
                          ))
                      }
                  </Routes>
              </Layout>
          </BrowserRouter>
  );
}

export default App;
