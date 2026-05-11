import Cards from "../components/Cards";
import Carrousel from "../components/Carrousel";

function Home() {
  return (
<>
    <section><Carrousel/></section>
    <div className="container mt-5">


      <h1>Welcome to Our Website</h1>

      <p>
        We provide high-quality academic guidance,
        career support, and professional consultation
        services to help students and professionals
        achieve their goals.
      </p>

      

    

    <section><Cards/></section>
    </div>
    </>
  );
}

export default Home;