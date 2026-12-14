"use client";

import React, { useState } from "react";
import { Experience } from "./Experience";

export const ExperienceSection: React.FC = () => {
  const [showExperience, setShowExperience] = useState<boolean>(true);

  function onExperienceToggle() {
    setShowExperience(!showExperience);
  }

  return (
    <section className="flex flex-col gap-8 sm:gap-2 text-base" id="experience">
      <button
        className="flex relative z-10 w-full bg-base-tertiary rounded-md p-0.75 items-center text-sm leading-5 hover:cursor-pointer"
        onClick={onExperienceToggle}
      >
        <div
          className={`absolute -z-10 w-[calc(50%-3px)] h-[calc(100%-6px)] rounded-sm bg-base-secondary ${
            !showExperience && "right-0.75"
          }`}
        ></div>
        <p
          className={`w-[50%] relative top-px ${
            !showExperience && "text-text-secondary"
          }`}
        >
          Work
        </p>
        <p
          className={`w-[50%] relative top-px ${
            showExperience && "text-text-secondary"
          }`}
        >
          Education
        </p>
      </button>
      <div className="relative z-10 border border-base-tertiary rounded-md p-0 sm:p-4 pb-4 flex flex-col gap-10 sm:gap-6">
        {showExperience ? (
          <>
            <Experience
              institutionLogo={"/images/CatalyteLogo.jpg"}
              beginDate={"Aug 2026"}
              endDate={"Dec 2026"}
              companyName={"Catalyte"}
              roleTitle={"Back-End Python Engineer"}
              descriptions={[
                "Architected a RESTful API using FastAPI and SQLAlchemy to handle JWT-secured employee authentication and coffee-shop operations (recipe costing, ingredient and vendor tracking, promotions), using Pydantic schema validation to enforce input rules such as password complexity, promo code formats, and date ranges.",
                "Implemented complex database schemas in PostgreSQL, optimizing for data integrity with normalized relationships, unique and foreign-key constraints, and soft deletes that preserve historical records.",
                "Utilized AI-assisted development (Prompt Engineering) to accelerate prototyping and perform exhaustive debugging and code refactoring.",
                "Participated in Daily Standups and Sprint Planning within a Scrum team, consistently meeting or exceeding project requirements through proactive risk analysis.",
              ]}
              externalLinks={[]}
            />
            <Experience
              institutionLogo={"/images/AquariumReptileDenCompanyLogo.png"}
              beginDate={"Jun 2025"}
              endDate={"Aug 2025"}
              companyName={"Electric City Aquarium & Reptile Den"}
              roleTitle={"Front-End Software Engineer"}
              descriptions={[
                "Delivered a robust application by achieving more than 80% project code coverage by writing unit tests.",
                "Streamlined development by building a library of reusable components, isolating and documenting them within Storybook.",
                "Presented a finished project by collaborating with team members, - using agile methodologies and project management software.",
              ]}
              externalLinks={[
                {
                  link: "https://d2iglzmdn49e7r.cloudfront.net",
                  name: "Shark Interactive",
                },
              ]}
            />
            <Experience
              institutionLogo={"/images/ColdStoneCreameryLogo.png"}
              beginDate={"May 2021"}
              endDate={"Present"}
              companyName={"ColdStone Creamery"}
              roleTitle={"Assistant Manager"}
              descriptions={[
                "Ensure customer satisfaction by overseeing store operations and helping customers with their orders.",
                "Train crew members by demonstrating tasks and guiding hands-on practice, fostering a collaborative and productive work environment.",
                "Adapt to unplanned situations by working with store owners, taking charge, and solving problems.",
              ]}
              externalLinks={[]}
            />
          </>
        ) : (
          <>
            <Experience
              institutionLogo={"/images/TripleTenCompanyLogo.png"}
              beginDate={"2024"}
              endDate={"2025"}
              companyName={"TripleTen"}
              roleTitle={"Full-Stack Software Engineer"}
              descriptions={[
                "Developed basic HTML and CSS websites using best practices, like responsive and accessible design for increased user support.",
                "Built Full-Stack projects through google cloud allowing for more feature rich applications.",
              ]}
              externalLinks={[]}
            />
            <Experience
              institutionLogo={"/images/AcademyOfArtUniversityLogo.png"}
              beginDate={"2021"}
              endDate={"2024"}
              companyName={"Academy of Art University"}
              roleTitle={"Game Design"}
              descriptions={[
                "Designed and developed user experiences using Unity and Unreal, focusing on creating a good player experience.",
                "Created 3D models and images using editing software like Photoshop, Illustrator, Blender, and Maya.",
              ]}
              externalLinks={[]}
            />
          </>
        )}
        <div className="absolute -z-10 h-full w-px bg-base-tertiary left-10 top-0 hidden sm:inline"></div>
      </div>
    </section>
  );
};
