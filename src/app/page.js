import React from 'react'
import dynamic from 'next/dynamic'

import ProductSection from '@/containers/wedding/product'
import HeaderSection from '@/containers/kit/header/header'
import Testimonials from '@/components/Testimonials'
import StickyCTA from '@/components/StickyCTA'
import MedellinServiceBlock from '@/components/MedellinServiceBlock'

const ProductVideos = dynamic(() => import('@/containers/wedding/productVideos'))
const AccordionElementSection = dynamic(() => import('@/containers/elements/accordion'))
const PopularPosts = dynamic(() => import('@/containers/blog/posts'))

const HOME_TITLE = 'Kit Pinta Barriguitas en Casa | Belly Painting Colombia'
const HOME_DESCRIPTION = 'Pinta tu barriga en casa con 15 colores hipoalergénicos, plantillas y videotutoriales. Envío gratis en Colombia. Más de 1.000 familias. Ideal para baby shower.'
const HOME_IMAGE = 'https://ik.imagekit.io/ge17f66b4ma/Kit%20foto%20690x551_2rLNnbXrzh.png'

export const metadata = {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    keywords: 'kit pinta barriguitas, kit pintabarriguitas, kit pinta barriguita, pintabarriguitas, pintura barriga embarazada, kit belly painting, pinturas embarazadas, body paint embarazo, pintar barriguita, envío gratis Colombia, donde comprar pintura para pintar barriga embarazada, pinturas para pintar la barriga, pintura para embarazadas, pinturas para belly painting, pinturas para tripa embarazada',
    alternates: {
        canonical: 'https://www.croko.co/',
    },
    openGraph: {
        url: 'https://www.croko.co/',
        type: 'website',
        title: HOME_TITLE,
        description: 'Kit completo para pintar tu barriguita. Pinturas seguras + plantillas + tutorial. Envío gratis Colombia.',
        images: [{ url: HOME_IMAGE }],
    },
    twitter: {
        card: 'summary_large_image',
        title: HOME_TITLE,
        description: 'Kit completo para pintar tu barriguita. Pinturas seguras + plantillas. Envío gratis.',
        images: [HOME_IMAGE],
    },
}

const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.croko.co/#organization",
    "name": "Croko",
    "alternateName": "Kit Pinta Barriguitas en Casa",
    "url": "https://www.croko.co",
    "logo": {
        "@type": "ImageObject",
        "url": "https://www.croko.co/assets/images/logo/croko_logo.png",
        "width": 462,
        "height": 255
    },
    "image": "https://ik.imagekit.io/ge17f66b4ma/Fotokitcarrusel%20(1)%20(1)_kduJxCzra.png",
    "description": "Croko es la marca colombiana de kits para pintar barrigas de embarazadas. Pinturas hipoalergénicas, plantillas y videotutoriales para crear recuerdos únicos en familia durante el embarazo.",
    "foundingDate": "2016",
    "areaServed": {
        "@type": "Country",
        "name": "Colombia"
    },
    "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+573168161717",
        "contactType": "customer service",
        "areaServed": "CO",
        "availableLanguage": ["Spanish"]
    },
    "sameAs": [
        "https://www.instagram.com/croko_maquillaje_embarazada",
        "https://www.facebook.com/crokolina",
        "https://www.youtube.com/@Crokolina"
    ]
}

