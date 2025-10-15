import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const faqs = [
    {
        question: '¿Cuánto sale el m² de jardín vertical?',
        answer: 'Cada proyecto es único, para poder cotizar un jardín vertical necesitamos conocer mínimamente MEDIDAS ANCHO X ALTO + UBICACIÓN Y ESTADO DE PARED + PRESENCIA O NO DE DESAGÜES.',
    },
    {
        question: '¿Se puede regar un jardín vertical con agua de red?',
        answer: 'Si una planta es alimentada sólamente con agua de red, no va a obtener los 3 nutrientes esenciales que necesita para poder desarrollarse. Gracias a la tecnología que usamos, nuestros sistemas de riego automatizados optimizan el consumo de agua, utilizando fertirrigación de nutrientes en cada riego y permitiendo que todo el sistema se mantenga húmedo y bien controlado.',
    },
    {
        question: '¿Qué incluye un mantenimiento de jardín vertical?',
        answer: 'Nuestras cuadrillas de mantenimiento están conformadas por mínimamente 3 personas, con vehículo propio y una gran cantidad de herramientas y equipos. Las tareas de mantenimiento más básicas incluyen podas y retiro de malezas, fumigación preventiva y correctiva, reposición de especies y verificación del correcto funcionamiento del sistema de riego e instalación dedicada. Tenemos amplia experiencia en trabajos en altura con silletas desde riel o punto fijo, trabajos en altura con andamios.',
    },
    {
        question: '¿Se puede tener una terraza verde en cualquier techo?',
        answer: 'Sí, existen distintos tipos de usos para una terraza o techo verde y podemos adaptar el sistema a utilizar para brindar un producto que cumpla todas las expectativas.',
    },
    {
        question: '¿Qué beneficios aporta un jardín vertical hidropónico?',
        answer: 'Nuestros jardines verticales hidropónicos mejoran ampliamente la calidad del lugar donde son instalados, purifican el aire, brindan una hermosa calidez en el ambiente, y está comprobado que mejoran el ánimo de las personas.',
    },
]

export default function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-neutral-200 rounded-xl overflow-hidden hover:border-primary-300 transition-colors"
                >
                    <button
                        onClick={() =>
                            setOpenIndex(openIndex === index ? null : index)
                        }
                        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-primary-50/50 transition-colors"
                    >
                        <span className="text-lg font-semibold text-neutral-900 pr-8">
                            {faq.question}
                        </span>
                        <motion.svg
                            animate={{ rotate: openIndex === index ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-6 h-6 text-primary-600 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                        </motion.svg>
                    </button>

                    <AnimatePresence>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="px-6 pb-5 text-neutral-600 leading-relaxed">
                                    {faq.answer}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}
        </div>
    )
}
