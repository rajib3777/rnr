import { Offcanvas, Form, Button } from 'react-bootstrap';

const SearchOffcanvas = ({ show, handleClose }) => {
    return (
        <Offcanvas show={show} onHide={handleClose} placement="end">
            <Offcanvas.Header closeButton className="justify-content-center">
            </Offcanvas.Header>
            <Offcanvas.Body>
                <div className="order-md-last">
                    <h4 className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-primary">Search</span>
                    </h4>
                    <Form className="d-flex mt-3 gap-0">
                        <Form.Control
                            className="rounded-start rounded-0 bg-light"
                            type="text"
                            placeholder="What are you looking for?"
                        />
                        <Button className="btn-dark rounded-end rounded-0" type="submit">
                            Search
                        </Button>
                    </Form>
                </div>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default SearchOffcanvas;
