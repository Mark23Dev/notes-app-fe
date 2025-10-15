import Sidebar from "../sections/Sidebar";
import MiddleSection from "../sections/MiddleSection"
import ContentSection from "../sections/ContentSection";
import useAuthStore from "../store/useAuthStore";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";

const NotesPage = () => {
  const { user, fetchUser, loading } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex flex-1 flex-col md:flex-row">
        <MiddleSection />
        <ContentSection />
      </div>
    </div>
  );
};

export default NotesPage;
