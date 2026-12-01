// Copyright (C) 2025 Alvalen Bilyunazra (Modified by Atul Raj)
// This file is part of Alvalens-porto-2-nextJs.
// Licensed under the GNU GPL v3.0. See LICENSE for details.

"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FullPageWrapper, Section, useFullPage } from "@alvalens/react-fullpage-snap";

// components
import Button from "@/components/Button";
import Me from "@/public/image/atul.jpg";
import MeAbout from "@/public/image/me2.jpg";
import Setup from "@/public/image/setup.jpg";
import ProjectAll from "@/public/image/projects.png";
import Hr from "@/components/Hr";
// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

function ScrollIndicator() {
	const { activeIndex } = useFullPage();
	const [dismissed, setDismissed] = useState(false);

	useEffect(() => {
		if (activeIndex !== 0) setDismissed(true);
	}, [activeIndex]);

	return (
		<AnimatePresence>
			{activeIndex === 0 && !dismissed && (
				<motion.div
					className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1, transition: { duration: 0.6, delay: 1.2 } }}
					exit={{ opacity: 0, transition: { duration: 0.4 } }}>
					<span className="text-[10px] uppercase tracking-[4px] text-gray-500 font-medium">
						Scroll
					</span>
					<motion.div
						className="w-[1.5px] h-14 bg-gray-500 origin-top"
						animate={{
							scaleY: [0, 1, 1],
							opacity: [0, 1, 0],
						}}
						transition={{
							duration: 2,
							repeat: Infinity,
							ease: "easeInOut",
							times: [0, 0.5, 1],
						}}
					/>
				</motion.div>
			)}
		</AnimatePresence>
	);
}

