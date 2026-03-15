"use client";

import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import hero1 from "../public/heroImages/hero1.png";
import hero2 from "../public/heroImages/hero2.png";
import hero3 from "../public/heroImages/hero3.png";

const ImageTabs = () => {
  const [activeTab, setActiveTab] = React.useState("Organize");

  return (
    <section className="border-t bg-white py-16">
      <div>
        <div>
          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-8">
            <Button
              onClick={() => setActiveTab("Organize")}
              className={`rounded-lg font-medium px-6 py-3 text-sm ${
                activeTab === "Organize"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Organize Applications
            </Button>
            <Button
              onClick={() => setActiveTab("Hired")}
              className={`rounded-lg font-medium px-6 py-3 text-sm ${
                activeTab === "Hired"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Get Hired
            </Button>
            <Button
              onClick={() => setActiveTab("Boards")}
              className={`rounded-lg font-medium px-6 py-3 text-sm ${
                activeTab === "Boards"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Manage Boards
            </Button>
          </div>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">
            {activeTab === "Organize" && (
              <Image
                src={hero1}
                alt="Organize Applications"
                width={1200}
                height={800}
              />
            )}
            {activeTab === "Hired" && (
              <Image src={hero2} alt="Get Hired" width={1200} height={800} />
            )}
            {activeTab === "Boards" && (
              <Image
                src={hero3}
                alt="Manage Boards"
                width={1200}
                height={800}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageTabs;
