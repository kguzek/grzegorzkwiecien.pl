import grzegorzKwiecien from "@/assets/grzegorz-kwiecien.png";
import { AboutSection } from "@/components/about";

export default function AboutPage() {
  return (
    <main className="mt-4 flex flex-col items-center gap-10 pb-10 md:gap-30 lg:mt-16">
      <AboutSection
        heading="O Artyście"
        image={grzegorzKwiecien}
        alt="Grzegorz Kwiecień w garniturze"
        className="lg:flex-row-reverse"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut lorem
        quam. Sed nec ipsum vitae odio tempor ullamcorper nec at tortor. Proin
        ac pretium orci, a maximus eros. Fusce volutpat orci ac accumsan
        sollicitudin. Proin facilisis varius turpis ac interdum. Cras lobortis
        lacus sit amet magna posuere porta. Phasellus viverra dictum odio eget
        malesuada. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Morbi ut lorem quam. Sed nec ipsum vitae odio tempor ullamcorper nec at
        tortor. Proin ac pretium orci, a maximus eros. Fusce volutpat orci ac
        accumsan sollicitudin.
      </AboutSection>
      <AboutSection
        heading="Krótka historia"
        image={grzegorzKwiecien}
        alt="Puste zdjęcie"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ut lorem
        quam. Sed nec ipsum vitae odio tempor ullamcorper nec at tortor. Proin
        ac pretium orci, a maximus eros. Fusce volutpat orci ac accumsan
        sollicitudin. Proin facilisis varius turpis ac interdum. Cras lobortis
        lacus sit amet magna posuere porta. Phasellus viverra dictum odio eget
        malesuada. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Morbi ut lorem quam. Sed nec ipsum vitae odio tempor ullamcorper nec at
        tortor. Proin ac pretium orci, a maximus eros. Fusce volutpat orci ac
        accumsan sollicitudin.
      </AboutSection>
    </main>
  );
}
