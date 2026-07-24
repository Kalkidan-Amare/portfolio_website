import { Hero } from "@/components/home/hero";
import { SocialProof } from "@/components/home/social-proof";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Philosophy } from "@/components/home/philosophy";
import { Systems } from "@/components/home/systems";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { Research } from "@/components/home/research";
import { Awards } from "@/components/home/awards";
import { GithubStrip } from "@/components/home/github";
import { Blog } from "@/components/home/blog";
import { Contact } from "@/components/home/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <About />
      <Experience />
      <Projects />
      <Systems />
      <Philosophy />
      <Skills />
      <Research />
      <Awards />
      <GithubStrip />
      <Blog />
      <Contact />
    </>
  );
}
