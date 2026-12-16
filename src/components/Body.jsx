import { useEffect, useState } from "react";
import ResaurantCard from "./ResaurantCard";
import Shimmer from "./Shimmer";
import restroList from "../utils/mockData";

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  //https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_600,h_400/v1675244424/scnvq8cjcdqegucs54ct

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.9615398&lng=79.2961468&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    console.log(json)
    setRestaurants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
  };

  if(restaurants?.length === 0) return <Shimmer />;

  return (
    <div className="body">
      <div className="filter">
        <div>
          <input
            type="text"
            className="search-input"
            placeholder="Search for restaurants"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="search-btn" onClick={()=>{
            const filterList = restaurants.filter((ele)=>{
              return ele.info.name.toLowerCase().includes(searchText.toLowerCase())
            })
            setRestaurants(filterList)
          }}>Search</button>
        </div>
        <button className="filter-btn">Top Rated Restaurants</button>
      </div>
      <div className="res-container">
        {restaurants?.map((restaurant) => (
          <ResaurantCard
            key={restaurant.info.id}
            restaurant={restaurant.info}
          />
        ))}
        {/* <ResaurantCard />
        <ResaurantCard />
        <ResaurantCard />
        <ResaurantCard /> */}
      </div>
    </div>
  );
};

export default Body;
