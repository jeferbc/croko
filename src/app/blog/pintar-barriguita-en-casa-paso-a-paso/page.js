import React from 'react'
import BlogDetail from '@/containers/blog/blog-detail'
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from '@/components/SchemaMarkup'
import { BlogData } from '@/database/blog/blog_database'

const SLUG = 'pintar-barriguita-en-casa-paso-a-paso'
const URL = `https://www.croko.co/blog/${SLUG}`

// Mirrors the visible "Preguntas frecuentes" section of the post.
const faqQuestions = [
    {
        question: '¿En qué mes del embarazo se pinta la barriguita?',
        answer: 'De la semana 26 a la 36. Depende de cómo se sienta cada mamá: pintar toma unas 2 horas sentada y, después de la semana 34, a algunas ya se les hace pesado, así que conviene no dejarlo para el final. En ese rango la barriguita ya tiene buen tamaño y el bebé suele responder a los pinceles.'
    },
    {
        question: '¿Es seguro para el bebé y para la mamá?',
        answer: 'Sí, si usas pinturas cosméticas a base de agua, hipoalergénicas y hechas para piel. Las del Kit Croko cumplen con eso y se retiran solo con agua. Si la mamá tiene alguna condición especial de piel, consulten antes con su médico.'
    },
    {
        question: '¿Necesito saber dibujar para pintar la barriguita?',
        answer: 'No. Con gel de transferencia, la plantilla corporal deja el contorno del diseño estampado en la piel y solo hay que rellenar con color.'
    },
    {
        question: '¿Cuánto cuesta el Kit Pinta Barriguitas y cuánto se demora en llegar?',
        answer: 'El Kit Pinta Barriguitas en Casa cuesta $190.000 COP con envío incluido a toda Colombia. Llega en 3 a 10 días hábiles; en Medellín, el mismo día o al siguiente.'
    },
    {
        question: '¿El kit sirve como regalo o para un baby shower?',
        answer: 'Sí. Es un regalo distinto para una embarazada que ya tiene de todo, y una de las actividades más bonitas para un baby shower, porque todos los invitados pueden participar.'
    },
    {
        question: '¿Y si prefiero que me la pinte una artista?',
        answer: 'En Medellín y el Valle de Aburrá, Carolina Rincón de Croko hace sesiones presenciales a domicilio.'
    }
]

export default function PintarBarriguitaEnCasaPost() {
    const post = BlogData.find(p => p.slug === SLUG)
    const postForSchema = post
        ? {
            ...post,
            image: post.image?.startsWith('http')
                ? post.image
                : `https://www.croko.co${post.image}`,
        }
        : post

    return (
        <>
            <ArticleSchema post={postForSchema} url={URL} />
            <FAQPageSchema questions={faqQuestions} />
            <BreadcrumbSchema
                items={[
                    { name: 'Inicio', item: 'https://www.croko.co' },
                    { name: 'Blog', item: 'https://www.croko.co/blog' },
                    { name: post.title, item: URL }
                ]}
            />
            <BlogDetail post={post} />
        </>
    )
}
