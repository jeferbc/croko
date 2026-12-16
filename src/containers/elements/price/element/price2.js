import React, { Fragment } from 'react'
import { Col } from 'reactstrap'
import Link from 'next/link'

const PriceStyle = {
    div: {
        minHeight: "120px"
    }
}

const PricingTwo = () => (
    <Fragment>
        <Col md="6">
            <div className="price-container shadows text-center">
                <div className="service-feature ">
                    <div className="feature-text">
                        <span className="flaticon-rocket-ship feature-icon "></span>
                        <h3 className="text-white feature-text-heading text-center">Kit Pinta Barriguitas en Casa</h3>
                    </div>
                </div>
                <div>
                    <div className="price-feature-container" style={PriceStyle.div}>
                        <div className="price-features">
                        <h5 className="price-feature text-center">4 diseños de plantilla</h5>
                            <h5 className="price-feature text-center">Pinturas y pinceles</h5>
                            <h5 className="price-feature text-center">Videotutoriales</h5>
                            <h5 className="price-feature text-center">Envío incluido a toda Colombia</h5>
                        </div>
                        <div className="price-value">
                            <h6 className="price text-center">$<span className="large">190.000</span></h6>
                        </div>
                        <Link href='/#product' className="btn btn-default btn-white">Ver Kit Pinta Barriguitas en Casa</Link>
                    </div>
                </div>
            </div>                          
        </Col>
    </Fragment>
)

export default PricingTwo;