import React from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductScreen({ product }) {
  return (
    <>
      <Card className="my-3 p-3 rounded">
        <Link to={`/product/${product._id}`}>
          <Card.Img src={product.image} />
        </Link>
        <Card.Body>
          <Link to={`/product/${product._id}`}>
            <Card.Title>
              <strong>{product.name}</strong>
            </Card.Title>
          </Link>
          <Card.Text as="div" className="my-3">
            {product.rating} from {product.numReviews} Reviews
          </Card.Text>
          <Card.Text as="h6">Rs {product.price}</Card.Text>
          <Link className="my-3 text-success" to={`/product/${product._id}`}>
            view more
          </Link>
        </Card.Body>
      </Card>
    </>
  );
}

export default ProductScreen;