const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Kit Pinta Barriguitas en Casa - Belly Painting para Embarazadas",
    "alternateName": ["Kit Pinta Barriguitas", "Kit Pintabarriguitas", "Kit Belly Painting"],
    "description": "Crea un recuerdo inolvidable de tu embarazo junto a tu familia. Kit completo con 15 colores de pinturas hipoalergénicas, 4 pinceles profesionales, 4 diseños de plantilla más una plantilla personalizada con el nombre del bebé, y videotutoriales. Más de 1.000 familias. Ideal para baby showers y sesiones fotográficas de maternidad.",
    "image": [
        "https://ik.imagekit.io/ge17f66b4ma/Fotokitcarrusel%20(1)%20(1)_kduJxCzra.png"
    ],
    "brand": {
        "@type": "Brand",
        "name": "Croko"
    },
    "sku": "CROKO-KPB-001",
    "offers": {
        "@type": "Offer",
        "price": 190000,
        "priceCurrency": "COP",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition",
        "url": "https://www.croko.co/",
        "seller": {
            "@id": "https://www.croko.co/#organization"
        },
        "shippingDetails": {
            "@type": "OfferShippingDetails",
            "shippingRate": {
                "@type": "MonetaryAmount",
                "value": "0",
                "currency": "COP"
            },
            "shippingDestination": {
                "@type": "DefinedRegion",
                "addressCountry": "CO"
            },
            "deliveryTime": {
                "@type": "ShippingDeliveryTime",
                "handlingTime": {
                    "@type": "QuantitativeValue",
                    "minValue": 0,
                    "maxValue": 1,
                    "unitCode": "DAY"
                },
                "transitTime": {
                    "@type": "QuantitativeValue",
                    "minValue": 3,
                    "maxValue": 10,
                    "unitCode": "DAY"
                }
            }
        },
        "hasMerchantReturnPolicy": {
            "@type": "MerchantReturnPolicy",
            "applicableCountry": "CO",
            "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
            "merchantReturnDays": 5,
            "returnMethod": "https://schema.org/ReturnByMail",
            "returnFees": "https://schema.org/ReturnFeesCustomerResponsibility"
        }
    }
}

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "¿Son seguras las pinturas durante el embarazo?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "¡Absolutamente! Nuestras pinturas hipoalergénicas son especialmente formuladas para pieles sensibles y 100% seguras durante el embarazo. Son dermatológicamente probadas, no tóxicas, de uso cosmético corporal, y se remueven fácilmente con agua y jabón. Están fabricadas con ingredientes vegetales, ceras y minerales de alta pureza, sin perfume. Más de 1.000 familias las han usado sin ningún problema."
            }
        },
        {
            "@type": "Question",
            "name": "¿Qué pintura usar para pintar la barriga de embarazada y dónde comprarla?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Usa pintura cosmética corporal a base de agua, hipoalergénica y formulada para la piel. No se recomienda la pintura acrílica, la témpera ni los pintacaritas de la calle: no están hechos para aplicarse en la piel, incomodan y el acabado es pobre. En Colombia puedes comprar el Kit Pinta Barriguitas en Casa aquí mismo por $190.000 con envío gratis: trae 15 colores de pintura cosmética, plantillas, pinceles y videotutoriales."
            }
        },
        {
            "@type": "Question",
            "name": "¿Necesito habilidades artísticas para usarlo?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "¡Para nada! El kit incluye 4 plantillas de diseño fáciles de seguir, más 1 plantilla personalizada con el nombre de tu bebé, que se transfieren directamente a la piel, dejando el diseño listo para rellenar con colores. Además, viene con una guía paso a paso y videotutoriales que te acompañan en todo el proceso. Familias sin ninguna experiencia artística crean diseños hermosos. Se trata de la experiencia de conexión familiar, no de la perfección artística."
            }
        },
        {
            "@type": "Question",
            "name": "¿Cuándo es el mejor momento para hacer belly painting?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "El momento ideal es de la semana 26 a la 36. Depende de cómo se sienta cada mamá: pintar toma unas 2 horas sentada y, después de la semana 34, a algunas ya se les hace pesado, por eso conviene no dejarlo para el final. Es perfecto como actividad de baby shower o como un momento especial antes de que llegue el bebé."
            }
        },
        {
            "@type": "Question",
            "name": "¿Es un buen regalo para baby shower?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "¡Es uno de nuestros productos más regalados! A diferencia de ropa o artículos típicos que quedan olvidados, este kit crea una experiencia memorable para toda la familia. Las personas que lo regalan nos dicen que es 'el regalo que ella realmente recuerda'. Es perfecto para baby shower, revelación de género, o simplemente para celebrar el embarazo de una forma única y especial."
            }
        },
        {
            "@type": "Question",
            "name": "¿Qué incluye el kit?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "El kit incluye TODO lo necesario para una experiencia completa: 15 colores de pinturas hipoalergénicas de uso cosmético, 4 plantillas con diferentes diseños que se transfieren fácilmente a la piel, 1 plantilla personalizada con el nombre de tu bebé, 4 pinceles profesionales de diferentes tamaños, y acceso a videotutoriales paso a paso. No necesitas comprar nada más—todo está listo para crear recuerdos únicos en familia."
            }
        },
        {
            "@type": "Question",
            "name": "¿Cuánto tarda en llegar el kit?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Envío gratis a todo Colombia: llega en 3 a 10 días hábiles según tu ciudad. En Medellín te llega el mismo día o al día siguiente, según la hora del pedido."
            }
        }
    ]
}

export default function Home() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, '\\u003c') }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
            />
            <HeaderSection isKitPage={true} />
            <ProductSection />
            <Testimonials />
            <ProductVideos />
            <MedellinServiceBlock />
            <PopularPosts />
            <AccordionElementSection kit="true" />
            <StickyCTA />
        </>
    )
}
