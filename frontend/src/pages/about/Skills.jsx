
import {
  FaSearch,
  FaSitemap,
  FaPalette,
  FaTools,
  FaBookOpen,
} from "react-icons/fa";

export default function Skills() {

  const skillCategories = [
    {
      no: "01",
      title: "UX Research & Strategy",
      description:
        "Understanding users, identifying problems, and creating meaningful design strategies.",
      icon: FaSearch,
      skills: [
        "UX Research",
        "UX Strategy",
        "Competitor Analysis",
        "User Personas",
        "Customer Journey Mapping",
        "Problem Definition",
      ],
    },
    {
      no: "02",
      title: "UX Architecture & Design",
      description:
        "Structuring information and creating intuitive user experiences through thoughtful design.",
      icon: FaSitemap,
      skills: [
        "Information Architecture",
        "User Flow",
        "Wireframing",
        "Prototyping",
        "Usability Testing",
      ],
    },
    {
      no: "03",
      title: "UI & Visual Design",
      description:
        "Creating clean, visually engaging interfaces with a focus on usability and consistency.",
      icon: FaPalette,
      skills: [
        "UI Design",
        "Design Systems",
        "Typography",
        "Color Theory",
        "UI Components",
        "Responsive Design",
        "Visual Hierarchy",
      ],
    },
    {
      no: "04",
      title: "Tools & Workflow",
      description:
        "Using modern design tools to improve creativity and streamline workflows.",
      icon: FaTools,
      skills: [
        "Figma",
      ],
    },
  ];

  const exploring = [
    "AI-assisted design workflows",
    "Advanced Figma techniques",
    "Usability testing methods",
    "Design system development",
  ];

  return (
    <div className="animate-fadeIn">

      {/* Page Header */}
      <section className="mb-10">

        <span className="
          text-xs font-semibold tracking-[0.2em]
          text-blue-400 uppercase
        ">
          Skills & Expertise
        </span>

        <h1 className="
          text-3xl sm:text-4xl
          font-bold text-white
          mt-4 mb-4
        ">
          What I bring to the table.
        </h1>

        <p className="
          text-gray-400 leading-7
          text-sm sm:text-base
          max-w-2xl
        ">
          A collection of my design capabilities, creative skills,
          and tools I use to bring ideas to life.
        </p>

      </section>


      {/* Skills Categories */}
      <section>

        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          gap-5
        ">

          {skillCategories.map((category) => {

            const Icon = category.icon;

            return (
              <div
                key={category.no}
                className="
                  group p-6
                  rounded-xl
                  border border-white/10
                  bg-white/5
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-blue-500/5
                  hover:border-blue-500/30
                "
              >

                {/* Card Header */}
                <div className="
                  flex items-start
                  justify-between mb-5
                ">

                  <div className="
                    w-12 h-12
                    flex items-center justify-center
                    rounded-lg
                    bg-blue-500/10
                    text-blue-400
                    group-hover:bg-blue-500/20
                    transition-all duration-300
                  ">
                    <Icon size={22} />
                  </div>

                  <span className="
                    text-sm font-semibold
                    text-gray-500
                  ">
                    {category.no}
                  </span>

                </div>


                {/* Card Content */}
                <h2 className="
                  text-lg font-semibold
                  text-white mb-2
                ">
                  {category.title}
                </h2>

                <p className="
                  text-sm text-gray-400
                  leading-6 mb-6
                ">
                  {category.description}
                </p>


                {/* Skill Tags */}
                <div className="
                  flex flex-wrap gap-2
                ">

                  {category.skills.map((skill) => (

                    <span
                      key={skill}
                      className="
                        px-3 py-2
                        text-xs sm:text-sm
                        text-gray-300
                        rounded-lg
                        border border-white/10
                        bg-white/5
                        transition-all duration-200
                        hover:text-blue-400
                        hover:border-blue-400/40
                      "
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>
            );
          })}

        </div>

      </section>

      {/* Currently Exploring */}
      <section className="
        mt-14 p-6 sm:p-8
        rounded-xl
        border border-white/10
        bg-white/5
      ">

        <div className="
          flex items-start gap-4
          mb-7
        ">

          <div className="
            w-12 h-12 shrink-0
            flex items-center justify-center
            rounded-lg
            bg-blue-500/10
            text-blue-400
          ">
            <FaBookOpen size={22} />
          </div>

          <div>

            <h2 className="
              text-xl sm:text-2xl
              font-bold text-white mb-2
            ">
              Always Learning. Always Improving.
            </h2>

            <p className="
              text-sm text-gray-400
              leading-7 max-w-2xl
            ">
              I'm continuously developing my design skills,
              exploring new techniques, and improving my
              approach to creating user-centered experiences.
            </p>

          </div>

        </div>


        {/* Learning List */}
        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          gap-4
        ">

          {exploring.map((item, index) => (

            <div
              key={item}
              className="
                flex items-center gap-3
                text-sm text-gray-300
              "
            >

              <span className="
                w-7 h-7 shrink-0
                flex items-center justify-center
                rounded-md
                bg-blue-500/10
                text-blue-400
                text-xs font-semibold
              ">
                0{index + 1}
              </span>

              {item}

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}
