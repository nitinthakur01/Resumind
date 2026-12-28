import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Loader from "./components/Loader";
import { useAppData } from "./contexts/AppContexts";
import PublicRoutes from "./components/PublicRoutes";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Analyze from "./pages/Analyze";
import JobMatcher from "./pages/JobMatcher";
import InterviewPrep from "./pages/InterviewPrep";
import BuildResume from "./pages/BuildResume";

const App = () => {
  const { loading } = useAppData();

  if (loading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<PublicRoutes />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<ProtectedRoutes />}>
          <Route path="/account" element={<Account />} />
          <Route path="/analyze" element={<Analyze />} />
          <Route path="/jobmatcher" element={<JobMatcher />} />
          <Route path="/interviewprep" element={<InterviewPrep />} />
          <Route path="/resumebuilder" element={<BuildResume />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
