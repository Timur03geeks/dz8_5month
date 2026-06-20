import { Link, useNavigate } from "react-router-dom";
import { Button } from "antd";

const NotFound = () => {

    const navigate = useNavigate();

  return (
    <div className="notFound">
        <h1>404</h1>
        <h2>Page not found</h2>
        <Button type="primary" onClick={() => navigate("/")} >Home</Button>
    </div>
  );
}

export default NotFound;