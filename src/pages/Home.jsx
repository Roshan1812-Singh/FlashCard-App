import Card from '../components/Card/Card'
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';

const Home = () => {
  return (
    <div>
      <Header />
      <div className="card1">
        <Card />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
