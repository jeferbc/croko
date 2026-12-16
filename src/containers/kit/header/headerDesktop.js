'use client'
import React from 'react';
import {Container,Row,Col} from 'reactstrap'
import Link from 'next/link'
import PurchaseButton from '@/components/PurchaseModal/PurchaseButton'

const ContactButtonStyles = {
    div: {
        display: "inline-flex",
        width: "100%",
        justifyContent: "center"
    },
    a: {
        padding: "16px 47px"
    },
    p: {
        animation: 'none'
    }
}

const HeaderDesktop = ({ isKitPage, customTitle }) => {
    return (
        <section className="wedding header" id="header">
            <div className="wedding-content">
                <div
                    className="wedding bg slider-bg"
                    style={{ position: 'relative', backgroundImage: 'none' }}
                >
                {/* Background image as actual img element for LCP optimization */}
                {/* URL must match preload in layout.js exactly */}
                <img
                    src="https://ik.imagekit.io/ge17f66b4ma/tr:q-40,f-webp/countdown-bg_pgiKvb7Cv.png?updatedAt=1758993722284"
                    alt=""
                    width={1920}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        zIndex: -1
                    }}
                />
                <div className="d-inline-flex justify-content-center align-items-center w-100">
                    <div className="set-abs girl">
                        <img
                            src={isKitPage
                                ? "https://ik.imagekit.io/ge17f66b4ma/family_header_cz4Hj1SWB.png?tr=w-900,q-75,f-webp"
                                : "https://ik.imagekit.io/ge17f66b4ma/Imagen%20header%20page%20(5)__uFybJDlQ.png?tr=w-900,q-75,f-webp"
                            }
                            alt="Crea recuerdos únicos en familia con belly painting"
                            width={900}
                            height={900}
                            className="img-fluid"
                            id="girl"
                            loading="eager"
                            fetchPriority="high"
                            style={{ maxWidth: '100%', height: 'auto' }}
                        />
                    </div>
                    <Container>
                        <Row>
                            <Col lg="5" className="offset-lg-7">
                                <div className="center-text m-t-50">
                                    <div className="simple-text">
                                        <div className="title">
                                            <div className="main-title">
                                                <h1 className="gradient-text" style={isKitPage ? { letterSpacing: '0' } : {}}>
                                                    {customTitle || (isKitPage ? 'Crea recuerdos únicos en familia con tu bebé' : 'Maquillaje Prenatal')}
                                                </h1>
                                            </div>
                                        </div>
                                        <p className="header-sub-text text-center" style={ContactButtonStyles.p}>
                                            {isKitPage
                                                ? 'Pinturas seguras + plantillas fáciles + guías paso a paso'
                                                : 'Celebra este momento especial con arte y disfruta de una experiencia creativa única, mientras creas recuerdos inolvidables en familia.'
                                            }
                                        </p>
                                        {isKitPage && (
                                            <div className="header-trust-badges text-center mt-3 mb-3">
                                                <small className="text-muted">
                                                    <span className="me-3">
                                                        <i className="fa fa-clock-o ml-2" style={{ color: '#c0882f' }}></i> Momento ideal: semanas 26-36
                                                    </span>
                                                    <span className="me-3">
                                                        <i className="fa fa-heart ml-2" style={{ color: '#c0882f' }}></i> +1.000 familias felices
                                                    </span>
                                                    <span className="me-3">
                                                        <i className="fa fa-truck ml-2" style={{ color: '#c0882f' }}></i> Envío gratis
                                                    </span>
                                                </small>
                                            </div>
                                        )}
                                        {!isKitPage && (
                                            <div style={ContactButtonStyles.div}>
                                                <a className="btn btn-default btn-white whatsapp-local" target="_blank" href={"https://wa.me/573168161717?text=Hola Carolina, estoy interesada en una sesión de pinta barriguitas en Medellín"}>Maquillaje Medellín</a>
                                            </div>
                                        )}
                                        <div style={{...ContactButtonStyles.div, marginTop: '25px'}} className='d-none d-lg-flex'>
                                            {isKitPage ? (
                                                <PurchaseButton className="btn btn-default btn-white purchase-kit" style={ContactButtonStyles.a}>
                                                    Obtener Kit - $190.000
                                                </PurchaseButton>
                                            ) : (
                                                <Link href='/#product' className="btn btn-default btn-white" style={ContactButtonStyles.a}>
                                                    Kit Pinta Barriguitas en Casa
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </div>
        </div>
    </section>
    );
};

export default HeaderDesktop;
