import React from 'react';
import Banner from '../Component/Banner';
import Counter from '../Component/Counter';
import { useLoaderData } from 'react-router';
import Container from '../Component/Container';


const Home = () => {

    const data = useLoaderData()
    console.log(data)

    return (
        <div>
            <Banner/>
          <Container lawyers={data}/>
          <Counter/>
        </div>
    );
};

export default Home;