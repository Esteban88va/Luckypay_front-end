import { Heart, Pill, Scissors, Stethoscope, Syringe, X } from "lucide-react";
import { SmartImage } from "./SmartImage";

const services = [
  {
    icon: Wrench,
    title: "Mantenimiento General",
    description:
      "Revisión completa, limpieza profunda, lubricación y ajuste general para dejar tu bicicleta como nueva.",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=900&auto=format&fit=crop",
  },
  {
    icon: Settings,
    title: "Alineación de Chasis y Suspensión",
    description:
      "Calibración precisa de marcos, horquillas y sistemas de suspensión para máximo rendimiento y seguridad.",
    image:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=900&auto=format&fit=crop",
  },
  {
    icon: Cog,
    title: "Ajuste de Frenos y Cambios",
    description:
      "Sincronización de transmisión, purga de frenos hidráulicos y calibración de guayas.",
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=900&auto=format&fit=crop",
  },
  {
    icon: ShieldCheck,
    title: "Centrado y Armado de Ruedas",
    description:
      "Tensionado de radios, balanceo de rines y reparación o conversión a sistema tubeless.",
    image:
      "https://images.unsplash.com/photo-1511994298241-608e28f14d24?w=900&auto=format&fit=crop",
  },
  {
    icon: Zap,
    title: "Diagnóstico de Bicicletas Eléctricas",
    description:
      "Revisión de baterías, motores, controladores y actualización de sistemas E-Bike.",
    image:
      "https://images.unsplash.com/photo-1541625602330-2277f4c46182?w=900&auto=format&fit=crop",
  },
  {
    icon: ShoppingBag,
    title: "Repuestos y Accesorios",
    description:
      "Venta e instalación de componentes originales, llantas, cadenas y equipamiento para ciclistas.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&auto=format&fit=crop",
  },
];


export default function Servicios() {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Brindamos servicio técnico especializado para el cuidado y
            rendimiento de tu bicicleta, garantizando seguridad y calidad en cada rodada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden">
                  <SmartImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="w-14 h-14 bg-[#D4F4E8] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#21D196] transition-colors">
                    <Icon className="w-7 h-7 text-[#21D196] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
