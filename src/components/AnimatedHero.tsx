import { motion } from 'framer-motion'

export default function AnimatedHero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    }

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
        },
    }

    const floatingCards = [
        { icon: '🌿', text: 'Hidropónico', delay: 0 },
        { icon: '💧', text: 'Sustentable', delay: 1 },
        { icon: '🏢', text: 'Green Buildings', delay: 2 },
    ]

    return (
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-8"
            >
                <motion.h1
                    variants={itemVariants}
                    className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                >
                    <span className="block text-neutral-900">
                        Transformamos espacios
                    </span>
                    <span className="block bg-gradient-to-r from-primary-600 via-primary-500 to-emerald-600 bg-clip-text text-transparent">
                        en ecosistemas vivos
                    </span>
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    className="text-xl text-neutral-600 max-w-xl leading-relaxed"
                >
                    Diseñamos, construimos y mantenemos jardines verticales,
                    terrazas verdes y green buildings con tecnología hidropónica
                    de última generación.
                </motion.p>

                <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap gap-4"
                >
                    <a
                        href="#contacto"
                        className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        Comenzar proyecto
                    </a>
                    <a
                        href="#servicios"
                        className="px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl border-2 border-primary-200 hover:border-primary-400 hover:shadow-lg transition-all duration-300"
                    >
                        Ver servicios
                    </a>
                </motion.div>
            </motion.div>

            {/* Visual */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative h-[500px] hidden lg:block"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100/50 to-emerald-100/50 rounded-3xl flex items-center justify-center">
                    <span className="text-[200px] opacity-10">🌱</span>
                </div>

                {floatingCards.map((card, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            delay: 0.5 + card.delay * 0.2,
                            duration: 0.6,
                        }}
                        className={`absolute bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 ${
                            index === 0
                                ? 'top-16 left-12'
                                : index === 1
                                ? 'top-1/2 right-8'
                                : 'bottom-16 left-16'
                        }`}
                        style={{
                            animation: `float ${
                                3 + index
                            }s ease-in-out infinite`,
                            animationDelay: `${index * 0.5}s`,
                        }}
                    >
                        <span className="text-4xl">{card.icon}</span>
                        <span className="font-semibold text-primary-700">
                            {card.text}
                        </span>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    )
}
