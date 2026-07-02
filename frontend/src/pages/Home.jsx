import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import Categories from "../components/Categories";
import PopularSongs from "../components/PopularSongs";

const Home = ({
  songs,
  setCurrentIndex,
}) => {
  return (
    <div className="flex-1 overflow-y-auto text-white px-8">

      <Header />

      <HeroSlider
        songs={songs}
        setCurrentIndex={setCurrentIndex}
      />

      {/* <Categories /> */}

      <PopularSongs
        songs={songs}
        setCurrentIndex={setCurrentIndex}
      />

    </div>
  );
};

export default Home;