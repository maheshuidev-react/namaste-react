import {CDN_URL} from "../utils/constants";
const ResaurantCard = (props) => {
    const { name, cuisines, avgRating, sla } = props.restaurant;
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={CDN_URL + props.restaurant.cloudinaryImageId}
        width={200}
      />
      <div className="cardBody">
        <h3>{name}</h3>
        <h4>{cuisines.join(", ")}</h4>
        <h4>{avgRating} rating</h4>
        <h4>{sla.slaString}</h4>
      </div>
    </div>
  );
}

export default ResaurantCard;