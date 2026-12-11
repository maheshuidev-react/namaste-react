import ResaurantCard from "./ResaurantCard";
import restroList from "../utils/mockData";

const Body = () => {
  return (
    <div className="body">
      <div className="filter">
        <button className="filter-btn">Top Rated Restaurants</button>
      </div>
      <div className="res-container">
        {restroList.map((restaurant) => (
          <ResaurantCard key={restaurant.info.id} restaurant={restaurant.info} />
        ))}
        {/* <ResaurantCard />
        <ResaurantCard />
        <ResaurantCard />
        <ResaurantCard /> */}
      </div>
    </div>
  )
}

export default Body;