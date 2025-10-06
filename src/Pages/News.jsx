import React from "react";
import { useLoaderData } from "react-router";

const News = () => {
  const {articles} = useLoaderData();
  // console.log(articles);
  return (
    <div className="bg-red-100">
      <h2 className="text-4xl font-bold text-center">BBC Bangla news</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-11/12 mx-auto mt-5">
        {
          articles.map(article => 
            <div key={article.id} className="card bg-base-100 shadow-sm">
              <figure className="pt-5">
                <img
                  src= {article.image.srcset[5].url}
                  className="rounded-xl w-full h-60 p-2" />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title">{article.title}</h2>
                <p>{article.description}</p>
                <p>{article.time}</p>
              </div>
            </div>
          )
        }
      </div>
    </div>
  );
};

export default News;
