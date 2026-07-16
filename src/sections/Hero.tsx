import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Hero() {
	const heroImage =
		'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=900';

	const scrollToProjects = () => {
		document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<section id="home" className="relative min-h-screen flex items-center section-padding pt-32">
			<div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
				<div>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="text-accent-primary font-mono uppercase tracking-widest text-sm mb-4"
					>
						Frontend Developer
					</motion.p>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.55, delay: 0.05 }}
						className="text-text-secondary text-base md:text-lg mb-3"
					>
						Hello, I&apos;m <span className="text-gradient font-semibold">{profile.name}</span>
					</motion.p>

					<motion.h1
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.1 }}
						className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary leading-tight"
					>
						Building Bold
						<br />
						Digital Experiences
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="mt-6 max-w-2xl text-text-secondary text-lg leading-relaxed"
					>
						I design and ship high-performance web products with clean architecture,
						fluid interactions, and modern UI systems.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.3 }}
						className="mt-8 flex flex-wrap items-center gap-4"
					>
						<motion.a
							href="/resume.pdf"
							download
							whileHover={{ y: -3, scale: 1.03 }}
							whileTap={{ scale: 0.97 }}
							transition={{ type: 'spring', stiffness: 360, damping: 20 }}
							className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold text-sm neon-glow hover:neon-glow-strong transition-shadow"
							data-cursor-hover
						>
							<Download size={18} />
							Download Resume
						</motion.a>

						<motion.button
							onClick={scrollToProjects}
							whileHover={{ y: -3, scale: 1.03 }}
							whileTap={{ scale: 0.97 }}
							transition={{ type: 'spring', stiffness: 360, damping: 20 }}
							className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass border border-border-subtle hover:border-orange-500/40 text-text-primary font-semibold text-sm transition-colors group"
							data-cursor-hover
						>
							See Works
							<ArrowRight
								size={18}
								className="group-hover:translate-x-1 transition-transform text-orange-400"
							/>
						</motion.button>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.7, delay: 0.25 }}
					className="relative flex items-center justify-center"
				>
					<div className="hero-orbit hero-orbit-lg" />
					<div className="hero-orbit hero-orbit-md" />
					<div className="hero-orbit hero-orbit-sm" />

					<div className="hero-orbit-dot hero-orbit-dot-a" />
					<div className="hero-orbit-dot hero-orbit-dot-b" />
					<div className="hero-orbit-dot hero-orbit-dot-c" />

					<div className="hero-image-wrap neon-glow-strong">
						<img src={heroImage} alt="Profile" className="hero-image" />
					</div>
				</motion.div>
			</div>
		</section>
	);
}