const MyPage = () => {
	return (
		<FullPageWrapper>
			{/* HERO SECTION */}
			<Section>
				<div className="mx-auto w-[82%] max-w-screen-2xl grid grid-cols-1 md:grid-cols-3 gap-6 p-6 md:p-10 items-center">
					<motion.div
						className="col-span-2 flex flex-col justify-center items-center md:items-start text-center md:text-start"
						initial={{ x: -100, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						transition={{
							type: "spring",
						}}>
						<div className="block md:hidden col-span-1 mx-auto my-6">
							<div className="rounded-full h-44 w-44 overflow-hidden shadow-lg border-2 border-gray-200">
								<Image
									src={Me}
									width={400}
									height={400}
									className="rounded-full w-full h-full object-cover object-top"
									alt="Atul Raj"
									placeholder="blur"
								/>
							</div>
						</div>
						<motion.h3
							className="uppercase text-sm md:text-base mb-2 font-medium tracking-[.4rem] text-gray-500"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Atul Raj
						</motion.h3>
						<motion.h1
							className="text-black text-3xl md:text-5xl lg:text-6xl font-extrabold my-2 leading-tight tracking-tight"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							CSE (AI &amp; ML) Student &amp; Web Developer
						</motion.h1>
						<motion.p
							className="title text-sm md:text-base lg:text-lg mt-3 tracking-wide text-gray-600 leading-relaxed max-w-2xl"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.4,
								type: "spring",
							}}>
							1st-year B.Tech undergrad at Asansol Engineering College and Co-Founder of NexusForge. Focused on core programming (C, C++, Java), responsive web development, and 3D campus navigation tools.
						</motion.p>
						<motion.div
							className="buttons flex flex-row justify-center items-center space-x-4 mt-6 md:mt-8"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.5,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link
									href={"/docs/cv.pdf"}
									target="_blank"
									rel="noopener noreferrer"
									download>
									Download CV
								</Link>
							</Button>
							<Button variation="secondary">
								<a href="#contact">Contact Me</a>
							</Button>
						</motion.div>
					</motion.div>
					<motion.div
						className="hidden md:flex col-span-1 mx-auto justify-center items-center"
						initial={{ x: 100, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						transition={{
							delay: 0.7,
							type: "spring",
						}}>
						<div className="rounded-full w-[260px] h-[260px] overflow-hidden shadow-xl border-4 border-gray-100 flex-shrink-0">
							<Image
								src={Me}
								width={400}
								height={400}
								placeholder="blur"
								alt="Atul Raj"
								className="rounded-full w-full h-full object-cover object-top"
							/>
						</div>
					</motion.div>
				</div>
			</Section>
			{/* ABOUT SECTION */}
			<Section>
				<div className="relative md:h-screen w-screen gap-4 flex justify-center items-center flex-col overflow-hidden">
					{/* Photo Container - Clean, Rounded, Always Colourful, No Overflow */}
					<div className="z-0 mb-40 md:mb-0 md:absolute md:top-1/2 md:right-[12%] md:-translate-y-1/2">
						<motion.div
							className="relative bg-slate-200 rounded-2xl h-[340px] md:h-[48vh] max-h-[440px] w-[75vw] md:w-[25vw] max-w-[360px] overflow-hidden shadow-2xl border border-gray-100"
							initial={{
								x: 300,
								opacity: 0,
								z: -100,
							}}
							whileInView={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={MeAbout}
								fill
								sizes="(max-width: 768px) 75vw, 25vw"
								className="object-cover"
								style={{ objectPosition: "center 15%" }}
								alt="Atul Raj"
								priority
							/>
						</motion.div>
					</div>

					{/* Text Container */}
					<div className="z-10 w-full absolute md:w-auto md:left-[10%] top-[58%] md:top-1/3 col-span-2 flex flex-col justify-center items-start text-start px-10 py-5">
						<motion.h1
							className="bg-white lg:bg-transparent bg-opacity-50 px-3 md:px-0 text-black text-4xl md:text-7xl font-bold"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							About Me
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-base md:text-lg mt-3 tracking-wide text-gray-600 leading-relaxed max-w-lg mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							A look into my academic journey, core programming projects, and agency work at NexusForge.
						</motion.p>
						<motion.div
							initial={{ y: 40, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link href="/about">Learn More</Link>
							</Button>
						</motion.div>
					</div>
				</div>
			</Section>
			{/* PROJECTS SECTION */}
			<Section>
				<div className="relative md:h-screen w-screen gap-4 p-10 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0 md:absolute md:top-1/2 md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative bg-slate-300 rounded-sm h-[380px] md:h-[55vh] w-[80vw] md:w-[30vw]"
							initial={{
								x: 300,
								opacity: 0,
								z: -100,
							}}
							whileInView={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={ProjectAll}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Atul Raj Projects"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto md:left-[10%] top-[60%] md:top-1/3 col-span-2 flex flex-col justify-center items-start text-start px-10 py-5">
						<motion.h1
							className="bg-white lg:bg-transparent bg-opacity-50 px-3 md:px-0 text-black text-4xl md:text-7xl font-bold"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							My Projects
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-base md:text-lg mt-3 tracking-wide text-gray-600 leading-relaxed max-w-lg mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Selected web applications, 3D campus routing tools, and practical code projects I have designed and built.
						</motion.p>
						<motion.div
							initial={{ y: 40, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link href="/projects">Explore Projects</Link>
							</Button>
						</motion.div>
					</div>
				</div>
			</Section>

			{/* CONTACT SECTION */}
			<Section>
				<div id="contact" className="relative md:h-screen w-screen gap-4 p-10 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0 md:absolute md:top-1/2 md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative bg-slate-300 rounded-sm h-[380px] md:h-[55vh] w-[80vw] md:w-[30vw]"
							initial={{
								x: 300,
								opacity: 0,
								z: -100,
							}}
							whileInView={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={Setup}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Atul Raj Workspace"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto md:left-[10%] top-[60%] md:top-1/3 col-span-2 flex flex-col justify-center items-start text-start px-10 overflow-hidden">
						<motion.h1
							className="bg-white lg:bg-transparent bg-opacity-50 px-3 md:px-0 text-black text-4xl md:text-7xl font-bold mb-3"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							Get In Touch
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-base md:text-lg mt-3 tracking-wide text-gray-600 leading-relaxed md:mb-4"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Feel free to reach out for project collaborations or technical discussions.
						</motion.p>
						<motion.p
							className="title text-base md:text-lg tracking-wide text-gray-800 font-medium mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<a href="mailto:mr.atulraj07@gmail.com?subject=Hello%20Atul&body=Hi%20Atul," className="hover:underline">
								mr.atulraj07@gmail.com
							</a>
						</motion.p>
						{/* Social Icons */}
						<div className="flex justify-center items-center space-x-4">
							<motion.a
								href="mailto:mr.atulraj07@gmail.com?subject=Hello%20Atul&body=Hi%20Atul,"
								aria-label="Send email"
								className="flex justify-center items-center bg-gray-700 w-12 h-12 md:w-14 md:h-14 rounded-full text-gray-100 hover:bg-gray-500 transition-all ease-in-out duration-300"
								initial={{ y: 40, opacity: 0 }}
								whileInView={{ y: 0, opacity: 1 }}
								transition={{
									y: { delay: 0.1 },
									opacity: { delay: 0.2 },
								}}>
								<FontAwesomeIcon
									icon={faEnvelope}
									className="text-2xl md:text-3xl"
								/>
							</motion.a>

							<motion.a
								href="https://github.com/rajatul07-aiml"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="GitHub profile"
								className="flex justify-center items-center bg-gray-700 w-12 h-12 md:w-14 md:h-14 rounded-full text-gray-100 hover:bg-gray-500 transition-all ease-in-out duration-300"
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{
									y: { delay: 0.2 },
									opacity: { delay: 0.3 },
								}}>
								<FontAwesomeIcon
									icon={faGithub}
									className="text-2xl md:text-3xl"
								/>
							</motion.a>

							<motion.a
								href="https://www.linkedin.com/in/atul-raj-515103430"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="LinkedIn profile"
								className="flex justify-center items-center bg-gray-700 w-12 h-12 md:w-14 md:h-14 rounded-full text-gray-100 hover:bg-gray-500 transition-all ease-in-out duration-300"
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{
									y: { delay: 0.3 },
									opacity: { delay: 0.4 },
								}}>
								<FontAwesomeIcon
									icon={faLinkedin}
									className="text-2xl md:text-3xl"
								/>
							</motion.a>

							<motion.a
								href="https://www.instagram.com/rajatul07/"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Instagram profile"
								className="flex justify-center items-center bg-gray-700 w-12 h-12 md:w-14 md:h-14 rounded-full text-gray-100 hover:bg-gray-500 transition-all ease-in-out duration-300"
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{
									y: { delay: 0.4 },
									opacity: { delay: 0.5 },
								}}>
								<FontAwesomeIcon
									icon={faInstagram}
									className="text-2xl md:text-3xl"
								/>
							</motion.a>
						</div>
					</div>
				</div>
			</Section>
			<ScrollIndicator />
		</FullPageWrapper>
	);
};

export default MyPage;