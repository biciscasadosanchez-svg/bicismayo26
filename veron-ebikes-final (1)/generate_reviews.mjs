import fs from 'fs';

const names = ["Alejandro G.", "Marta V.", "Carlos S.", "Laura M.", "Javier R.", "Elena C.", "David L.", "Ana P.", "Sergio F.", "Carmen D.", "Diego T.", "Lucía N.", "Pablo B.", "Raquel H.", "Andrés J.", "Sara Q.", "Daniel W.", "Patricia K.", "Miguel Y.", "Isabel Z.", "Jorge X.", "Beatriz A.", "Víctor E.", "Silvia O.", "Roberto I.", "Nuria U.", "Antonio G.", "Cristina V.", "Fernando S.", "Teresa M."];

const foldComments = [
  "Increíble para el día a día. La pliego y la subo a la oficina sin esfuerzo.",
  "La mejor compra del año. La batería dura exactamente lo que promete.",
  "Súper ligera y muy potente. Sube las cuestas de mi ciudad como si nada.",
  "Diseño espectacular y muy práctica. Estoy encantada.",
  "Muy buena calidad de construcción, se nota que es gama alta.",
  "Perfecta para el metro y el tren. Ocupa poquísimo.",
  "El motor responde a la perfección. Una maravilla.",
  "Frenos hidráulicos top, me da mucha seguridad en bajadas.",
  "Vale cada euro. La uso a diario para ir al trabajo.",
  "Me sorprendió la aceleración. Muy cómoda y manejable."
];

const mountainComments = [
  "Un monstruo en la montaña. La suspensión es una delicia.",
  "Acabo de hacer una ruta de 60km y la batería ni se inmutó.",
  "El cuadro de carbono se nota muchísimo, súper ligera para ser una e-bike.",
  "Motor central muy reactivo, te ayuda justo cuando lo necesitas.",
  "Pura adrenalina. Supera cualquier obstáculo sin problemas.",
  "Los frenos de 4 pistones son increíbles. Mucha seguridad.",
  "Diseño agresivo y muy bonito. Estoy enamorado de esta bici.",
  "La mejor e-MTB que he probado. El sensor de par es muy natural.",
  "Autonomía bestial, subo por donde antes ni me atrevía.",
  "Muy estable en bajadas rápidas. Componentes de altísima calidad."
];

const generateReviews = (productId, commentsPool) => {
  const reviews = [];
  for (let i = 0; i < 35; i++) {
    const name = names[Math.floor(Math.random() * names.length)];
    const comment = commentsPool[Math.floor(Math.random() * commentsPool.length)] + " " + ["Recomendada 100%.", "Muy satisfecho.", "Una pasada.", "Cumple mis expectativas.", "Fantástica."][Math.floor(Math.random() * 5)];
    const rating = Math.random() > 0.3 ? 5 : 4.5;
    reviews.push({ id: `${productId}-${i}`, productId, name, rating, comment });
  }
  return reviews;
};

const foldReviews = generateReviews('veron-fold', foldComments);
const mountainReviews = generateReviews('veron-mountain', mountainComments);

const fileContent = "export interface Review {\n  id: string;\n  productId: string;\n  name: string;\n  rating: number;\n  comment: string;\n}\n\nexport const productReviews: Review[] = " + JSON.stringify([...foldReviews, ...mountainReviews], null, 2) + ";\n";

fs.writeFileSync('src/data/reviews.ts', fileContent);
console.log('Reviews generated successfully.');
