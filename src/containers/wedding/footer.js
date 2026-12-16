import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SocialMedia from '@/containers/elements/common/socialMedia';
import { Container, Row, Col } from 'reactstrap'

const Footer = (props) => {
    const pathname = usePathname();
    const isKit = props.kit === 'true' || pathname === '/';

    return (
        <footer className="wedding copyright copyright-bg position-relative">
            <Container>
                <Row>
                    <Col xl="3" sm="12">
                        <div className="text-center">
                            <div className="link-horizontal">
                                <ul>
                                    <SocialMedia kit={isKit ? 'true' : 'false'} />
                                </ul>
                            </div>
                        </div>
                    </Col>
                <Col xl="6" sm="12">
                    <div className="m-l-auto center-para">
                        <p className="copyright-text text-center">2016 - {new Date().getFullYear()} Croko</p>
                        <div className="service-links text-center mt-2">
                            <Link href="/belly-painting-medellin" style={{color: '#888', fontSize: '12px', textDecoration: 'none'}}>
                                Belly painting a domicilio en Medellín
                            </Link>
                            <span style={{color: '#888', fontSize: '12px', margin: '0 8px'}}>·</span>
                            <Link href="/maquillaje-para-embarazadas" style={{color: '#888', fontSize: '12px', textDecoration: 'none'}}>
                                Maquillaje seguro para embarazadas
                            </Link>
                            <span style={{color: '#888', fontSize: '12px', margin: '0 8px'}}>·</span>
                            <Link href="/carolina-rincon" style={{color: '#888', fontSize: '12px', textDecoration: 'none'}}>
                                Sobre Carolina Rincón
                            </Link>
                        </div>
                        <div className="legal-links text-center mt-2">
                            <Link href="/terminos-y-condiciones" style={{color: '#888', fontSize: '12px', textDecoration: 'none', marginRight: '15px'}}>
                                Términos y Condiciones
                            </Link>
                            <Link href="/politica-de-privacidad" style={{color: '#888', fontSize: '12px', textDecoration: 'none'}}>
                                Política de Privacidad
                            </Link>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    </footer>
    );
};

export default Footer;
