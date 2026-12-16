'use client';
import React, { useState } from 'react';
import { Container, Row, Col } from 'reactstrap';
import SectionTitle from '@/components/SectionTitle';
import PurchaseButton from '@/components/PurchaseModal/PurchaseButton';
import { googleReviews, GOOGLE_REVIEWS_URL, GOOGLE_REVIEWS_TOTAL, HOME_REVIEWS_COUNT } from '@/data/googleReviews';
import '@/assets/scss/testimonials.scss';

const Testimonials = () => {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);

    const videoTestimonial = {
        videoId: "z0VbSzVD9gA",
        url: "https://www.youtube.com/embed/z0VbSzVD9gA",
        thumbnail: "https://img.youtube.com/vi/z0VbSzVD9gA/maxresdefault.jpg",
        customerName: "Andrea & Familia",
        title: "Nuestra experiencia con el Kit Pinta Barriguitas en Casa"
    };

    return (
        <section className="testimonials-section wedding py-5" style={{ backgroundColor: '#fff8f0' }}>
            <Container id="testimonios">
                {/* Section Header */}
                <SectionTitle title="Lo que dicen nuestras familias" />

                {/* Video Testimonial */}
                <Row className="mb-5">
                    <Col lg="6" md="8" className="mx-auto">
                        <div className="video-testimonial-container shadows">
                            <div className="video-wrapper" style={{
                                position: 'relative',
                                paddingBottom: '177.78%', // 9:16 aspect ratio for vertical video
                                height: 0,
                                overflow: 'hidden',
                                maxWidth: '100%',
                                borderRadius: '8px',
                                cursor: isVideoLoaded ? 'default' : 'pointer'
                            }}>
                                {!isVideoLoaded ? (
                                    // Video Facade - Thumbnail + Play Button
                                    <div
                                        className="video-facade"
                                        onClick={() => setIsVideoLoaded(true)}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            backgroundImage: `url(${videoTestimonial.thumbnail})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                            borderRadius: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        {/* Play Button Overlay */}
                                        <div style={{
                                            width: '80px',
                                            height: '80px',
                                            backgroundColor: 'rgba(192, 136, 47, 0.95)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                                            transition: 'transform 0.2s ease'
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <i className="fa fa-play" style={{
                                                fontSize: '32px',
                                                color: '#fff',
                                                marginLeft: '4px' // Optical centering
                                            }}></i>
                                        </div>
                                    </div>
                                ) : (
                                    // Actual YouTube iframe - only loaded after click
                                    <iframe
                                        src={`${videoTestimonial.url}?autoplay=1`}
                                        title={videoTestimonial.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            borderRadius: '8px'
                                        }}
                                    ></iframe>
                                )}
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* Reseñas reales de Google (sin marcado de schema: reglas de Google) */}
                {googleReviews.length > 0 && (
                    <p className="text-center mb-4" style={{ color: '#7e7e7e' }}>
                        <strong style={{ color: '#c0882f' }}>5,0 ⭐</strong> en Google · {GOOGLE_REVIEWS_TOTAL} reseñas
                    </p>
                )}
                {googleReviews.length > 0 && (
                    <Row>
                        {googleReviews.slice(0, HOME_REVIEWS_COUNT).map((review) => (
                            <Col lg="4" md="6" className="mb-4" key={review.name}>
                                <div className="testimonial-card shadows bg-white h-100">
                                    <div className="testimonial-rating mb-2" aria-label={`${review.rating} de 5 estrellas`}>
                                        {[...Array(review.rating)].map((_, i) => (
                                            <span key={i} className="star">⭐</span>
                                        ))}
                                    </div>
                                    <p className="testimonial-text">"{review.text}"</p>
                                    <div className="testimonial-author">
                                        <div className="author-info">
                                            <div>
                                                <p className="author-name mb-0"><strong>{review.name}</strong></p>
                                                <p className="author-location text-muted mb-0">
                                                    {review.url ? (
                                                        <a href={review.url} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>Reseña en Google</a>
                                                    ) : 'Reseña en Google'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                )}
                {GOOGLE_REVIEWS_URL && (
                    <p className="text-center mb-0">
                        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#c0882f', fontWeight: 600 }}>Ver las {GOOGLE_REVIEWS_TOTAL} reseñas en Google</a>
                    </p>
                )}

                {/* Call to Action */}
                <Row className="mt-4">
                    <Col lg="12" className="text-center">
                        <p className="social-proof-cta">
                            <strong>¿Lista para crear tu propia experiencia?</strong>
                        </p>
                        <PurchaseButton className="btn btn-default btn-white purchase-kit">Comprar el kit - $190.000</PurchaseButton>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Testimonials;
