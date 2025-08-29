import React from 'react';
import Banner from './Banner';
import Category from './Category';
import Salesitems from './Salesitems';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <Category></Category>
           <Salesitems></Salesitems>
        </div>
    );
};

export default Home;