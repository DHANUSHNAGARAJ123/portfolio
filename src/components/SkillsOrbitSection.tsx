import { useEffect, useRef } from 'react';
import py from 'devicon/icons/python/python-original.svg';
import java from 'devicon/icons/java/java-original.svg';
import react from 'devicon/icons/react/react-original.svg';
import html from 'devicon/icons/html5/html5-original.svg';
import css from 'devicon/icons/css3/css3-original.svg';
import flask from 'devicon/icons/flask/flask-original.svg';
import fastapi from 'devicon/icons/fastapi/fastapi-original.svg';
import node from 'devicon/icons/nodejs/nodejs-original.svg';
import mysql from 'devicon/icons/mysql/mysql-original.svg';
import mongo from 'devicon/icons/mongodb/mongodb-original.svg';
import git from 'devicon/icons/git/git-original.svg';
import github from 'devicon/icons/github/github-original.svg';
import docker from 'devicon/icons/docker/docker-original.svg';
import vscode from 'devicon/icons/vscode/vscode-original.svg';

// Add or remove logos here. An empty source shows the name as text.
const GROUPS: [string, [string, string][]][] = [
  ['Programming Languages', [['Python', py], ['Java', java]]],
  ['Frontend Development', [['React.js', react], ['HTML5', html], ['CSS3', css]]],
  ['Backend Development', [['Flask', flask], ['FastAPI', fastapi], ['Node.js', node], ['REST APIs', '']]],
  ['Databases', [['MySQL', mysql], ['MongoDB', mongo]]],
  ['Tools & DevOps', [['Git', git], ['GitHub', github], ['Docker', docker], ['VS Code', vscode]]],
];
const ALL = GROUPS.flatMap((g) => g[1]).filter((s) => s[1]);

export function SkillsOrbitSection() {
  const items = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const step = (now: number) => {
      items.current.forEach((el, i) => {
        if (!el) return;
        const y = 1 - (2 * (i + 0.5)) / ALL.length;
        const r = Math.sqrt(1 - y * y);
        const a = i * 2.4 + now / 2600;
        const z = Math.sin(a) * r;
        el.style.transform = `translate(${Math.cos(a) * r * 150}px, ${y * 105}px) scale(${0.8 + z * 0.3})`;
        el.style.opacity = String(0.65 + z * 0.35);
        el.style.zIndex = String(Math.round(z * 100) + 100);
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="skills" className="skills">
      <h2>Technical skills</h2>
      <div className="orbit" aria-hidden="true">
        {ALL.map(([name, src], i) => (
          <img key={name} data-n={name} src={src} alt="" ref={(el) => { items.current[i] = el; }} />
        ))}
      </div>
      {GROUPS.map(([title, list]) => (
        <div key={title} className="group-row">
          <h3>{title}</h3>
          <ul>{list.map(([name, src]) => (<li key={name}>{src ? <img src={src} alt={name} title={name} /> : <b>REST API</b>}</li>))}</ul>
        </div>
      ))}
    </section>
  );
}
