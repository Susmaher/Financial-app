import { Outlet } from "react-router-dom";
import { SideBar } from "./components/SideBar";
import { ModalManager } from "./components/ModalManager";

export function MainLayout() {
    return (
        <>
            <ModalManager />
            <div style={{ display: "flex", gap: 0 }}>
                <SideBar />
                <div style={{ flex: 1, overflow: "auto" }}>
                    <Outlet />
                </div>
            </div>
        </>
    );
}
