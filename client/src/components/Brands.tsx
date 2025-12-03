import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const brands = [
  {
    name: "Red Ventures",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/Red_Ventures_logo.svg",
    testId: "logo-red-ventures",
  },
  {
    name: "Bankrate",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/Bankrate-logo.svg",
    testId: "logo-bankrate",
  },
  {
    name: "Condé Nast",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/Cond%C3%A9_Nast_logo.svg.png",
    testId: "logo-conde-nast",
  },
  {
    name: "Google",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/ChatGPT+Image+Dec+2%2C+2025%2C+04_16_39+PM.png",
    testId: "logo-google",
  },
];

const ventures = [
  {
    name: "Johnson C. Smith University",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/jcsu+blue+logo.png",
    role: "Part Time Instructor",
    testId: "logo-jcsu",
  },
  {
    name: "Shore",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/shore-mainlogo-bold-e1695931144383.png",
    role: "Board Member",
    testId: "logo-shore",
  },
  {
    name: "Oakwood Outfitters",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/462488891_3931119293832745_1366968729084316880_n.jfif",
    role: "Founder",
    testId: "logo-oakwood",
  },
  {
    name: "GRE Insider",
    logo: "https://wesstroud.s3.us-east-2.amazonaws.com/gre-insider-logo.png",
    role: "Founder",
    testId: "logo-gre-insider",
  },
];

export default function Brands() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-primary mb-12 text-center font-heading"
          data-testid="text-brands-heading"
        >
          Brands I've Helped Grow
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center mb-12"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={itemVariants}
              className="w-36 h-20 flex items-center justify-center"
              data-testid={brand.testId}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-start justify-items-center"
        >
          {ventures.map((venture) => (
            <motion.div
              key={venture.name}
              variants={itemVariants}
              className="flex flex-col items-center text-center"
              data-testid={venture.testId}
            >
              <div className="w-36 h-20 flex items-center justify-center mb-2">
                <img
                  src={venture.logo}
                  alt={venture.name}
                  className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-sm text-gray-500">{venture.role}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
