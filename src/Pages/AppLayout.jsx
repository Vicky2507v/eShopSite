import { Outlet, useNavigation } from "react-router-dom"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { Loading } from "./Loading";

export const AppLayout = () => {
    
    // loading state 
    const navigation =  useNavigation();
    // console.log(navigation);
    
    if(navigation.state === "loading") {
        return <Loading />
    }
    
    return (
        <>
            <Header />
                <Outlet/>
            <Footer />
        </>
    )
}