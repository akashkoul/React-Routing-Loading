import MainNavigation from "./components/MainNavigation"
import { Outlet, useNavigation } from "react-router-dom"
export default function Root(){
    // const naviagation = useNavigation();
    return <>
    <MainNavigation />
    <main>
        {/* {naviagation.state === 'loading' && <p>Loadingg...</p>} */}
        <Outlet />
    </main>
    </>
}