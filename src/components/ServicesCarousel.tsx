import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
    {
        title: 'Jardines Verticales',
        description:
            'Diseño e instalación de jardines verticales hidropónicos con especies seleccionadas para cada proyecto. Sistema de riego automatizado con fertirrigación.',
        features: [
            'Tecnología hidropónica',
            'Riego automatizado',
            'Especies nativas',
            'Bajo mantenimiento',
        ],
        icon: '🌿',
        gradient: 'from-emerald-500 to-green-600',
    },
    {
        title: 'Terrazas Verdes',
        description:
            'Transformamos terrazas y techos en espacios verdes sustentables. Adaptamos el sistema según el uso y características de cada estructura.',
        features: [
            'Aislación térmica',
            'Gestión de agua',
            'Especies resistentes',
            'Sistemas modulares',
        ],
        icon: '🏢',
        gradient: 'from-primary-500 to-emerald-600',
    },
    {
        title: 'Green Buildings',
        description:
            'Proyectos integrales para edificios sustentables. Combinamos jardines verticales, terrazas verdes y soluciones personalizadas.',
        features: [
            'Diseño integral',
            'Certificación verde',
            'Eficiencia energética',
            'Impacto ambiental',
        ],
        icon: '🌱',
        gradient: 'from-green-500 to-teal-600',
    },
    {
        title: 'Mantenimiento',
        description:
            'Servicio de mantenimiento especializado con cuadrillas profesionales. Incluye podas, fumigación, reposición y control de sistemas.',
        features: [
            'Equipo especializado',
            'Trabajos en altura',
            'Control de riego',
            'Garantía de calidad',
        ],
        icon: '⚙️',
        gradient: 'from-primary-600 to-green-700',
    },
]

export default function ServicesCarousel() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <div ref={ref} className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
                <motion.article
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                    {/* Gradient Header */}
                    <div
                        className={`h-2 bg-gradient-to-r ${service.gradient}`}
                    ></div>

                    <div className="p-8">
                        {/* Icon */}
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 6 }}
                            className="w-20 h-20 bg-gradient-to-br from-primary-100 to-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow"
                        >
                            <span className="text-4xl">{service.icon}</span>
                        </motion.div>

                        {/* Content */}
                        <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                            {service.title}
                        </h3>
                        <p className="text-neutral-600 mb-6 leading-relaxed">
                            {service.description}
                        </p>

                        {/* Features */}
                        <ul className="space-y-3">
                            {service.features.map((feature, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={
                                        isInView ? { opacity: 1, x: 0 } : {}
                                    }
                                    transition={{
                                        delay: index * 0.15 + idx * 0.1,
                                    }}
                                    className="flex items-center gap-3 text-neutral-700"
                                >
                                    <svg
                                        className="w-5 h-5 text-primary-600 flex-shrink-0"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    <span className="font-medium">
                                        {feature}
                                    </span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </motion.article>
            ))}
        </div>
    )
}
