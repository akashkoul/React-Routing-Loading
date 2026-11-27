import EventNavigation from "./components/EventsNavigation"
import { Outlet } from "react-router-dom"
export default function EventsRoot(){
    return <>
    <EventNavigation />
    <main>
        <Outlet />
    </main>
    </>
}