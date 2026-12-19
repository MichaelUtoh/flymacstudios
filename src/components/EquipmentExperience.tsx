import Image from "next/image";

const equipment = [
  {
    title: "Drone",
    detail: "5 INCH FPV QUADCOPTER",
    number: "01",
    image: "/graphite-fpv-drone.jpg",
    alt: "Detailed graphite pencil sketch of an FPV drone with mounted camera",
  },
  {
    title: "Camera",
    detail: "CINEMA LINE CAMERA",
    number: "02",
    image: "/graphite-mirrorless-camera.jpg",
    alt: "Detailed graphite pencil sketch of a mirrorless cinema camera and lens",
  },
];

export function EquipmentExperience() {
  return (
    <div className="equipment-experience scroll-reveal">
      <div className="equipment-model-stage">
        {equipment.map((item) => (
          <article className="equipment-model-card" key={item.number}>
            <Image className="equipment-image" src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 100vw, 50vw" />
            <div className="equipment-card-caption">
              <p className="eyebrow">{item.number} / {item.detail}</p>
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}
      </div>
      <p className="equipment-viewer-note">Equipment studies · graphite illustration series.</p>
    </div>
  );
}
