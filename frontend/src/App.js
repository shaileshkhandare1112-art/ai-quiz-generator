import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuizForm from "./components/QuizForm";

function App() {
  return (
    <>
      <Navbar />

      <main className="container my-5">
        <QuizForm />
      </main>

      <Footer />
    </>
  );
}

export default App;
