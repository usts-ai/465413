export interface Testimonial {
  id: string;
  name: string;
  title: string;
  testimonial: string;
  image: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sophie Laurent',
    title: 'Cliente régulière',
    testimonial: 'AzurService a transformé mon quotidien ! Les prestataires sont toujours ponctuels et professionnels. Le ménage de ma villa n\'a jamais été aussi impeccable.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=256&q=80',
    rating: 5
  },
  {
    id: '2',
    name: 'Philippe Durand',
    title: 'Propriétaire à Cannes',
    testimonial: 'Je fais appel aux services de jardinage premium depuis 2 ans. Leur expertise a complètement transformé mon jardin qui est désormais l\'envie de tout le voisinage.',
    image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=256&q=80',
    rating: 4
  },
  {
    id: '3',
    name: 'Isabelle Moreau',
    title: 'Résidente à Saint-Tropez',
    testimonial: 'Le service de chef à domicile est exceptionnel ! J\'ai organisé un dîner pour des amis et tous ont été impressionnés par la qualité des plats et le professionnalisme du chef.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    rating: 5
  },
  {
    id: '4',
    name: 'Marc Lefevre',
    title: 'Entrepreneur',
    testimonial: 'Très satisfait des services de coaching sportif. Mon coach est attentif à mes besoins et les séances sont parfaitement adaptées à mon emploi du temps chargé.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    rating: 4
  },
];
