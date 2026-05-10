import Link from "next/link";
import { Sparkles, Zap, Download, Undo2, Monitor, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-violet-400" />
          <span className="font-semibold text-zinc-100">SnapPage</span>
        </div>
        <Link
          href="/builder"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 transition-colors text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          Essayer gratuitement
          <ArrowRight className="w-4 h-4" />
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-600/10 border border-violet-500/20 text-violet-400 text-xs font-medium px-3 py-1.5 rounded-full mb-8">
          <Sparkles className="w-3 h-3" />
          Propulsé par Claude Sonnet
        </div>

        <h1 className="text-5xl font-bold tracking-tight text-zinc-50 mb-6 leading-tight">
          Génère ta landing page
          <br />
          <span className="text-violet-400">en quelques secondes</span>
        </h1>

        <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Décris ton produit en langage naturel. SnapPage génère une landing page
          HTML complète, haute conversion, que tu peux modifier et exporter.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/builder"
            className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 transition-colors text-white font-semibold px-8 py-3.5 rounded-xl text-base"
          >
            Créer ma page maintenant
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors text-zinc-300 font-medium px-8 py-3.5 rounded-xl text-base"
          >
            Voir comment ça marche
          </a>
        </div>
      </section>

      {/* Preview mockup */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl shadow-violet-900/10">
          {/* Fake browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border-b border-zinc-800">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-zinc-700" />
              <span className="w-3 h-3 rounded-full bg-zinc-700" />
              <span className="w-3 h-3 rounded-full bg-zinc-700" />
            </div>
            <div className="flex-1 mx-4 bg-zinc-800 rounded px-3 py-1 text-xs text-zinc-500 font-mono">
              snappage.app/builder
            </div>
          </div>
          {/* UI preview */}
          <div className="flex h-80 bg-zinc-950">
            {/* Chat panel mock */}
            <div className="w-72 flex-shrink-0 border-r border-zinc-800 flex flex-col p-4 gap-3">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-semibold text-zinc-300">SnapPage AI</span>
              </div>
              <div className="self-end bg-violet-600 text-white text-xs rounded-xl rounded-br-sm px-3 py-2 max-w-[80%]">
                Une landing page SaaS pour outil de facturation, moderne, design sombre
              </div>
              <div className="self-start bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs rounded-xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                Voici ta landing page ! J&apos;ai créé un design sombre avec hero, pricing et CTA...
              </div>
            </div>
            {/* Preview mock */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800 bg-zinc-900">
                <Monitor className="w-3 h-3 text-zinc-500" />
                <span className="text-xs text-zinc-400">Preview</span>
                <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse ml-1" />
                <div className="ml-auto flex gap-1.5">
                  <div className="h-5 w-14 rounded bg-zinc-800 text-[10px] text-zinc-500 flex items-center justify-center">
                    .html
                  </div>
                  <div className="h-5 w-12 rounded bg-zinc-800 text-[10px] text-zinc-500 flex items-center justify-center">
                    Copier
                  </div>
                </div>
              </div>
              <div className="flex-1 bg-gradient-to-b from-zinc-900 to-zinc-950 flex items-center justify-center">
                <div className="text-center space-y-3 px-8">
                  <div className="text-2xl font-bold text-zinc-100">FacturePro</div>
                  <div className="text-xs text-zinc-400">La facturation simplifiée pour freelances</div>
                  <div className="inline-block bg-violet-600 text-white text-xs px-4 py-1.5 rounded-lg">
                    Essayer gratuitement
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-center text-zinc-100 mb-4">
          3 étapes, c&apos;est tout
        </h2>
        <p className="text-zinc-400 text-center mb-14">Pas de templates, pas de drag-and-drop. Juste du texte.</p>

        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Décris ta page",
              description: "Dis-moi ce que tu vends, le style voulu, les couleurs. En français ou en anglais.",
            },
            {
              step: "2",
              title: "Claude génère",
              description: "Une landing page HTML complète apparaît en temps réel dans le preview. Tailwind, responsive, haute conversion.",
            },
            {
              step: "3",
              title: "Exporte et publie",
              description: "Télécharge le fichier .html ou copie le code. Publie-le où tu veux en quelques secondes.",
            },
          ].map(({ step, title, description }) => (
            <div key={step} className="flex flex-col items-center text-center gap-4">
              <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                <span className="text-violet-400 font-bold text-sm">{step}</span>
              </div>
              <h3 className="text-zinc-100 font-semibold">{title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              icon: <Zap className="w-5 h-5 text-yellow-400" />,
              title: "Génération instantanée",
              description: "Résultat en streaming, la page apparaît pendant que Claude écrit.",
            },
            {
              icon: <Undo2 className="w-5 h-5 text-blue-400" />,
              title: "Undo illimité",
              description: "Chaque modification est sauvegardée. Reviens en arrière en un clic.",
            },
            {
              icon: <Download className="w-5 h-5 text-green-400" />,
              title: "Export .html",
              description: "Un fichier HTML complet, auto-contenu. Publie sur n'importe quel hébergeur.",
            },
            {
              icon: <Monitor className="w-5 h-5 text-violet-400" />,
              title: "Preview temps réel",
              description: "Vois exactement ce que tu vas obtenir, dans un iframe dédié.",
            },
          ].map(({ icon, title, description }) => (
            <div
              key={title}
              className="flex gap-4 p-5 rounded-xl bg-zinc-900 border border-zinc-800"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                {icon}
              </div>
              <div>
                <h3 className="text-zinc-100 font-medium mb-1">{title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-2xl mx-auto px-6 pb-24 text-center">
        <div className="bg-gradient-to-br from-violet-900/30 to-zinc-900 border border-violet-800/30 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-zinc-50 mb-4">
            Prêt à générer ta page ?
          </h2>
          <p className="text-zinc-400 mb-8">
            Gratuit, sans compte, sans carte bancaire.
          </p>
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 transition-colors text-white font-semibold px-8 py-3.5 rounded-xl text-base"
          >
            Commencer maintenant
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between text-zinc-600 text-sm">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span>SnapPage</span>
          </div>
          <span>Propulsé par Claude AI</span>
        </div>
      </footer>
    </div>
  );
}
