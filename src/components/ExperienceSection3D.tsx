const ACHIEVEMENTS = [
  ['Hackathon Finalist', "INDICAN'26 | March 2026", 'Anna University, Chennai', "Achieved finalist recognition in INDICAN'26, showcasing technical problem-solving and innovation."],
  ['National Level Hackathon', 'Participant | October 2024', 'Shridevi Institute of Engineering and Technology, Tumakuru', 'Participated in a national-level hackathon, gaining exposure to collaborative problem-solving and technical innovation.'],
  ['AIM-25 Hackathon', 'Participant | December 2025', 'Organized by INFYND, Pollachi', 'Took part in a technical hackathon focused on innovation and practical problem-solving.'],
];

export function ExperienceSection3D() {
  return (
    <section id="experience" className="edu">
      <h2>Education &amp; Achievements</h2>
      <h3>Education</h3>
      <article>
        <small>2023 – 2027</small>
        <h4>B.Tech Artificial Intelligence &amp; Data Science</h4>
        <b>Shree Venkateshwara Hi-Tech Engineering College, Erode</b>
        <p>Currently pursuing B.Tech with a CGPA of 8.92/10. Relevant coursework includes Data Structures &amp; Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.</p>
      </article>
      <h3>Achievements</h3>
      <div className="wins">
        {ACHIEVEMENTS.map(([title, when, where, what]) => (
          <article key={title}>
            <small>{when}</small>
            <h4>{title}</h4>
            <b>{where}</b>
            <p>{what}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
