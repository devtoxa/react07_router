import { useParams } from "react-router-dom";
const Topic = () => {
    const { id } = useParams();
    return (
        <div>Topic : {id}</div>
    )
}

export default Topic