import style from "../styles/Shimmer.module.css";
const Shimmer = () => {
    return (
        // <div className="shimmer">
        //     {Array(10).fill("").map((e, index) => (
        //         <div key={index} className="shimmer-card"></div>
        //     ))}
        // </div>
        <div className={style.shimmerContainer}>
            {/* <div className={style.shimmerCard}></div>
            <div className={style.shimmerCard}></div> */}
            {Array(12).fill("").map((e, index) => (
                <div key={index} className={style.shimmerCard}></div>
            ))}
        </div>
    );
}

export default Shimmer;