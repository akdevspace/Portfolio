import GenesisObject from "@/components/3d/GenesisObject";

export const metadata = {
  title: "Genesis Laboratory",
  description:
    "Laboratory 001: Genesis Object — a real-time scroll-driven 3D interactive sculpture exploring particle convergence, chrome geometry, and crystalline reflection.",
  alternates: {
    canonical: "/lab/genesis",
  },
  openGraph: {
    title: "Genesis Laboratory — Evolution Archive",
    description:
      "Laboratory 001: Genesis Object — a real-time scroll-driven 3D interactive sculpture exploring particle convergence, chrome geometry, and crystalline reflection.",
    url: "/lab/genesis",
  },
  twitter: {
    title: "Genesis Laboratory — Evolution Archive",
    description:
      "Laboratory 001: Genesis Object — a real-time scroll-driven 3D interactive sculpture exploring particle convergence, chrome geometry, and crystalline reflection.",
  },
};

export default function GenesisLab() {
  return (
    <section className="genesis-lab">

      <div className="genesis-heading">
        <span>EVOLUTION ARCHIVE / LABORATORY 001</span>

        <h1>GENESIS OBJECT.</h1>

        <p>
          The beginning of something that has yet to become.
        </p>
      </div>

      <GenesisObject />

      <div className="genesis-footer">
        <span>ARTIFACT 001</span>
        <span>CHROME / GLASS / PARTICLES</span>
        <span>EXPERIMENT IN PROGRESS</span>
      </div>

    </section>
  );
}