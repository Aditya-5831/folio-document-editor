import { Navbar } from "./navbar";
import { TemplatesGallary } from "./templates-gallary";
import { HomeDocuments } from "./home-documents";
import { Suspense } from "react";

export const instant = false;

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-0 left-0 right-0 z-10 h-16 bg-white px-5">
        <Navbar />
      </div>
      <div className="mt-16">
        <TemplatesGallary />
        <Suspense
          fallback={
            <div className="px-5 py-8 text-sm text-muted-foreground">
              Loading documents...
            </div>
          }
        >
          <HomeDocuments />
        </Suspense>
      </div>
    </div>
  );
};

export default Home;
