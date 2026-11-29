export const site = {
  name: 'FORMA', descriptor: 'ARCHITECTURE & SPATIAL DESIGN',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://forma-spatial-studio-demo.noisywood1024.chatgpt.site',
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || '',
  description: 'Thoughtful architecture, refined interiors, and spaces that feel unmistakably yours. An illustrative studio portfolio.',
};
export const navigation = [['Home','/'],['Studio','/about/'],['Architecture','/architecture/'],['Interiors','/interiors/'],['Projects','/projects/'],['Contact','/contact/']];
// Unsplash photographs are illustrative references, not photographs of commissioned work.
export const images = {
 cinematic: '/images/forma-golden-residence.jpg',
 sculptural: '/images/sculptural-home.jpg', material: '/images/material-study.jpg',
 hero: '/images/residence.jpg', studio: '/images/studio.jpg', interior: '/images/interior.jpg', villa: '/images/villa.jpg', courtyard: '/images/courtyard.jpg', kitchen: '/images/kitchen.jpg', bedroom: '/images/bedroom.jpg', detail: '/images/detail.jpg',
};
export const imageSources = {
 sculptural: 'photo-1600585154526-990dced4db0d', material: 'photo-1527134685721-9c6c89b8a213',
 residence: 'photo-1600607687920-4e2a09cf159d', studio: 'photo-1600210492486-724fe5c67fb0', interior: 'photo-1600607687939-ce8a6c25118c', villa: 'photo-1613490493576-7fde63acd811', courtyard: 'photo-1600607688969-a5bfcd646154', kitchen: 'photo-1600585154340-be6161a56a0c', bedroom: 'photo-1616486338812-3dadae4b4ace', detail: 'photo-1600210491892-03d54c0aaf87',
};
