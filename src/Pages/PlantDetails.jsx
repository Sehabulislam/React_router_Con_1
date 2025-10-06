// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
import { useContext } from 'react';
import {useLoaderData, useLocation, useNavigate} from 'react-router';
import { CartContext } from '../Layouts/RootLayout';

const  PlantDetails = () => {

    const {cart,setCart} = useContext(CartContext);
    console.log(cart);

    // const [plant,setPlant] = useState({});
    // console.log(plant);

    // const {id} = useParams()
    // console.log(id);
 
    // useEffect(() => {
        //---------normal fetch data 
        // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
        // .then(res => res.json())
        // .then(data => setPlants(data?.plants))

        //---------axios fetch data 
    //     axios(`https://openapi.programming-hero.com/api/plant/${id}`)
    //     .then(data=> setPlant(data.data.plants))
    // },[id])

    const {data} = useLoaderData();
    // console.log(data.plants);

    // const location = useLocation() ;
    // console.log(location);

    const {name,description,image,price,category} = data.plants;
    // const {name,description,image,price,category} = location.state;

    const navigate = useNavigate()

    return (
        <div className="hero h-183 w-10/12 mx-auto"
        style={{
            backgroundImage:`url(${image})`,
        }}
        >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
            <div className="max-w-lg">
            <h1 className="mb-5 text-5xl font-bold">{name}</h1>
            {/* <h1 className="mb-5 text-5xl font-bold">{cart.length}</h1> */}
           <div className='flex justify-between gap-2'>
             <h1 className="mb-5 text-2xl font-bold">Price : {price} TK</h1>
             <h1 className="mb-5 text-2xl font-bold">Category : {category}</h1>
           </div>
            <p className="mb-5 text-xl">{description}</p>
            <button onClick={()=>navigate(-1)} className="btn btn-primary">Back To Home</button>
            <button onClick={()=>setCart(prv =>console.log(prv))} className="btn btn-primary">Add To Cart</button>
            </div>
        </div>
        </div>
            );
        };
export default PlantDetails;