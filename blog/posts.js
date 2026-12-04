/*
  ALLE BLOGPOSTS – hier an einer Stelle.

  Neuer Post?
  1. Seite anlegen: blog/vorlage.html kopieren, z. B. als blog/eintrag-3.html
  2. Hier GANZ OBEN einen neuen Block einfügen (neuester Post zuerst).

  Startseite (groß + klein) und Blog-Übersicht aktualisieren sich dann von selbst.

  Felder:
    file     – Dateiname der Seite im Ordner blog/
    date     – Datum, wie es angezeigt wird
    cat      – Devlog, Behind the Scenes, Game Jam oder Thoughts
    title    – Titel; <em>Wort</em> macht ein Wort golden und kursiv
    excerpt  – kurzer Vorschautext
*/
var BLOG_POSTS = [
  {
    file: "eintrag-2.html",
    date: "December 4, 2026",
    cat: "Thoughts",
    title: "The post I <em>didn't</em> want to write",
    excerpt: "get cozy. things are about to get a little dark."
  },
  {
    file: "eintrag-4.html",
    date: "October 21, 2026",
    cat: "Devlog",
    title: "I lost the <em>cozy</em>. Here's how I found it again.",
    excerpt: "About a perfectionism spiral and the moment I realized I was building the wrong game."
  },
  {
    file: "eintrag-3.html",
    date: "September 14, 2026",
    cat: "Behind the Scenes",
    title: "How Shell Market <em>actually</em> started",
    excerpt: "About a yes that started everything, and what happened when real life kicked in."
  },
  {
    file: "eintrag-1.html",
    date: "August 10, 2026",
    cat: "Devlog",
    title: "I'm building a horror game. And honestly? It terrifies me.",
    excerpt: "How a scaredy-cat who can't play horror games ended up making one."
  }
];
