import { useParams } from 'react-router-dom';
function LoginResult() {
    const { id, pw } = useParams();
    return (
        <div>
            <p>id : {id} </p>
            <p>pw : {pw}</p>
        </div>
    )
}
export default LoginResult