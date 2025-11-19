import { Header } from '@/components/layout/Header';
import { BookOpen, Sparkles, Shield, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 border-2 border-primary mb-6">
              <BookOpen className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground font-heading mb-4">
              About Roy's AD&D RAG AI
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your intelligent companion for exploring Advanced Dungeons & Dragons 2nd Edition
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-card border border-border p-8 mb-8">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground font-heading mb-4">
                What is This?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Roy's AD&D RAG AI is a cutting-edge conversational interface that combines the power of
                Retrieval Augmented Generation (RAG) with comprehensive Advanced Dungeons & Dragons 2nd
                Edition reference materials. Whether you're a seasoned Dungeon Master or a new player,
                this AI assistant helps you quickly find spells, monsters, classes, rules, and items.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Built with modern web technologies and designed with a dark fantasy aesthetic, this
                application brings the classic AD&D 2e ruleset into the digital age with an intuitive,
                ChatGPT-style interface.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground font-heading mb-4">
                Key Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 border border-primary flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Intelligent Queries
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Ask natural language questions and get detailed, formatted responses about spells,
                      monsters, classes, and rules.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 border border-primary flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Comprehensive Database
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Access a rich database of AD&D 2e content including iconic spells, monsters,
                      character classes, magic items, and core rules.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 border border-primary flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Chat Management
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Save your conversations, organize them by date, and easily reference past queries
                      during your gaming sessions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 border border-primary flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Fast & Responsive
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Built with Next.js 14 and modern web technologies for a smooth, fast experience
                      across all devices.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground font-heading mb-4">
                How to Use
              </h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Ask Questions</h3>
                    <p className="text-sm text-muted-foreground">
                      Type your question in natural language: "What is Fireball?", "Tell me about Goblins",
                      or "How does initiative work?"
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Get Detailed Answers</h3>
                    <p className="text-sm text-muted-foreground">
                      Receive formatted spell cards, monster stat blocks, class information, and more,
                      complete with source citations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Save & Organize</h3>
                    <p className="text-sm text-muted-foreground">
                      Your conversations are automatically saved. Create new chats for different campaigns
                      or topics.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground font-heading mb-4">
                Technology
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This application is built with modern web technologies:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent"></div>
                  Next.js 14+ (App Router)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent"></div>
                  TypeScript
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent"></div>
                  Tailwind CSS 4
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent"></div>
                  RAG (Retrieval Augmented Generation)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent"></div>
                  SQLite Database
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent"></div>
                  Auth.js (NextAuth)
                </li>
              </ul>
            </section>
          </div>

          {/* Disclaimer */}
          <div className="bg-card border border-border p-6 text-center">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Disclaimer:</strong> Dungeons & Dragons, Advanced
              Dungeons & Dragons, and AD&D are trademarks of Wizards of the Coast LLC. This application
              is not affiliated with, endorsed, sponsored, or specifically approved by Wizards of the Coast LLC.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
