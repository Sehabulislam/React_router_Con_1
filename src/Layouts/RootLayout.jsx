
import { Outlet } from 'react-router';
import NavBar from '../Components/NavBar';
import Footer from '../Components/Footer';
import { useNavigation } from 'react-router';
import Loading from '../Components/Loading';
import { createContext, useState } from 'react';

export const CartContext = createContext({});

const RootLayout = () => {

     const [cart,setCart] = useState({});
     console.log(cart);

    const navigation = useNavigation();
    // console.log(navigation);
    return (
        <CartContext.Provider value={{cart,setCart}}>
             <NavBar></NavBar>
                {
                    navigation?.state === 'loading' ? ( <Loading></Loading> ) : ( <main className='min-h-[calc(100vh-273px)] text-4xl'>
                    <Outlet></Outlet>
                     </main> )
                }
            <Footer></Footer>
        </CartContext.Provider>
    );
};

export default RootLayout;