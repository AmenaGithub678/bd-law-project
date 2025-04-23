import React from 'react';
import { useLoaderData } from 'react-router';
import BlogContainer from '../Component/BlogContainer';

const Blogs = () => {
    const blogsdata = useLoaderData()
    console.log(blogsdata)
    return (
        <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Blogs</h1>
      <p className='text-lg font-medium  text-center py-4 text-gray-400'>Let's explore some basic concept about react router that will make you a good developer.</p>
      <BlogContainer data={blogsdata}/>
    </div>
    );
};

export default Blogs;