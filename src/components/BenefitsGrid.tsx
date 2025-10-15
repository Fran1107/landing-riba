import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const benefits = [
    {
        icon: '💨',
        title: 'Mejor calidad de aire',
        description:
            'Purificación natural del ambiente mediante la absorción de CO2 y generación de O2',
    },
    {
        icon: '🌡️',
        title: 'Regulación de temperatura',
        description:
            'Reducción de temperatura ambiental y mejora del confort térmico',
    },
    {
        icon: '💧',
        title: 'Retención de agua',
        description:
            'Reutilización del agua de lluvia y optimización del consumo hídrico',
    },
    {
        icon: '🔇',
        title: 'Amortiguación de ruidos',
        description:
            'Reducción significativa de la contaminación sonora urbana',
    },
    {
        icon: '🌿',
        title: 'Absorción de gases',
        description:
            'Filtrado natural de gases nocivos y retención de polvos ambientales',
    },
    {
        icon: '✨',
        title: 'Genera bienestar',
        description:
            'Mejora comprobada del ánimo y productividad de las personas',
    },
]

export default function BenefitsGrid() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <div
            ref={ref}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
            {benefits.map((benefit, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className="group bg-gradient-to-br from-white to-primary-50/30 p-8 rounded-2xl border border-primary-100 hover:border-primary-300 hover:shadow-2xl transition-all duration-300"
                >
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="text-6xl mb-4 inline-block"
                    >
                        {benefit.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">
                        {benefit.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                        {benefit.description}
                    </p>
                </motion.div>
            ))}
        </div>
    )
}
