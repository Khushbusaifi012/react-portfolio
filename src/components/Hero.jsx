import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Software Developer';
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (isTyping && displayText.length < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 50);

      return () => clearTimeout(timer);
    } else if (displayText.length === fullText.length) {
      setIsTyping(false);
    }
  }, [displayText, isTyping, fullText]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 pb-4 md:pb-6"
    >

      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          hidden md:block
          absolute
          top-20
          right-10
          w-72
          h-72
          bg-teal-400/10
          rounded-full
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          hidden md:block
          absolute
          bottom-20
          left-10
          w-72
          h-72
          bg-teal-500/10
          rounded-full
          blur-3xl
        "
      />

      {/* =========================
          Main Container
      ========================== */}

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="
          relative
          z-10
          max-w-6xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          grid
          grid-cols-1
          md:grid-cols-2
          gap-6
          md:gap-8
          items-start
        "
      >


        <div
          className="
            flex
            flex-col
            justify-start
            p-4
            text-center
            md:text-left
            items-center
            md:items-start
            order-1
          "
        >

          {/* Open To Work */}

          <motion.div
            variants={item}
            className="mb-4"
          >
            <span
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-emerald-400/30
                bg-emerald-400/10
                px-3
                py-1
                text-xs
                font-semibold
                tracking-wide
                text-emerald-300
              "
            >
              <span
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-emerald-400
                  animate-pulse
                "
                aria-hidden="true"
              />

              Open to Work
            </span>
          </motion.div>


          <motion.div
            variants={item}
            className="mb-4 mt-0"
          >
            <h1
              className="
                text-2xl
                sm:text-4xl
                lg:text-6xl
                xl:text-7xl
                font-bold
                mb-4
                lg:mb-6
                leading-tight
                text-white
                whitespace-nowrap
              "
            >
              Hey, I'm Khushbu Saifi
            </h1>
          </motion.div>

          <motion.div
            variants={item}
            className="mb-6 lg:mb-8 w-full max-w-full"
          >
            <div
              className="
                flex
                items-center
                justify-center
                md:justify-start
                text-base
                sm:text-lg
                lg:text-xl
                font-semibold
                text-teal-400
                whitespace-nowrap
                overflow-x-auto
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              <span className="shrink-0">
                {displayText}
              </span>

              {isTyping && (
                <motion.span
                  animate={{
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                  }}
                  className="
                    ml-1.5
                    shrink-0
                    inline-block
                    text-current
                    translate-y-px
                  "
                >
                  |
                </motion.span>
              )}
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="
              text-sm
              sm:text-base
              lg:text-lg
              text-gray-300
              mb-6
              lg:mb-10
              leading-relaxed
              text-center
              md:text-left
              max-w-prose
              space-y-4
            "
          >
            <p>
              I'm Khushbu Saifi, a Software Developer with
              experience in building responsive, user-friendly,
              and scalable web applications. I work across both
              frontend and backend development using React.js,
              Next.js, Node.js, Express.js, Django, Python,
              JavaScript, and TypeScript, PHP, Laravel, MySQL.
            </p>

            <p>
              I have experience working with REST APIs,
              databases, admin panels, and dynamic website
              development. I enjoy turning ideas and designs
              into functional web applications and continuously
              learning new technologies. I'm also actively
              involved in the tech community and participate
              in tech meetups, talks, and workshops.
            </p>
          </motion.div>

          {/* =========================
              CTA BUTTONS
          ========================== */}

          <motion.div
            variants={item}
            className="
              flex
              flex-wrap
              justify-center
              md:justify-start
              gap-4
              mt-4
              w-full
            "
          >

            {/* View Projects */}

            <Link
              to="projects"
              smooth
              duration={500}
              offset={-70}
              className="cursor-pointer"
            >
              <motion.span
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  inline-flex
                  px-6
                  sm:px-8
                  py-3
                  rounded-xl
                  font-bold
                  border-2
                  border-teal-400
                  text-teal-400
                  hover:bg-teal-400/10
                  transition-colors
                "
              >
                View Projects
              </motion.span>
            </Link>

            {/* Download Resume */}

            <motion.a
              href="https://drive.google.com/file/d/1-qqW6wUqideYjXtd5Hw93Wb7xx37mQbx/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                px-6
                sm:px-8
                py-3
                bg-teal-400
                text-[#0b0e14]
                font-bold
                rounded-xl
                inline-flex
                items-center
                gap-2
                shadow-lg
                shadow-teal-900/40
                hover:shadow-glow-teal
                transition-shadow
              "
            >
              <FaDownload />
              Download Resume
            </motion.a>
          </motion.div>


          <motion.div
            variants={item}
            className="
              mt-8
              grid
              w-full
              max-w-md
              grid-cols-3
              gap-3
            "
          >
            {[
              ['2+', 'Years'],
              ['4', 'Companies'],
              ['4', 'Projects'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="
                  rounded-xl
                  border
                  border-teal-500/20
                  bg-white/[0.03]
                  px-2
                  py-3
                  text-center
                "
              >
                <p
                  className="
                    text-xl
                    font-bold
                    text-white
                    sm:text-2xl
                  "
                >
                  {value}
                </p>

                <p
                  className="
                    mt-1
                    text-[11px]
                    font-medium
                    uppercase
                    tracking-wider
                    text-gray-400
                  "
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>


        <motion.div
          variants={item}
          className="
            flex
            items-start
            justify-center
            order-2
            mt-6
            md:mt-0
            md:pt-[4.5rem]
            lg:pt-[6.75rem]
            xl:pt-[7.75rem]
          "
        >

          <div
            className="
              w-full
              flex
              items-start
              justify-center
              p-4
            "
          >

            {/* =========================
                IMAGE WRAPPER
            ========================== */}

            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              className="
                relative
                w-full
                max-w-[300px]
                sm:max-w-[330px]
                md:max-w-[360px]
                lg:max-w-[390px]
              "
            >

              {/* Glow Behind Image */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-teal-400/50
                  via-teal-500/30
                  to-teal-600/20
                  rounded-2xl
                  blur-2xl
                  opacity-70
                "
              />

              <motion.img
                src="/images/khushbu4.webp"
                alt="Khushbu Saifi"
                className="
                  relative
                  block
                  w-full
                  h-auto
                  object-contain
                  rounded-2xl
                  border-2
                  border-teal-400/60
                  shadow-glow-teal
                  neon-border-teal
                "
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

            </motion.div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;