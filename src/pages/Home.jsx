import { Hero } from "../components/home/Hero";
import { FeaturedPets } from "../components/home/FeaturedPets";
import { WhyAdopt } from "../components/home/WhyAdopt";
import { HowItWorks } from "../components/home/HowItWorks";
import { SuccessStories } from "../components/home/SuccessStories";
import { PetCareTips } from "../components/home/PetCareTips";
import { Newsletter } from "../components/home/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedPets />
      <WhyAdopt />
      <HowItWorks />
      <SuccessStories />
      <PetCareTips />
      <Newsletter />
    </>
  );
};

export default Home;
