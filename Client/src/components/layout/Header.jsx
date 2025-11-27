
//Header.jsx
import { ReactSVG } from "react-svg";
import closeIcon from "../../assets/left_panel_close_icon.svg";
import openIcon from "../../assets/left_panel_open_icon.svg";

export default function Header({
  toggleSidebar,
  sidebarIsOpen,
}) {
  return (
    <div className="mb-6 border-b border-slate-200 pb-4">
      <div className="flex items-center justify-between">
        {/* Sidebar toggle + Title */}
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-slate-100 border border-slate-200 transition"
            aria-label={sidebarIsOpen ? "Close sidebar" : "Open sidebar"}
            title={sidebarIsOpen ? "Close sidebar" : "Open sidebar"}
          >
            {sidebarIsOpen ? (
              <ReactSVG
                src={closeIcon}
                beforeInjection={(svg) => {
                  svg.classList.add("w-7", "h-7", "text-slate-700");
                }}
              />
            ) : (
              <ReactSVG
                src={openIcon}
                beforeInjection={(svg) => {
                  svg.classList.add("w-7", "h-7", "text-slate-700");
                }}
              />
            )}
          </button>
          <h1 className="text-3xl font-sm text-slate-800">Work Orders</h1>
        </div>

        {/* Right side controls */}
        <div className="flex items-center space-x-3">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-xl border border-blue-600 hover:bg-blue-700 hover:border-blue-700 transition"
            title="Create new work order"
          >
            + Create Work Order
          </button>
          <input
            type="text"
            placeholder="Search"
            className="px-3 py-2 border rounded-lg text-sm w-48 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            aria-label="Search work orders"
          />
        </div>
      </div>
    </div>
  );
}

