
import {
  FaLightbulb,
  FaSearch,
  FaPencilRuler,
  FaDraftingCompass,
  FaVial,
} from "react-icons/fa";

import {
  FaUsers,
  FaRegLightbulb,
  FaLayerGroup,
  FaBullseye,
} from "react-icons/fa";

export default function AboutMe() {
  const details = [
    {
      label: "Name",
      value: "Sajith Perera",
    },
    {
      label: "Email",
      value: "sajithperera215@gmail.com",
    },
    {
      label: "Freelancer",
      value: "Available",
    },
    {
      label: "Language",
      value: "English, Sinhala",
    },
  ];

  const process = [
    {
      icon: FaSearch,
      no: "01",
      title: "Empathize",
      description:
        "I understand users, their needs, challenges, and project requirements through research and observation.",
    },
    {
      icon: FaLightbulb,
      no: "02",
      title: "Define",
      description:
        "I identify the main problems, organize insights, and establish clear design goals.",
    },
    {
      icon: FaPencilRuler,
      no: "03",
      title: "Ideate",
      description:
        "I explore ideas, create user flows, and develop wireframes to find effective solutions.",
    },
    {
      icon: FaDraftingCompass,
      no: "04",
      title: "Design",
      description:
        "I transform ideas into clean, intuitive interfaces and interactive prototypes using Figma.",
    },
    {
      icon: FaVial,
      no: "05",
      title: "Test",
      description:
        "I evaluate usability, gather feedback, and improve designs to create better user experiences.",
    },
  ];

  return (
    <div className="animate-fadeIn">

      {/* About Me */}
      <section>
        <span className="
          text-xs font-semibold tracking-[0.2em]
          text-blue-400 uppercase
        ">
          About me
        </span>
        <h2 className="text-2xl font-bold mt-4 mb-4">
          A Little About Me
        </h2>

        <p className="text-white leading-7 text-md max-w-3xl mb-3">
          Hello! I'm a UI/UX Designer with a Bachelor's Degree in
          Information Technology, passionate about creating meaningful
          and user-friendly digital experiences.
        </p>

        <p className="text-white leading-7 text-md max-w-3xl">
          I enjoy understanding people's needs, identifying problems,
          and transforming ideas into simple, intuitive design solutions.
        </p>
      </section>

      {/* Personal Details */}
      <section
        className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6"
      >
        {details.map((item, index) => (
          <div
            key={item.label}
            className="
              group flex items-center gap-3 px-4 py-6
              rounded-xl border border-white/10 bg-white/5
              transition-all duration-300
              hover:-translate-y-1 hover:bg-blue-500/10
            "
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <p className="w-24 shrink-0 text-gray-400 text-sm">
              {item.label}
            </p>

            <p className="text-sm sm:text-base font-medium text-white break-all">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* How I Work */}
      <section className="mt-12">

        <h2 className="text-2xl font-bold mb-3">
          How I Work
        </h2>

        <p className="text-gray-400 text-sm leading-7 max-w-3xl mb-6">
          My design approach follows a structured process, helping me
          understand problems, explore ideas, and create meaningful
          user experiences.
        </p>

        {/* Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {process.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.no}
                className="
                  group flex gap-4 px-5 py-6
                  rounded-xl border border-white/10
                  bg-white/5 transition-all duration-300
                  hover:-translate-y-1 hover:bg-blue-500/10
                  hover:border-blue-500/30
                "
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >

                {/* Icon */}
                <div className="
                  flex items-center justify-center
                  w-12 h-12 shrink-0 rounded-lg
                  bg-blue-500/10 text-blue-400
                  group-hover:bg-blue-500/20
                  transition-all duration-300
                ">
                  <Icon size={22} />
                </div>

                {/* Content */}
                <div className="flex-1">

                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs text-blue-400 font-semibold">
                      {item.no}
                    </span>

                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-400 leading-6">
                    {item.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* My Design Philosophy */}
      <section className="mt-12">

        <h2 className="text-2xl font-bold mb-3">
          My Design Philosophy
        </h2>

        <p className="text-gray-400 text-sm leading-7 max-w-3xl mb-6">
          I believe good design goes beyond appearance. It should
          solve real problems, create meaningful experiences, and
          make digital products easier to use.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {[
            {
              no: "01",
              title: "User First",
              description:
                "I prioritize user needs, expectations, and experiences in every design decision.",
              icon: FaUsers,
            },
            {
              no: "02",
              title: "Simplicity",
              description:
                "I focus on clear layouts and intuitive interactions, making complex things easier to use.",
              icon: FaRegLightbulb,
            },
            {
              no: "03",
              title: "Consistency",
              description:
                "I maintain consistent colors, typography, spacing, and components for a familiar experience.",
              icon: FaLayerGroup,
            },
            {
              no: "04",
              title: "Purposeful Design",
              description:
                "Every design element should have a clear purpose and contribute to the overall user experience.",
              icon: FaBullseye,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.no}
                className="
                  group flex gap-4 px-5 py-6
                  rounded-xl border border-white/10
                  bg-white/5 transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-blue-500/10
                  hover:border-blue-500/30
                "
              >

                <div className="
                  flex items-center justify-center
                  w-12 h-12 shrink-0 rounded-lg
                  bg-blue-500/10 text-blue-400
                ">
                  <Icon size={22} />
                </div>

                <div className="flex-1">

                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs text-blue-400 font-semibold">
                      {item.no}
                    </span>

                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-400 leading-6">
                    {item.description}
                  </p>

                </div>
              </div>
            );
          })}

        </div>
      </section>


    </div>
  );
}
