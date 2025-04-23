import React from 'react';

const BlogContainer = ({data}) => {
    console.log(data)
    return (
        <div >
  <div className="space-y-4">
      {data.map((blog, index) => (
        <div key={blog.id} className="collapse collapse-plus bg-base-100 border border-base-300">
          <input 
            type="radio" 
            name="blog-accordion" 
            defaultChecked={index === 0} 
          />
          <div className="collapse-title text-xl font-medium">
            {blog.question}
          </div>
          <div className="collapse-content">
            <p className="text-gray-600">{blog.answer}</p>
          </div>
        </div>
      ))}
    </div>
      </div>
    );
};

export default BlogContainer;