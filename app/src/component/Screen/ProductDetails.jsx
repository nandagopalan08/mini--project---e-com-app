import React from "react";
import products from "../../products";
import { useParams } from "react-router-dom";
import { Row, Col, Image, Button, Card, ListGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
function ProductDetails({ match }) {
  const { id } = useParams();
  const product = products.find((p) => p._id === match.params.id);
  return (
    <>
      <Link to="/" classname="btn btn-dark my-3">
        Go Back
      </Link>
      <Row>
        <Col md={6}>
        <Image scr={product.image} alt={product.name} fluid></Image>
        </Col>
        <Col md={3}>
        <ListGroup variant='flush'>
        <ListGroup.item>
            <h3>{product.name}</h3>
        </ListGroup.Item>
        <ListGroup.item>
            <h3>Rating :{product.rating} |No. of Review {product.numReviews}</h3>
        </ListGroup.Item>
        <ListGroup.item>
            <h3>Description :{product.description}</h3>
        </ListGroup>
        <ListGroup.item>
            <h3>Price :{product.price}</h3>
        </ListGroup.Item>
        </ListGroup>
        </Col>
        <Col md={3}>
        <Card className="p-4">
            <ListGroup variant="flush">
                <ListGroup.Item>
                <Row>
                    <Col>Status</Col>
                </Row>
                </ListGroup.Item>
                <ListGroup.Item>
                <Row>
                    <Col>
                    {product.countInStock>0?
                    "IN Stock" : "Out of Stock"    
                }
                    </Col>
                </Row>
                <Row>
                <Col>Catogory</Col>
                <Col>{product.category}</Col>
                </Row>
                </ListGroup.Item>
                <ListGroup.Item>
                <Row>
                <Col>Brand</Col>
                <Col>{product.brand}</Col>

                </Row>
</ListGroup.Item>
<ListGroup.Item>
                <Row>
                <Col>
                <Button className="btn-block" disabled={product.countInStock==0}></Button>
                
                
                </Col>
                

                </Row>
</ListGroup.Item>


            </ListGroup>


        </Card>
        </Col>

      </Row>
    </>
  );
}

export default ProductDetails;
