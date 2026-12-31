
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Files, FileText, Highlighter,
  BookOpen, Bookmark, History, Settings, User,
  Sparkles, ChevronRight
} from "lucide-react";

const groups = [
  {
    title: "MAIN MENU",
    links: [
      ["Dashboard", "/", LayoutDashboard],
      ["My Documents", "/documents", Files],
      ["AI Notes", "/notes", FileText],
      ["Highlights", "/highlights", Highlighter],
      ["AI Chat", "/chat", Sparkles],
      ["Flashcards", "/flashcards", BookOpen],
      ["Bookmarks", "/bookmarks", Bookmark],
      ["Reading History", "/history", History],
    ]
  },
  {
    title: "PREFERENCES",
    links: [
      ["My Profile", "/profile", User],
      ["Settings", "/settings", Settings],
    ]
  }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><FileText size={23}/></div>
        <div>
          <strong>PDF Notes AI</strong>
          <small>SMART STUDY WORKSPACE</small>
        </div>
      </div>

      <div className="sidebar-navigation">
        {groups.map(group => (
          <div className="nav-group" key={group.title}>
            <p className="nav-heading">{group.title}</p>
            {group.links.map(([name, path, Icon]) => (
              <NavLink
                to={path}
                end={path === "/"}
                key={path}
                className={({isActive}) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19}/>
                <span>{name}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <Sparkles size={22}/>
          <strong>Your AI study partner</strong>
          <p>Turn documents into knowledge.</p>
          <NavLink to="/notes">
            Explore AI tools <ChevronRight size={15}/>
          </NavLink>
        </div>

        <NavLink to="/profile" className="sidebar-user">
          <div className="avatar">K</div>
          <div>
            <strong>Khushi</strong>
            <small>Student account</small>
          </div>
        </NavLink>
      </div>
    </aside>
  );
}
