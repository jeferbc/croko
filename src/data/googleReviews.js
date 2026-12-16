// Reseñas REALES copiadas del Perfil de Empresa de Google de Croko
// (5,0 estrellas, 12 reseñas; copiadas el 15 dic 2026).
//
// Reglas:
//  - Solo reseñas reales, texto tal cual (incluidos emojis y "…" que escribió la clienta).
//    Solo se ajustaron mayúsculas en los nombres.
//  - NO marcar estas reseñas en el schema (Review / AggregateRating): Google no
//    permite marcar reseñas copiadas de su propia plataforma. Solo se muestran.
//  - Yessica Molina dejó 5 estrellas sin texto, por eso no aparece aquí.
//  - El orden importa: las primeras HOME_REVIEWS_COUNT se muestran en el home
//    (primero las que hablan del kit, que es lo que vende Meta).
//
// Formato de cada reseña:
//  { name: 'Nombre', text: 'Texto tal cual', rating: 5, url: 'enlace (opcional)' },

// Lista de reseñas del perfil de Google (abre directamente la pestaña "Reseñas").
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Croko/data=!4m8!3m7!1s0x6a24dab81477e549:0xf0b234f2487fa11!8m2!3d6.247907!4d-75.5814894!9m1!1b1!16s%2Fg%2F11x8zq9d5v';

export const GOOGLE_REVIEWS_TOTAL = 12;

export const HOME_REVIEWS_COUNT = 6;

const url = GOOGLE_REVIEWS_URL;

export const googleReviews = [
  {
    name: 'Daniela Bernal Cardona',
    rating: 5,
    url,
    text: 'Soy colombiana viviendo en Estados Unidos, así que decidí comprar este kit de maquillaje y ¡me encantó! Me pareció súper fácil de usar y fue una experiencia realmente maravillosa. Mi bebé no paró de moverse durante todo el proceso y fue un momento mágico porque toda la familia pudo participar y disfrutarlo juntos ❤️‍🩹❤️‍🩹. Sin duda, lo recomiendo al 100%… ¡100/100! 🤩✨',
  },
  {
    name: 'Laura Maria Sanchez Muñoz',
    rating: 5,
    url,
    text: 'Nos encantó el kit de maquillaje para barriguitas! Fue una experiencia súper especial para compartir en familia, muy fácil de usar y con colores hermosos. Quedamos felices con el resultado y con los recuerdos tan lindos que nos dejó. Súper recomendado.gracias caro por tanto',
  },
  {
    name: 'Maria Alejandra Pelaez Roman',
    rating: 5,
    url,
    text: 'Caro es una mujer maravillosa, con una energía divina y súper profesional, su trabajo es impecable y la experiencia que hay al rededor de esta actividad es hermosa. El kit es genial, muy fácil de usar y con los mejores materiales. Muchas gracias por crear experiencias memorables para las mamitas y las familias.',
  },
  {
    name: 'Angie Alvarez Barrios',
    rating: 5,
    url,
    text: 'Amé el maquillaje de mi barriguita, fue una experiencia maravillosa y lo mejor de todo es que cada miembro de la familia hizo parte del maquillaje. Caro es un ser humano muy lindo y su energía es increíble. Súper recomendado, mi bebé se los disfrutó muchísimo.',
  },
  {
    name: 'Alicia Leguizamón',
    rating: 5,
    url,
    text: 'Caro es una artista integral maravillosa. La sesión fue muy profesional y cómoda, además de que puedo garantizar que usa productos de calidad ya que no generaron ninguna alergia en mi piel. La recomiendo totalmente',
  },
  {
    name: 'Viviana Andrea Galvis Londoño',
    rating: 5,
    url,
    text: 'Caroooo. Gracias por haber plasmado en mi piel uno de los momentos más mágicos de mi vida. Tu arte no solo decoró mi pancita, sino que le dio color y forma a la emoción de esperar a mi bebé. Con cada trazo, capturaste el amor, la esperanza y la dulzura de ese instante. Talentosisisima y como persona que calidad. 🫶🏼✨💛…',
  },
  {
    name: 'Yuly Jegebo',
    rating: 5,
    url,
    text: 'Ella es única! Ella es magia hermosa! Su buena vibra y su lindo arte, son un combo perfecto para celebrar en familia! No te quedes sin vivir esta experiencia. Super recomendada!',
  },
  {
    name: 'Andrea Rincon',
    rating: 5,
    url,
    text: 'Croko es una gran artista! No sólo te pinta tu barriguita durante el embarazo, te crea hermosos murales para la habitación de tu bebé, te hace retratos, manualidades y sobre todo te brinda una experiencia cargada de buenas energias y momentos inolvidables en familia🌸Gracias Carolina!…',
  },
  {
    name: 'Lina CEO de ContableMente',
    rating: 5,
    url,
    text: 'Carolina es la mejor!! Su calidad humana y artística, son inigualables!! La contrataría siempre!!',
  },
  {
    name: 'Maria Fernanda Goez Rodriguez',
    rating: 5,
    url,
    text: 'Es una artista increíble, muy buen servicio y muy buena persona! 🐣🥰🎨👩🏻‍🎨…',
  },
  {
    name: 'Khristian Zorro',
    rating: 5,
    url,
    text: 'Una experiencia inolvidable 😍 Mis respetos para esta artista 💯…',
  },
];
