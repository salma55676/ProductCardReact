import { Card } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Salma";

const App = () => {
  return (
    <div className="d-flex flex-column align-items-center mt-5">
      <Card style={{ width: "22rem" }} className="shadow">
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h3 className="mt-4">
        Hello, {firstName ? firstName : "there!"}
      </h3>

      {firstName && (
        <img style={{ width: "100px" }}
          src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
          alt="User"
          className="rounded-circle mt-2"
        />
      )}
    </div>
  );
};

export default App;
