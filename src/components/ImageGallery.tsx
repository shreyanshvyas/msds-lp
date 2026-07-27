import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from './Animations';

// Placeholder gallery — TODO: replace every entry with brochure photography
// (campus life, labs, student cohorts) and update alt text accordingly.
const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=1200&auto=format&fit=crop',
    alt: 'TODO-REPLACE-students-studying-laptops.jpg — placeholder photo of students studying with laptops',
    span: 'sm:col-span-2 sm:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=900&auto=format&fit=crop',
    alt: 'TODO-REPLACE-team-collaboration.jpg — placeholder photo of a student team collaborating',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=900&auto=format&fit=crop',
    alt: 'TODO-REPLACE-graduation-moment.jpg — placeholder photo of a graduation moment',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=900&auto=format&fit=crop',
    alt: 'TODO-REPLACE-classroom-lecture.jpg — placeholder photo of a classroom lecture',
    span: '',
  },
];

export default function ImageGallery() {
  return (
    <section className="section-padding bg-white">
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-edept-orange">
            Student life
          </p>
          <h2 className="mt-3 text-3xl text-edept-dark sm:text-4xl">
            From your first class in India to your first offer letter
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:grid-rows-2"
        >
          {galleryImages.map((img) => (
            <motion.div
              key={img.src}
              variants={fadeUp}
              className={`relative aspect-square overflow-hidden rounded-2xl shadow-card ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
