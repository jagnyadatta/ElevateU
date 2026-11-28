import React from "react";
import ProfileCard from "../ui/ProfileCard";

const PersonCardList = ({ persons = [] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center w-full">
      {persons.map((person, index) => (
        <ProfileCard
          key={person._id || index}
          name={person.name}
          image={person.profileImage}
          college={person.collegeName}
          id={person._id}
          branch={person.branch}
          examName={person.examName}
          rank={person.rank}
          rating={person.rating}
          about={person.about}
        />
      ))}
    </div>
  );
};

export default PersonCardList;
