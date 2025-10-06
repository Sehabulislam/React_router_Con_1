// import React, { useEffect, useState } from 'react';
import { useEffect, useState } from 'react';
import { Link} from 'react-router';

const Home = () => {
    // const {plants} = useLoaderData();
    // console.log(plants);
    // console.log(plants);
    const [plants, setPlants] = useState([]);
    
    useEffect(() => {
            fetch('https://openapi.programming-hero.com/api/plants')
            .then(res => res.json())
            .then(data => setPlants(data?.plants))
        },[])
        

    return (
        <div className='min-h-[calc(100vh-300px)] text-4xl text-center bg-green-100'>
            <h2>Welcome To Home.</h2>
            <h2>Plants Cards</h2>
           <div className='grid grid-cols-4 gap-3 w-10/12 mx-auto p-3'>
             {
                plants.map(plant => 
                    <div key={plant.id} className="card bg-base-100 shadow-sm">
                    <figure>
                        <img
                        src={plant.image} className='h-50 w-full object-cover'/>
                    </figure>
                    <div className="card-body space-y-2">
                        <h2 className="card-title">
                        {plant.name}
                        <div className="badge badge-secondary">{plant.price} $</div>
                        </h2>
                        <p>{plant.description}</p>
                        <div className="badge badge-outline">{plant.category}</div>
                        <Link to={`/plant-details/${plant.id}`} className="btn bg-green-700 text-white w-full">Show Details</Link>
                        </div>
                    </div>
                 )
            }
           </div>
        </div>
    );
};

export default Home;