import React from "react";
import { NavLink } from "react-router-dom";
import { directory } from "../util/directory";
import Copyright from "../components/Copyright";
import logo from "../assets/images/logo.png";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="p-5 bg-orange-400 shadow-lg">
        <div className="container mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center justify-center">
            <a href="/">
              <img className="w-96" src={logo} alt="ConnectiCube" />
            </a>
          </div>
          <nav className="flex flex-row items-center justify-center gap-8">
            {directory
              .filter((tab) => tab.name)
              .map((tab) => (
                <NavLink
                  key={tab.name}
                  to={tab.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-white border-b-2 border-white text-xl font-bold"
                      : "text-orange-100 text-xl hover:text-white transition duration-300 font-medium"
                  }
                >
                  {tab.name}
                </NavLink>
              ))}
          </nav>
        </div>
      </header>
      <main className="flex-grow bg-gray-100 flex flex-col items-stretch">
        {children}
      </main>
      <footer className="p-5 bg-gray-900 text-gray-100 text-sm">
        <div className="mx-auto text-center">
          <Copyright />
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
